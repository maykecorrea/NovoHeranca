import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { UnifiedTreeMember } from '@/lib/types';

/**
 * Photo center in the fruit's unit space. The hinge (where the peduncle
 * meets the canopy) is the group origin; the frame hangs below and in front.
 */
export const FRUIT_PHOTO_LOCAL = { x: 0, y: -0.82, z: 0.3 };

const UP = new THREE.Vector3(0, 1, 0);

export function fruitYaw(anchorX: number, anchorZ: number): number {
  return THREE.MathUtils.clamp(Math.atan2(-anchorX, 48 - anchorZ), -0.42, 0.42);
}

export function fruitHinge(anchor: { x: number; y: number; z: number }, yaw: number, size: number): THREE.Vector3 {
  const hang = new THREE.Vector3(FRUIT_PHOTO_LOCAL.x, FRUIT_PHOTO_LOCAL.y, FRUIT_PHOTO_LOCAL.z)
    .applyAxisAngle(UP, yaw)
    .multiplyScalar(size);
  return new THREE.Vector3(anchor.x - hang.x, anchor.y - hang.y, anchor.z - hang.z);
}

export type FruitGrowth = {
  stem: number;
  bloom: number;
  spin: number;
  photoGate: number;
};

/** Stem first, then the frame springs open, then the portrait is allowed to fade in. */
export function evaluateFruitGrowth(elapsedMs: number): FruitGrowth {
  const t = elapsedMs / 1080;
  const stem = THREE.MathUtils.smoothstep(t, 0.02, 0.4);
  const bloomU = THREE.MathUtils.clamp((t - 0.22) / 0.7, 0, 1);
  const c1 = 1.45;
  const c3 = c1 + 1;
  const bloom = bloomU <= 0 ? 0 : 1 + c3 * Math.pow(bloomU - 1, 3) + c1 * Math.pow(bloomU - 1, 2);
  return {
    stem,
    bloom: Math.max(0, bloom),
    spin: (1 - bloomU) * 0.62,
    photoGate: THREE.MathUtils.smoothstep(bloomU, 0.58, 0.96),
  };
}

export type FruitTemplate = {
  organicGeo: THREE.BufferGeometry;
  stemGeo: THREE.BufferGeometry;
  backGeo: THREE.BufferGeometry;
  photoGeo: THREE.PlaneGeometry;
  labelGeo: THREE.PlaneGeometry;
  hitGeo: THREE.PlaneGeometry;
  stemMat: THREE.MeshStandardMaterial;
  backMat: THREE.MeshStandardMaterial;
  hitMat: THREE.MeshBasicMaterial;
  backTex: THREE.CanvasTexture;
};

export type FruitFrame = {
  root: THREE.Group;
  sway: THREE.Group;
  unit: THREE.Group;
  stem: THREE.Group;
  bloom: THREE.Group;
  hitMesh: THREE.Mesh;
  barkMat: THREE.MeshStandardMaterial;
  photoMat: THREE.MeshBasicMaterial;
  labelMat: THREE.MeshBasicMaterial;
  image: HTMLImageElement | null;
};

function paintGeometry(geo: THREE.BufferGeometry, color: THREE.Color, variation = 0.08): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  const pos = g.getAttribute('position');
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  if (!g.getAttribute('uv')) {
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
  }
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const n = 1 - variation + ((i * 17) % 13) / 13 * variation * 2;
    colors[i * 3] = color.r * n;
    colors[i * 3 + 1] = color.g * n;
    colors[i * 3 + 2] = color.b * n;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

function roundedLoop(centerline: number, cornerRadius: number, zWave: number, phase: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const c = centerline - cornerRadius;
  const segs = 6;
  const corners = [
    { cx: c, cy: c, a0: 0, a1: Math.PI / 2 },
    { cx: -c, cy: c, a0: Math.PI / 2, a1: Math.PI },
    { cx: -c, cy: -c, a0: Math.PI, a1: Math.PI * 1.5 },
    { cx: c, cy: -c, a0: Math.PI * 1.5, a1: Math.PI * 2 },
  ];
  let n = 0;
  const total = corners.length * segs;
  for (const corner of corners) {
    for (let i = 0; i < segs; i++) {
      const a = corner.a0 + ((corner.a1 - corner.a0) * i) / segs;
      const x = corner.cx + Math.cos(a) * cornerRadius;
      const y = corner.cy + Math.sin(a) * cornerRadius;
      const z = Math.sin((n / total) * Math.PI * 4 + phase) * zWave;
      pts.push(new THREE.Vector3(x, y, z));
      n++;
    }
  }
  return pts;
}

function leafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.55);
  shape.bezierCurveTo(0.22, 0.38, 0.36, 0.12, 0.16, -0.08);
  shape.bezierCurveTo(0.34, -0.28, 0.16, -0.48, 0, -0.58);
  shape.bezierCurveTo(-0.16, -0.48, -0.34, -0.28, -0.16, -0.08);
  shape.bezierCurveTo(-0.36, 0.12, -0.22, 0.38, 0, 0.55);
  const geo = new THREE.ShapeGeometry(shape, 6);
  geo.translate(0, -0.05, 0);
  return geo;
}

function buildOrganicGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const wood = new THREE.Color('#8d5a34');
  const sap = new THREE.Color('#d2b07a');
  const moss = new THREE.Color('#6f8f45');

  const mainPts = roundedLoop(0.6, 0.2, 0.028, 0.4);
  const mainCurve = new THREE.CatmullRomCurve3(mainPts, true, 'catmullrom', 0.12);
  parts.push(paintGeometry(new THREE.TubeGeometry(mainCurve, 96, 0.072, 12, true), wood, 0.08));

  const vinePts = roundedLoop(0.64, 0.2, 0.04, 1.7).map((p, i) => {
    const out = p.clone().normalize();
    const side = new THREE.Vector3(-p.y, p.x, 0).normalize();
    return p
      .clone()
      .addScaledVector(out, 0.02 + Math.sin(i * 0.9) * 0.012)
      .addScaledVector(side, Math.sin(i * 1.3) * 0.018);
  });
  const vineCurve = new THREE.CatmullRomCurve3(vinePts, true, 'catmullrom', 0.2);
  parts.push(paintGeometry(new THREE.TubeGeometry(vineCurve, 84, 0.034, 8, true), sap, 0.06));

  const leaf = leafGeometry();
  const leafColors = ['#2f5228', '#4e7a34', '#6d9442', '#8eae55', '#3d6a38', '#1f3d24'].map((h) => new THREE.Color(h));
  const leafCount = 18;
  for (let i = 0; i < leafCount; i++) {
    const u = i / leafCount;
    const p = mainCurve.getPointAt(u);
    const tangent = mainCurve.getTangentAt(u).normalize();
    const outward = p.clone().normalize();
    const basisZ = new THREE.Vector3().crossVectors(tangent, outward).normalize();
    if (basisZ.lengthSq() < 1e-6) basisZ.set(0, 0, 1);
    const m = new THREE.Matrix4().makeBasis(tangent, outward, basisZ);
    const s = 0.22 + (i % 5) * 0.04;
    m.scale(new THREE.Vector3(s, s * (1.05 + (i % 3) * 0.08), 1));
    m.setPosition(p.x + outward.x * 0.1, p.y + outward.y * 0.1, p.z + 0.04);
    const g = leaf.clone();
    g.applyMatrix4(m);
    parts.push(paintGeometry(g, leafColors[i % leafColors.length], 0.05));
  }

  const bud = new THREE.IcosahedronGeometry(0.045, 0);
  for (let i = 0; i < 8; i++) {
    const p = mainCurve.getPointAt((i + 0.35) / 8);
    const g = bud.clone();
    g.translate(p.x, p.y, p.z + 0.03);
    parts.push(paintGeometry(g, i % 2 === 0 ? moss : sap, 0.04));
  }

  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  leaf.dispose();
  bud.dispose();
  if (!merged) throw new Error('Não foi possível montar a moldura vegetal.');
  merged.computeVertexNormals();
  return merged;
}

function buildStemGeometry(): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.04, -0.08, 0.08),
    new THREE.Vector3(0.015, -0.16, 0.2),
    new THREE.Vector3(0, -0.24, 0.3),
  ]);
  const tube = new THREE.TubeGeometry(curve, 18, 0.046, 6, false);
  const pos = tube.getAttribute('position');
  const center = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    center.fromBufferAttribute(pos, i);
    const along = THREE.MathUtils.clamp(-center.y / 0.3, 0, 1);
    const taper = THREE.MathUtils.lerp(1.15, 0.62, along);
    const onCurve = curve.getPointAt(along);
    center.sub(onCurve).multiplyScalar(taper).add(onCurve);
    pos.setXYZ(i, center.x, center.y, center.z);
  }
  tube.computeVertexNormals();

  const leaf = leafGeometry();
  const parts = [paintGeometry(tube, new THREE.Color('#7a4e2e'), 0.08)];
  const calyx = [0.35, 0.62, 0.82];
  calyx.forEach((u, i) => {
    const p = curve.getPointAt(u);
    const g = leaf.clone();
    const s = 0.11 + i * 0.02;
    g.scale(s, s, s);
    g.rotateZ(i * 1.4);
    g.translate(p.x, p.y, p.z);
    parts.push(paintGeometry(g, new THREE.Color(i === 2 ? '#9cbc62' : '#3f6b32'), 0.04));
  });
  leaf.dispose();
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  if (!merged) throw new Error('Não foi possível montar o cabinho.');
  merged.computeVertexNormals();
  return merged;
}

function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x + w, y + h - r);
  shape.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(x + r, y + h);
  shape.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(x, y + r);
  shape.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false);
  return shape;
}

function makeBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D indisponível.');
  const g = ctx.createRadialGradient(128, 118, 16, 128, 128, 150);
  g.addColorStop(0, '#3f6a38');
  g.addColorStop(0.45, '#234628');
  g.addColorStop(1, '#102216');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(214, 176, 96, 0.35)';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, 220, 220);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createFruitTemplate(): FruitTemplate {
  const backTex = makeBackTexture();
  return {
    organicGeo: buildOrganicGeometry(),
    stemGeo: buildStemGeometry(),
    backGeo: new THREE.ShapeGeometry(roundedRectShape(1.02, 1.02, 0.16), 4),
    photoGeo: new THREE.PlaneGeometry(0.9, 0.9),
    labelGeo: new THREE.PlaneGeometry(1.28, 0.34),
    hitGeo: new THREE.PlaneGeometry(1.2, 1.35),
    stemMat: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.04,
      emissive: 0x2a160c,
      emissiveIntensity: 0.12,
      side: THREE.DoubleSide,
    }),
    backMat: new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.9,
      metalness: 0.02,
      side: THREE.FrontSide,
    }),
    hitMat: new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
    }),
    backTex,
  };
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return (parts[0] || 'F').slice(0, 2).toUpperCase();
}

function drawPortrait(
  ctx: CanvasRenderingContext2D,
  member: UnifiedTreeMember,
  isGuardian: boolean,
  image: HTMLImageElement | null
) {
  const s = 512;
  ctx.clearRect(0, 0, s, s);
  ctx.save();
  roundRectPath(ctx, 8, 8, s - 16, s - 16, 78);
  ctx.clip();

  if (image && image.naturalWidth > 0) {
    const ir = image.naturalWidth / image.naturalHeight;
    const focusY = 0.36;
    let sx = 0;
    let sy = 0;
    let sw = image.naturalWidth;
    let sh = image.naturalHeight;
    if (ir > 1) {
      sw = image.naturalHeight;
      sx = (image.naturalWidth - sw) * 0.5;
    } else {
      sh = image.naturalWidth;
      sy = (image.naturalHeight - sh) * focusY;
    }
    ctx.drawImage(image, sx, sy, sw, sh, 0, 0, s, s);
    const vig = ctx.createRadialGradient(s / 2, s * 0.42, s * 0.2, s / 2, s / 2, s * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(12, 28, 16, 0.38)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, s, s);
  } else {
    const g = ctx.createLinearGradient(0, 0, s, s);
    if (isGuardian) {
      g.addColorStop(0, '#1f6b45');
      g.addColorStop(1, '#0c2e22');
    } else {
      g.addColorStop(0, '#8a5a2b');
      g.addColorStop(0.55, '#3f6a32');
      g.addColorStop(1, '#1a3320');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);

    ctx.save();
    ctx.translate(s / 2, s / 2);
    ctx.strokeStyle = 'rgba(236, 214, 160, 0.45)';
    ctx.lineWidth = 6;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, -78, 22, 48, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    ctx.fillStyle = '#f8f1df';
    ctx.font = '600 168px Georgia, "Palatino Linotype", Palatino, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(initialsOf(member.name || 'Família'), s / 2, s / 2 + 8);
  }
  ctx.restore();

  ctx.strokeStyle = isGuardian ? 'rgba(110, 231, 183, 0.85)' : 'rgba(246, 214, 150, 0.8)';
  ctx.lineWidth = 10;
  roundRectPath(ctx, 8, 8, s - 16, s - 16, 78);
  ctx.stroke();
}

function drawLabel(ctx: CanvasRenderingContext2D, member: UnifiedTreeMember, isGuardian: boolean) {
  const w = 640;
  const h = 168;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.fillStyle = 'rgba(10, 18, 12, 0.72)';
  roundRectPath(ctx, 16, 18, w - 32, h - 36, 36);
  ctx.fill();
  ctx.strokeStyle = isGuardian ? 'rgba(110, 231, 183, 0.65)' : 'rgba(232, 196, 120, 0.55)';
  ctx.lineWidth = 3;
  ctx.stroke();

  const name = (member.name || 'Familiar').trim();
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let fontSize = 46;
  ctx.font = `700 ${fontSize}px Georgia, "Times New Roman", serif`;
  let shown = name;
  while (fontSize > 28 && ctx.measureText(shown).width > w - 88) {
    fontSize -= 2;
    ctx.font = `700 ${fontSize}px Georgia, "Times New Roman", serif`;
  }
  while (shown.length > 4 && ctx.measureText(`${shown}…`).width > w - 88) shown = shown.slice(0, -1);
  if (shown !== name) shown = `${shown}…`;
  ctx.fillText(shown, w / 2, 68);

  const rel = (isGuardian ? 'Guardião da Chave' : member.relationship || 'Família').toUpperCase();
  ctx.font = '600 26px Georgia, "Times New Roman", serif';
  ctx.fillStyle = isGuardian ? '#a7f3d0' : '#f6d48a';
  ctx.fillText(rel, w / 2, 116);
  ctx.restore();
}

function canvasTexture(canvas: HTMLCanvasElement, anisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

export function createFruitFrame(
  template: FruitTemplate,
  member: UnifiedTreeMember,
  isGuardian: boolean,
  fruitIndex: number,
  size: number,
  anisotropy: number,
  onPhotoReady: () => void
): FruitFrame {
  const root = new THREE.Group();
  root.name = `fruta-${fruitIndex}`;
  const sway = new THREE.Group();
  const unit = new THREE.Group();
  unit.scale.setScalar(size);
  const stem = new THREE.Group();
  const bloom = new THREE.Group();
  bloom.position.set(FRUIT_PHOTO_LOCAL.x, FRUIT_PHOTO_LOCAL.y, FRUIT_PHOTO_LOCAL.z);
  root.add(sway);
  sway.add(unit);
  unit.add(stem);
  unit.add(bloom);

  const barkMat = new THREE.MeshStandardMaterial({
    color: isGuardian ? 0xd9ffe8 : 0xfff4e8,
    vertexColors: true,
    roughness: 0.64,
    metalness: 0.05,
    emissive: isGuardian ? 0x064e3b : 0x4a2a12,
    emissiveIntensity: 0.16,
    side: THREE.DoubleSide,
  });
  const organic = new THREE.Mesh(template.organicGeo, barkMat);
  bloom.add(organic);

  const back = new THREE.Mesh(template.backGeo, template.backMat);
  back.position.z = -0.02;
  bloom.add(back);

  const photoCanvas = document.createElement('canvas');
  photoCanvas.width = 512;
  photoCanvas.height = 512;
  const photoCtx = photoCanvas.getContext('2d');
  if (!photoCtx) throw new Error('Canvas 2D indisponível.');
  drawPortrait(photoCtx, member, isGuardian, null);
  const photoTex = canvasTexture(photoCanvas, anisotropy);
  const photoMat = new THREE.MeshBasicMaterial({
    map: photoTex,
    transparent: true,
    opacity: 0,
    alphaTest: 0.35,
    depthWrite: true,
    side: THREE.FrontSide,
    toneMapped: false,
  });
  const photo = new THREE.Mesh(template.photoGeo, photoMat);
  photo.position.z = 0.03;
  photo.renderOrder = 3;
  bloom.add(photo);

  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 640;
  labelCanvas.height = 168;
  const labelCtx = labelCanvas.getContext('2d');
  if (!labelCtx) throw new Error('Canvas 2D indisponível.');
  drawLabel(labelCtx, member, isGuardian);
  const labelTex = canvasTexture(labelCanvas, anisotropy);
  const labelMat = new THREE.MeshBasicMaterial({
    map: labelTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.FrontSide,
    toneMapped: false,
  });
  const label = new THREE.Mesh(template.labelGeo, labelMat);
  label.position.set(0, -0.78, 0.04);
  label.renderOrder = 4;
  bloom.add(label);

  const stemMesh = new THREE.Mesh(template.stemGeo, template.stemMat);
  stem.add(stemMesh);
  stem.scale.setScalar(0.001);
  bloom.scale.setScalar(0.001);

  const hitMesh = new THREE.Mesh(template.hitGeo, template.hitMat);
  hitMesh.position.z = 0.05;
  hitMesh.layers.set(1);
  hitMesh.userData.fruitIndex = fruitIndex;
  bloom.add(hitMesh);

  let image: HTMLImageElement | null = null;
  const url = member.avatarUrl;
  if (url && typeof Image !== 'undefined') {
    image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      if (!photoTex.image) return;
      drawPortrait(photoCtx, member, isGuardian, image);
      photoTex.needsUpdate = true;
      onPhotoReady();
    };
    image.onerror = () => {
      drawPortrait(photoCtx, member, isGuardian, null);
      photoTex.needsUpdate = true;
      onPhotoReady();
    };
    image.src = url;
  }

  return { root, sway, unit, stem, bloom, hitMesh, barkMat, photoMat, labelMat, image };
}

export function disposeFruitFrame(frame: FruitFrame) {
  frame.root.removeFromParent();
  if (frame.image) {
    frame.image.onload = null;
    frame.image.onerror = null;
    frame.image.src = '';
  }
  for (const mat of [frame.barkMat, frame.photoMat, frame.labelMat]) {
    const map = (mat as THREE.MeshBasicMaterial).map;
    map?.dispose();
    mat.dispose();
  }
}

export function disposeFruitTemplate(template: FruitTemplate) {
  template.organicGeo.dispose();
  template.stemGeo.dispose();
  template.backGeo.dispose();
  template.photoGeo.dispose();
  template.labelGeo.dispose();
  template.hitGeo.dispose();
  template.stemMat.dispose();
  template.backMat.dispose();
  template.hitMat.dispose();
  template.backTex.dispose();
}
