import * as THREE from 'three';
import { classifyGenealogicalTier } from '@/lib/legacy/genealogy-utils';
import type { UnifiedTreeMember } from '@/lib/types';

/**
 * Authored bounds of `arvore-genealogica.glb` (Y-up, roots on y = 0).
 * Kept here so the park anchor, camera limits and fruit shell stay in sync
 * with the asset even before the mesh finishes decoding.
 */
export const TREE_MODEL_BOUNDS = {
  minX: -0.9508125185966492,
  maxX: 0.9500229954719543,
  minY: 0,
  maxY: 1.8959627151489258,
  minZ: -0.7776955962181091,
  maxZ: 0.7780001759529114,
};

/**
 * World height of the oak inside the existing home frame.
 * The crown lands near 85% of the viewport, under the floating header,
 * with the root flare exactly on y = 0 (the meadow anchor).
 */
export const TREE_WORLD_HEIGHT = 46;
export const TREE_SCALE = TREE_WORLD_HEIGHT / TREE_MODEL_BOUNDS.maxY;

const TREE_FRONT_Z = TREE_MODEL_BOUNDS.maxZ * TREE_SCALE;
const TREE_BACK_Z = TREE_MODEL_BOUNDS.minZ * TREE_SCALE;

/** Painted park sits behind the whole canopy, with margin for the breeze tilt. */
export const TREE_BACKDROP_Z = TREE_BACK_Z - 9.5;

/** Orbit pivot may travel through the canopy volume, including fruit close-ups. */
export const TREE_TARGET_Z_MIN = TREE_BACK_Z * 0.35;
export const TREE_TARGET_Z_MAX = TREE_FRONT_Z + 6;

export type CanopyPoint = { x: number; y: number; z: number; density: number };

export type FruitAnchor = {
  x: number;
  y: number;
  z: number;
  tier: number;
  size: number;
  /** Stagger for the first sprout, ordered by generation then sibling. */
  delayMs: number;
};

export function fruitDisplaySize(count: number): number {
  if (count <= 1) return 3.4;
  if (count <= 4) return 2.95;
  if (count <= 8) return 2.5;
  if (count <= 16) return 2.05;
  if (count <= 28) return 1.68;
  return 1.4;
}

/**
 * Front shell of the loaded canopy. Bins camera-facing vertices so fruits
 * hang on the real foliage volume instead of a generic ellipsoid.
 */
export function sampleCanopyFront(geometry: THREE.BufferGeometry): CanopyPoint[] {
  const pos = geometry.getAttribute('position');
  const nrm = geometry.getAttribute('normal');
  if (!pos) return analyticCanopyShell();

  const yMin = TREE_MODEL_BOUNDS.maxY * 0.34;
  const yMax = TREE_MODEL_BOUNDS.maxY * 0.975;
  const xMin = TREE_MODEL_BOUNDS.minX;
  const xMax = TREE_MODEL_BOUNDS.maxX;
  const cols = 40;
  const rows = 48;

  type Cell = { maxZ: number; count: number; sx: number; sy: number; sz: number; front: number };
  const cells: Array<Cell | null> = new Array(cols * rows).fill(null);

  const stride = pos.count > 900000 ? 2 : 1;
  for (let i = 0; i < pos.count; i += stride) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (y < yMin || y > yMax) continue;
    if (nrm && nrm.getZ(i) < 0.02) continue;
    const yn = (y - yMin) / (yMax - yMin);
    const trunkRadius = THREE.MathUtils.lerp(0.18, 0.045, yn);
    if (Math.hypot(x, z * 0.8) < trunkRadius && y < TREE_MODEL_BOUNDS.maxY * 0.72) continue;

    const cx = Math.min(cols - 1, Math.max(0, Math.floor(((x - xMin) / (xMax - xMin)) * cols)));
    const cy = Math.min(rows - 1, Math.max(0, Math.floor(((y - yMin) / (yMax - yMin)) * rows)));
    const idx = cy * cols + cx;
    let cell = cells[idx];
    if (!cell) {
      cell = { maxZ: z, count: 0, sx: 0, sy: 0, sz: 0, front: 0 };
      cells[idx] = cell;
    }
    cell.count++;
    if (z > cell.maxZ) cell.maxZ = z;
  }

  for (let i = 0; i < pos.count; i += stride) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (y < yMin || y > yMax) continue;
    const cx = Math.min(cols - 1, Math.max(0, Math.floor(((x - xMin) / (xMax - xMin)) * cols)));
    const cy = Math.min(rows - 1, Math.max(0, Math.floor(((y - yMin) / (yMax - yMin)) * rows)));
    const cell = cells[cy * cols + cx];
    if (!cell || z < cell.maxZ - 0.035) continue;
    cell.sx += x;
    cell.sy += y;
    cell.sz += z;
    cell.front++;
  }

  const points: CanopyPoint[] = [];
  for (const cell of cells) {
    if (!cell || cell.count < 8 || cell.front < 2) continue;
    points.push({
      x: (cell.sx / cell.front) * TREE_SCALE,
      y: (cell.sy / cell.front) * TREE_SCALE,
      z: (cell.sz / cell.front) * TREE_SCALE,
      density: cell.count,
    });
  }

  return points.length >= 24 ? points : analyticCanopyShell();
}

/** Used before the mesh arrives, and if sampling the shell fails. */
export function analyticCanopyShell(): CanopyPoint[] {
  const height = TREE_WORLD_HEIGHT;
  const halfX = ((TREE_MODEL_BOUNDS.maxX - TREE_MODEL_BOUNDS.minX) / 2) * TREE_SCALE;
  const halfZ = ((TREE_MODEL_BOUNDS.maxZ - TREE_MODEL_BOUNDS.minZ) / 2) * TREE_SCALE;
  const points: CanopyPoint[] = [];
  const rows = 26;
  const cols = 22;
  for (let iy = 0; iy < rows; iy++) {
    const t = iy / (rows - 1);
    const yn = 0.36 + t * 0.58;
    const profile = Math.sin(Math.pow(t, 0.62) * Math.PI);
    const rx = halfX * profile * 0.9;
    const rz = halfZ * profile * 0.86;
    for (let ix = 0; ix < cols; ix++) {
      const a = -Math.PI * 0.46 + (ix / (cols - 1)) * Math.PI * 0.92;
      points.push({
        x: Math.sin(a) * rx,
        y: yn * height,
        z: Math.cos(a) * rz,
        density: 1,
      });
    }
  }
  return points;
}

/**
 * Places one fruit per relative on the canopy front.
 * Generations keep the app's vertical order (ancestors lower, descendants higher)
 * and a relaxation pass keeps the frames from covering each other.
 */
export function placeFruitAnchors(
  members: UnifiedTreeMember[],
  guardianKeyId: string | null | undefined,
  field: CanopyPoint[]
): FruitAnchor[] {
  const count = members.length;
  const size = fruitDisplaySize(count);
  const minDist = size * 1.58;
  if (count === 0 || field.length === 0) return [];

  const tiers = members.map((member, index) => {
    const isGuardian = guardianKeyId === member.id || Boolean(member.isGuardian);
    return classifyGenealogicalTier(member, isGuardian, index).tier;
  });

  let yLo = Infinity;
  let yHi = -Infinity;
  let xExtent = 0;
  for (const p of field) {
    yLo = Math.min(yLo, p.y);
    yHi = Math.max(yHi, p.y);
    xExtent = Math.max(xExtent, Math.abs(p.x));
  }
  const spanY = Math.max(1, yHi - yLo);

  const present = [...new Set(tiers)].sort((a, b) => a - b);
  const bandOf = new Map<number, { y0: number; y1: number }>();
  present.forEach((tier, i) => {
    const pad = spanY * 0.07;
    bandOf.set(tier, {
      y0: yLo + spanY * (i / present.length) - pad,
      y1: yLo + spanY * ((i + 1) / present.length) + pad,
    });
  });

  const order = members
    .map((_, index) => index)
    .sort((a, b) => tiers[a] - tiers[b] || a - b);

  const sibling: number[] = new Array(count).fill(0);
  const seenInTier = new Map<number, number>();
  for (const index of order) {
    const n = seenInTier.get(tiers[index]) ?? 0;
    sibling[index] = n;
    seenInTier.set(tiers[index], n + 1);
  }

  const placed: FruitAnchor[] = new Array(count);
  const used: Array<{ x: number; y: number; z: number }> = [];

  const nearestSurface = (x: number, y: number): CanopyPoint => {
    let best = field[0];
    let bestD = Infinity;
    const step = Math.max(1, Math.floor(field.length / 280));
    for (let k = 0; k < field.length; k += step) {
      const p = field[k];
      const d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best;
  };

  for (const index of order) {
    const band = bandOf.get(tiers[index]) ?? { y0: yLo, y1: yHi };
    let pool = field.filter((p) => p.y >= band.y0 && p.y <= band.y1);
    if (pool.length < 6) pool = field;

    const tierCount = seenInTier.get(tiers[index]) ?? 1;
    const k = sibling[index];
    const side = k % 2 === 0 ? -1 : 1;
    const slot = Math.floor(k / 2);
    const targetX = side * Math.min(xExtent * 0.86, size * 0.65 + slot * minDist * 0.96);
    const targetY = THREE.MathUtils.lerp(band.y0, band.y1, tierCount <= 1 ? 0.5 : 0.35 + (slot / Math.max(1, tierCount)) * 0.4);

    let best = pool[Math.min(pool.length - 1, Math.floor(pool.length / 2))];
    let bestScore = -Infinity;
    const step = Math.max(1, Math.floor(pool.length / 200));
    for (let i = 0; i < pool.length; i += step) {
      const p = pool[i];
      let nearest = 999;
      for (const u of used) {
        const d = Math.hypot(p.x - u.x, (p.y - u.y) * 0.92);
        if (d < nearest) nearest = d;
      }
      const score = nearest - Math.abs(p.x - targetX) * 0.42 - Math.abs(p.y - targetY) * 0.22 + p.z * 0.04;
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }

    let x = best.x;
    let y = best.y;
    for (let iter = 0; iter < 10; iter++) {
      for (const u of used) {
        const dx = x - u.x;
        const dy = y - u.y;
        const dist = Math.hypot(dx, dy) || 1e-4;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.62;
          x += (dx / dist) * push;
          y += (dy / dist) * push * 0.85;
        }
      }
      y = THREE.MathUtils.clamp(y, yLo + size * 0.25, yHi - size * 0.15);
      x = THREE.MathUtils.clamp(x, -xExtent * 1.02, xExtent * 1.02);
    }

    const shell = nearestSurface(x, y);
    const drift = Math.hypot(x - shell.x, y - shell.y);
    if (drift > size * 0.7) {
      x = shell.x;
      y = THREE.MathUtils.lerp(y, shell.y, 0.72);
    } else {
      x = THREE.MathUtils.lerp(x, shell.x, 0.7);
      y = THREE.MathUtils.lerp(y, shell.y, 0.4);
    }
    const z = shell.z + Math.max(1.45, size * 0.55);

    used.push({ x, y, z });
    const tierSlot = present.indexOf(tiers[index]);
    placed[index] = {
      x,
      y,
      z,
      tier: tiers[index],
      size,
      delayMs: Math.min(2600, Math.max(0, tierSlot) * 150 + sibling[index] * 58),
    };
  }

  return placed;
}
