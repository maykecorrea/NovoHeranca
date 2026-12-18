"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BetaBadge } from '@/components/ui/beta-badge';
import {
  Search,
  Sparkles,
  PlusCircle,
  Eye,
  ZoomIn,
  ZoomOut,
  Orbit,
  RefreshCw,
  BookOpen,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Zap,
  Layers,
  TreePine,
  ArrowDown,
  Scan,
  Hand,
} from 'lucide-react';
import {
  SIMULATION_GENEALOGICAL_FAMILY,
  classifyGenerationTier,
  type GenerationTierInfo,
} from '@/lib/legacy/genealogy-utils';
import type { UnifiedTreeMember } from '@/lib/types';
import {
  TREE_BACKDROP_Z,
  TREE_SCALE,
  TREE_TARGET_Z_MAX,
  TREE_TARGET_Z_MIN,
  TREE_WORLD_HEIGHT,
  analyticCanopyShell,
  placeFruitAnchors,
  sampleCanopyFront,
  type CanopyPoint,
} from '@/components/legacy/tree-canopy';
import {
  createFruitFrame,
  createFruitTemplate,
  disposeFruitFrame,
  disposeFruitTemplate,
  evaluateFruitGrowth,
  fruitHinge,
  fruitYaw,
  type FruitFrame,
  type FruitTemplate,
} from '@/components/legacy/tree-fruit-frame';

interface GenealogicalTree3DProps {
  members: UnifiedTreeMember[];
  guardianKeyId?: string | null;
  initialFocusMemberId?: string | null;
  onAddMember: () => void;
  onOpenTimeline: (member: UnifiedTreeMember) => void;
  onOpenChat: (member: UnifiedTreeMember) => void;
}

type FruitEntry = {
  frame: FruitFrame;
  member: UnifiedTreeMember;
  fruitIndex: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  phase: number;
  isHovered: boolean;
  /** 0..1 eased hover amount */
  hoverMix: number;
  /** 0..1 when this fruit is the focused close-up */
  selectedMix: number;
  isGuardian: boolean;
  size: number;
  growStart: number;
  growDelay: number;
  photoReady: boolean;
  photoMix: number;
};

type LineageEntry = {
  index: number;
  member: UnifiedTreeMember;
  isGuardian: boolean;
  genInfo: GenerationTierInfo;
  eloOrder: number;
};

/**
 * Camera flight: the orbit target travels linearly while the camera distance is interpolated
 * logarithmically (constant perceived zoom speed, like Google Earth), so the destination portrait
 * stays on screen during the whole flight instead of shooting off-frame.
 */
type FlyAnim = {
  startTime: number;
  duration: number;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  startDir: THREE.Vector3;
  endDir: THREE.Vector3;
  startDist: number;
  endDist: number;
  ease: 'inOut' | 'out';
};

type CameraView = { cam: THREE.Vector3; target: THREE.Vector3 };

/** Imperative bridge between React callbacks and the Three.js camera rig living inside the scene effect */
type TreeSceneApi = {
  getHomeView: () => CameraView;
  getFruitView: (fruitIndex: number) => CameraView | null;
  zoomBy: (factor: number) => void;
};

// ---------------------------------------------------------------------------------------------
// Camera rig constants
// ---------------------------------------------------------------------------------------------
const CAMERA_FOV = 40;
const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV) / 2);
/** World Y where the root flare meets the meadow */
const TREE_BASE_Y = 0;
/** Fraction (from the bottom of the viewport) where the tree base sits in the home view */
const TREE_BASE_SCREEN_FRAC_WIDE = 0.186;
const TREE_BASE_SCREEN_FRAC_PORTRAIT = 0.24;
/** Fraction (from the bottom of /img/tree-park-bg.jpg) of the sunlit central meadow, between the two stone path bends */
const MEADOW_ANCHOR_V = 0.195;
const PARK_IMG_ASPECT = 1920 / 1080;
const BACKDROP_Z = TREE_BACKDROP_Z;
const BACKDROP_BLEED = 1.09;
/** Orbit pivot bounds: keep the explorer around the oak, including fruit close-ups on the front of the canopy */
const TARGET_Z_MIN = TREE_TARGET_Z_MIN;
const TARGET_Z_MAX = TREE_TARGET_Z_MAX;
const TREE_PAN_HALF_X = 30;
const TREE_PAN_MIN_Y = 0.5;
const TREE_PAN_MAX_Y = TREE_WORLD_HEIGHT + 2;
/** Stay in front of the trunk while still allowing a close reading of a fruit */
const CAMERA_Z_MIN = 6.5;
const CAMERA_MIN_DISTANCE = 4.2;
const ZOOM_SMOOTHING = 13;
const AUTO_ROTATE_SPEED = 0.6;
const SPARK_Z_MIN = -3.6;
const SPARK_Z_MAX = 1.7;

function createFlyAnim(
  startCam: THREE.Vector3,
  startTarget: THREE.Vector3,
  endCam: THREE.Vector3,
  endTarget: THREE.Vector3,
  duration?: number,
  ease: FlyAnim['ease'] = 'inOut'
): FlyAnim {
  const startOffset = startCam.clone().sub(startTarget);
  const endOffset = endCam.clone().sub(endTarget);
  const startDist = Math.max(startOffset.length(), 1e-3);
  const endDist = Math.max(endOffset.length(), 1e-3);
  const zoomRatio = Math.abs(Math.log(endDist / startDist));
  const travel = startTarget.distanceTo(endTarget);
  const autoDuration = THREE.MathUtils.clamp(560 + zoomRatio * 170 + travel * 7, 560, 1350);
  return {
    startTime: performance.now(),
    duration: duration ?? autoDuration,
    startTarget: startTarget.clone(),
    endTarget: endTarget.clone(),
    startDir: startOffset.normalize(),
    endDir: endOffset.normalize(),
    startDist,
    endDist,
    ease,
  };
}


function createBokehTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255, 250, 235, 1)');
  grad.addColorStop(0.25, 'rgba(245, 209, 148, 0.75)');
  grad.addColorStop(0.6, 'rgba(217, 119, 6, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGroundShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);
  const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 248);
  grad.addColorStop(0, 'rgba(28, 42, 16, 0.68)');
  grad.addColorStop(0.32, 'rgba(34, 52, 20, 0.48)');
  grad.addColorStop(0.65, 'rgba(42, 64, 24, 0.18)');
  grad.addColorStop(1, 'rgba(42, 64, 24, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  return new THREE.CanvasTexture(canvas);
}

export function GenealogicalTree3D({
  members,
  guardianKeyId = null,
  initialFocusMemberId = null,
  onAddMember,
  onOpenTimeline,
  onOpenChat,
}: GenealogicalTree3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fallbackBgRef = useRef<HTMLDivElement>(null);
  const fioViewportRef = useRef<HTMLDivElement>(null);
  const fioPanelRef = useRef<HTMLDivElement>(null);

  const [simMode, setSimMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [activeFruitIndex, setActiveFruitIndex] = useState<number | null>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);
  const [fioShowAllMode, setFioShowAllMode] = useState(false);
  const [fioSurgeKey, setFioSurgeKey] = useState(0);
  const [autoRotateOn, setAutoRotateOn] = useState(false);
  const [showGestureHint, setShowGestureHint] = useState(true);
  const [treeEpoch, setTreeEpoch] = useState(0);

  // Refs for Three.js scene objects
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const canopyGroupRef = useRef<THREE.Group | null>(null);
  const soulNetworkGroupRef = useRef<THREE.Group | null>(null);
  const fruitsRef = useRef<FruitEntry[]>([]);
  const canopyFieldRef = useRef<CanopyPoint[] | null>(null);
  const fruitTemplateRef = useRef<FruitTemplate | null>(null);
  const grownFruitIdsRef = useRef<Set<string>>(new Set());
  const anisotropyRef = useRef(4);
  const flyAnimRef = useRef<FlyAnim | null>(null);
  const activeFruitIndexRef = useRef<number | null>(null);
  const sceneApiRef = useRef<TreeSceneApi | null>(null);

  const activeFamily = useMemo(() => {
    if (simMode) return SIMULATION_GENEALOGICAL_FAMILY;
    return members.length > 0 ? members : [];
  }, [simMode, members]);

  const orderedLineage = useMemo<LineageEntry[]>(() => {
    const entries: LineageEntry[] = activeFamily.map((member, index) => ({
      index,
      member,
      isGuardian: guardianKeyId === member.id || Boolean(member.isGuardian),
      genInfo: classifyGenerationTier(member, index),
      eloOrder: index + 1,
    }));

    const real = entries.filter((e) => !e.member.isSimulated);
    real.sort((a, b) => {
      if (a.genInfo.tier !== b.genInfo.tier) return a.genInfo.tier - b.genInfo.tier;
      const ageA = parseInt(String(a.member.age ?? ''), 10) || 0;
      const ageB = parseInt(String(b.member.age ?? ''), 10) || 0;
      return ageB - ageA;
    });
    const sim = entries.filter((e) => e.member.isSimulated);
    const combined = [...real, ...sim];
    combined.forEach((item, idx) => {
      item.eloOrder = idx + 1;
    });
    return combined;
  }, [activeFamily, guardianKeyId]);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return activeFamily
      .map((member, index) => ({ member, index }))
      .filter(
        ({ member, index }) =>
          member.name.toLowerCase().includes(q) ||
          (member.relationship || '').toLowerCase().includes(q) ||
          String(index + 1) === q
      )
      .slice(0, 10);
  }, [searchQuery, activeFamily]);

  const computeTreeCameraFrame = useCallback((aspectRatio: number) => {
    const aspectSafe = aspectRatio || 1.6;
    // Below ~0.7 (tall phones) we let the outer canopy tips crop slightly rather than shrinking the oak to a twig
    const fitAspect = Math.max(aspectSafe, 0.7);
    const fitHeightZ = 69.5 / (2 * TAN_HALF_FOV);
    const fitWidthZ = 82.0 / (2 * TAN_HALF_FOV * fitAspect);
    const camZ = Math.max(fitHeightZ, fitWidthZ);
    // Tree base sits at a fixed fraction from the bottom of the viewport (slightly higher on portrait screens,
    // where the header pills wrap onto the sky), so the oak is always grounded at the same place on screen.
    const portraitMix = THREE.MathUtils.clamp((1.2 - aspectSafe) / 0.5, 0, 1);
    const baseFrac = THREE.MathUtils.lerp(TREE_BASE_SCREEN_FRAC_WIDE, TREE_BASE_SCREEN_FRAC_PORTRAIT, portraitMix);
    const visibleHeightAtTree = 2 * camZ * TAN_HALF_FOV;
    return {
      targetY: TREE_BASE_Y + visibleHeightAtTree * (0.5 - baseFrac),
      camZ,
    };
  }, []);

  const resetCameraView = useCallback(() => {
    setActiveFruitIndex(null);
    activeFruitIndexRef.current = null;
    setShowScrollHint(false);
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    const api = sceneApiRef.current;
    if (!cam || !ctrl || !api) return;
    const home = api.getHomeView();
    flyAnimRef.current = createFlyAnim(cam.position, ctrl.target, home.cam, home.target);
  }, []);

  const flyToFruit = useCallback((fruitIndex: number) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    const view = sceneApiRef.current?.getFruitView(fruitIndex);
    if (!cam || !ctrl || !view) return;

    setActiveFruitIndex(fruitIndex);
    activeFruitIndexRef.current = fruitIndex;
    setFioShowAllMode(false);
    setShowScrollHint(true);
    setShowGestureHint(false);
    setFioSurgeKey((k) => k + 1);

    ctrl.autoRotate = false;
    setAutoRotateOn(false);
    flyAnimRef.current = createFlyAnim(cam.position, ctrl.target, view.cam, view.target);
  }, []);

  const navigateAdjacent = useCallback(
    (direction: number) => {
      const total = fruitsRef.current.length;
      if (total === 0) return;
      const cur = activeFruitIndexRef.current ?? 0;
      const nextIdx = (cur + direction + total) % total;
      flyToFruit(nextIdx);
    },
    [flyToFruit]
  );

  const zoomCamera = useCallback((zoomIn: boolean) => {
    // Smooth, accumulative zoom (rapid clicks stack instead of restarting) toward the screen centre
    sceneApiRef.current?.zoomBy(zoomIn ? 0.7 : 1 / 0.7);
  }, []);

  // Initialize Three.js scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 620;
    const aspect = width / height || 1.55;
    const isCoarsePointer =
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;

    const scene = new THREE.Scene();
    // Subtle warm golden-hour atmospheric distance haze matching the park horizon
    scene.fog = new THREE.Fog(0xf0d2a4, 185, 390);
    sceneRef.current = scene;

    const { targetY: initialCamY, camZ: initialCamZ } = computeTreeCameraFrame(aspect);
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 1000);
    camera.position.set(0, initialCamY, initialCamZ);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    // Phones/tablets: cap at 1.75x (visually identical, ~25% fewer pixels to shade); adaptive downgrade below
    const maxPixelRatio = isCoarsePointer ? 1.75 : 2;
    let currentPixelRatio = Math.min(window.devicePixelRatio || 1, maxPixelRatio);
    renderer.setPixelRatio(currentPixelRatio);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.outline = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Subtle soft IBL environment so painted bark, foliage, and golden acorns catch warm daylight
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    if ('environmentIntensity' in scene) {
      (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = 0.5;
    }

    // 3D Park Scenic Backdrop placed inside the WebGL scene behind the oak so zooming, panning,
    // and orbiting move the camera smoothly through the entire park & tree together with real depth parallax.
    const backdropBounds = { bgW: 180, bgH: 101.25, centerY: initialCamY };

    const parkBackdropGeo = new THREE.PlaneGeometry(1, 1);
    const parkBackdropMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      toneMapped: false,
      fog: false,
      depthWrite: true,
    });
    const parkBackdropMesh = new THREE.Mesh(parkBackdropGeo, parkBackdropMat);
    parkBackdropMesh.renderOrder = -10;
    scene.add(parkBackdropMesh);

    /**
     * Sizes & places the painted park so that, seen from the home camera:
     *  1. the oak's root flare (y = TREE_BASE_Y) lands exactly on the sunlit central meadow of the painting
     *     (MEADOW_ANCHOR_V from the bottom) on EVERY aspect ratio — desktop, ultrawide, tablet or phone;
     *  2. the plane still covers the whole frustum with a safety bleed on every side.
     * The CSS fallback (shown while the texture streams in) is cropped identically, so the swap is seamless.
     */
    const updateParkBackdrop = (viewW: number, viewH: number) => {
      const viewAspect = viewW / viewH || 1.6;
      const { targetY, camZ } = computeTreeCameraFrame(viewAspect);
      const distToBg = camZ - BACKDROP_Z;
      const visH = 2 * distToBg * TAN_HALF_FOV;
      const visW = visH * viewAspect;
      const bleedH = visH * (BACKDROP_BLEED - 1) * 0.5;
      const visBottom = targetY - visH / 2 - bleedH;
      const visTop = targetY + visH / 2 + bleedH;
      // Where the root flare projects onto the backdrop plane, along the home camera's line of sight
      const anchorY = targetY + (TREE_BASE_Y - targetY) * (distToBg / camZ);
      const bgH = Math.max(
        (anchorY - visBottom) / MEADOW_ANCHOR_V,
        (visTop - anchorY) / (1 - MEADOW_ANCHOR_V),
        (visW * BACKDROP_BLEED) / PARK_IMG_ASPECT
      );
      const bgW = bgH * PARK_IMG_ASPECT;
      const centerY = anchorY + bgH * (0.5 - MEADOW_ANCHOR_V);
      parkBackdropMesh.scale.set(bgW, bgH, 1);
      parkBackdropMesh.position.set(0, centerY, BACKDROP_Z);
      backdropBounds.bgW = bgW;
      backdropBounds.bgH = bgH;
      backdropBounds.centerY = centerY;

      const fallbackEl = fallbackBgRef.current;
      if (fallbackEl) {
        const sizeW = (bgW / visW) * viewW;
        const sizeH = (bgH / visH) * viewH;
        const offsetX = ((visW - bgW) / 2 / visW) * viewW;
        const offsetY = ((targetY + visH / 2 - (centerY + bgH / 2)) / visH) * viewH;
        fallbackEl.style.backgroundSize = `${sizeW.toFixed(1)}px ${sizeH.toFixed(1)}px`;
        fallbackEl.style.backgroundPosition = `${offsetX.toFixed(1)}px ${offsetY.toFixed(1)}px`;
      }
      return { targetY, camZ };
    };
    updateParkBackdrop(width, height);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.maxDistance = initialCamZ;
    controls.minDistance = CAMERA_MIN_DISTANCE;
    controls.minAzimuthAngle = -0.14;
    controls.maxAzimuthAngle = 0.14;
    controls.minPolarAngle = Math.PI / 2 - 0.09;
    controls.maxPolarAngle = Math.PI / 2 + 0.09;
    controls.target.set(0, initialCamY, 0);
    controls.autoRotate = false;
    controls.autoRotateSpeed = AUTO_ROTATE_SPEED;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.enableZoom = true;
    // Pinch zoom (touch) is handled by OrbitControls toward the fingers; mouse wheel / trackpad
    // are intercepted below for a smooth, eased zoom-to-cursor.
    controls.zoomToCursor = true;
    controls.zoomSpeed = 1.0;
    controls.rotateSpeed = 0.55;
    // Map-style exploration: drag = move around the tree (the orbit is only a gentle ±8° parallax,
    // so it lives on right-drag / shift+drag where it doesn't hijack the primary gesture)
    controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
    controls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_PAN };
    controlsRef.current = controls;

    // Eased wheel / button zoom state (pivot under the cursor)
    const zoomState = { goalDist: null as number | null, ndc: new THREE.Vector2(), until: 0 };

    const onControlStart = () => {
      flyAnimRef.current = null;
      zoomState.goalDist = null;
      setShowGestureHint(false);
    };
    controls.addEventListener('start', onControlStart);

    // Golden-Hour Park Lighting (matched to the upper-left sunset sun in /img/tree-park-bg.jpg)
    scene.add(new THREE.AmbientLight(0xfff4de, 0.32));
    scene.add(new THREE.HemisphereLight(0xfff1cc, 0x4f6d31, 1.25));

    // Primary sunset sun streaming from upper-left
    const keySun = new THREE.DirectionalLight(0xffe4b0, 2.35);
    keySun.position.set(-34, 36, 26);
    scene.add(keySun);

    // Soft cool sky fill on the opposite (right) shadow side for natural painterly depth
    const fillSun = new THREE.DirectionalLight(0xd6e6ff, 0.72);
    fillSun.position.set(30, 24, 22);
    scene.add(fillSun);

    // Warm golden backlight rim along the sunlit left crown edges
    const foliageBacklight = new THREE.DirectionalLight(0xffcf77, 1.55);
    foliageBacklight.position.set(-26, 30, -28);
    scene.add(foliageBacklight);

    const goldenCanopyLight = new THREE.PointLight(0xfbbf24, 1.55, 78, 0.7);
    goldenCanopyLight.position.set(-3, TREE_WORLD_HEIGHT * 0.62, 10);
    scene.add(goldenCanopyLight);

    const heartCoreLight = new THREE.PointLight(0xf59e0b, 1.25, 64, 0.7);
    heartCoreLight.position.set(0, TREE_WORLD_HEIGHT * 0.22, 8);
    scene.add(heartCoreLight);

    // PBR oak (Draco) anchored with its root flare on y = 0, plus the fruit layer.
    const bokehTex = createBokehTexture();
    const groundShadowTex = createGroundShadowTexture();
    const treeGroup = new THREE.Group();

    const texLoader = new THREE.TextureLoader();
    const loadedExternalTextures: THREE.Texture[] = [];
    let isDisposed = false;

    texLoader.load(
      '/img/tree-park-bg.jpg',
      (t) => {
        if (isDisposed) {
          t.dispose();
          return;
        }
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.magFilter = THREE.LinearFilter;
        t.needsUpdate = true;
        loadedExternalTextures.push(t);
        parkBackdropMat.map = t;
        parkBackdropMat.opacity = 1;
        parkBackdropMat.transparent = false;
        parkBackdropMat.needsUpdate = true;
        if (fallbackBgRef.current) {
          fallbackBgRef.current.style.opacity = '0';
        }
      },
      undefined,
      () => {}
    );

    const groundShadowGeo = new THREE.PlaneGeometry(TREE_WORLD_HEIGHT * 0.7, TREE_WORLD_HEIGHT * 0.28);
    const groundShadowMat = new THREE.MeshBasicMaterial({
      map: groundShadowTex,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const groundShadowMesh = new THREE.Mesh(groundShadowGeo, groundShadowMat);
    groundShadowMesh.rotation.x = -Math.PI / 2 + 0.22;
    groundShadowMesh.position.set(0.4, 0.04, 0.85);
    treeGroup.add(groundShadowMesh);

    const coreShadowGeo = new THREE.PlaneGeometry(TREE_WORLD_HEIGHT * 0.34, TREE_WORLD_HEIGHT * 0.14);
    const coreShadowMat = new THREE.MeshBasicMaterial({
      map: groundShadowTex,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const coreShadowMesh = new THREE.Mesh(coreShadowGeo, coreShadowMat);
    coreShadowMesh.rotation.x = -Math.PI / 2 + 0.22;
    coreShadowMesh.position.set(0.15, 0.06, 0.55);
    treeGroup.add(coreShadowMesh);

    const livingTreeGroup = new THREE.Group();
    treeGroup.add(livingTreeGroup);

    const fruitsGroup = new THREE.Group();
    livingTreeGroup.add(fruitsGroup);
    soulNetworkGroupRef.current = fruitsGroup;
    canopyGroupRef.current = livingTreeGroup;

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    const releaseLoadedModel = (root: THREE.Object3D) => {
      root.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry?.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (!material) return;
        (Array.isArray(material) ? material : [material]).forEach((m) => {
          Object.values(m).forEach((value) => {
            if (value instanceof THREE.Texture) value.dispose();
          });
          m.dispose();
        });
      });
    };

    gltfLoader.load(
      '/models/arvore-genealogica.glb',
      (gltf) => {
        if (isDisposed) {
          releaseLoadedModel(gltf.scene);
          return;
        }
        const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
        anisotropyRef.current = maxAniso;
        gltf.scene.scale.setScalar(TREE_SCALE);
        gltf.scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          mesh.castShadow = false;
          mesh.receiveShadow = false;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((mat) => {
            const std = mat as THREE.MeshStandardMaterial;
            if (std.map) {
              std.map.colorSpace = THREE.SRGBColorSpace;
              std.map.anisotropy = maxAniso;
              std.map.needsUpdate = true;
            }
            if (std.normalMap) std.normalMap.anisotropy = Math.min(4, maxAniso);
            std.envMapIntensity = 0.95;
            std.needsUpdate = true;
          });
          if (mesh.geometry && !canopyFieldRef.current) {
            try {
              canopyFieldRef.current = sampleCanopyFront(mesh.geometry);
            } catch (error) {
              console.error('Falha ao mapear a copa', error);
              canopyFieldRef.current = analyticCanopyShell();
            }
          }
        });
        if (!canopyFieldRef.current) canopyFieldRef.current = analyticCanopyShell();
        livingTreeGroup.add(gltf.scene);
        if (!fruitTemplateRef.current) fruitTemplateRef.current = createFruitTemplate();
        setTreeEpoch((n) => n + 1);
      },
      undefined,
      (error) => {
        console.error('Falha ao carregar a árvore genealógica', error);
        if (isDisposed) return;
        canopyFieldRef.current = analyticCanopyShell();
        if (!fruitTemplateRef.current) fruitTemplateRef.current = createFruitTemplate();
        setTreeEpoch((n) => n + 1);
      }
    );

    scene.add(treeGroup);

    // Warm Golden-Hour Sunlight Pollen Motes floating gently up through the crown.
    // They live in a slab BEHIND the portrait plane (z ≤ SPARK_Z_MAX) so they never cover a card
    // nor pass in front of the lens as huge blurry blobs when the camera is zoomed in.
    const sparkCount = 260;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkCol = new Float32Array(sparkCount * 3);
    const sparkSpeed = new Float32Array(sparkCount);
    const sparkPhase = new Float32Array(sparkCount);
    for (let i = 0; i < sparkCount; i++) {
      const r = 2 + Math.random() * (TREE_WORLD_HEIGHT * 0.46);
      const side = Math.random() < 0.5 ? -1 : 1;
      sparkPos[i * 3] = side * r;
      sparkPos[i * 3 + 1] = 0.8 + Math.random() * (TREE_WORLD_HEIGHT - 1.2);
      sparkPos[i * 3 + 2] = SPARK_Z_MIN + Math.random() * (SPARK_Z_MAX - SPARK_Z_MIN);
      sparkSpeed[i] = 0.35 + Math.random() * 0.7;
      sparkPhase[i] = Math.random() * Math.PI * 2;
      if (i % 3 === 0) {
        sparkCol[i * 3] = 1.0; sparkCol[i * 3 + 1] = 0.91; sparkCol[i * 3 + 2] = 0.62;
      } else if (i % 3 === 1) {
        sparkCol[i * 3] = 0.99; sparkCol[i * 3 + 1] = 0.82; sparkCol[i * 3 + 2] = 0.44;
      } else {
        sparkCol[i * 3] = 0.95; sparkCol[i * 3 + 1] = 0.96; sparkCol[i * 3 + 2] = 0.78;
      }
    }
    const sparkPosAttr = new THREE.BufferAttribute(sparkPos, 3);
    sparkPosAttr.setUsage(THREE.DynamicDrawUsage);
    sparkGeo.setAttribute('position', sparkPosAttr);
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
    const sparksSystem = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        size: 0.48,
        map: bokehTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    sparksSystem.frustumCulled = false;
    scene.add(sparksSystem);

    // ---------------------------------------------------------------------------------------------
    // Camera rig constraints — single source of truth used by drag/pinch, wheel zoom, fly-to,
    // reset and resize, so every path respects exactly the same limits (no end-of-flight snaps,
    // no jitter fighting between controls and clamps).
    // ---------------------------------------------------------------------------------------------
    let homeTargetY = initialCamY;

    const constrainView = (cam: THREE.Vector3, target: THREE.Vector3): boolean => {
      let changed = false;

      // 1. Orbit pivot depth stays inside the tree volume
      const clampedTargetZ = THREE.MathUtils.clamp(target.z, TARGET_Z_MIN, TARGET_Z_MAX);
      if (clampedTargetZ !== target.z) {
        const dz = clampedTargetZ - target.z;
        target.z += dz;
        cam.z += dz;
        changed = true;
      }

      // 2. Camera never passes through the portrait cards, nor retreats past full backdrop coverage
      const maxCamZ =
        BACKDROP_Z +
        Math.min(
          backdropBounds.bgH / (2 * TAN_HALF_FOV),
          backdropBounds.bgW / (2 * TAN_HALF_FOV * Math.max(camera.aspect, 0.4))
        ) -
        0.25;
      const clampedCamZ = THREE.MathUtils.clamp(cam.z, CAMERA_Z_MIN, Math.max(CAMERA_Z_MIN, maxCamZ));
      if (clampedCamZ !== cam.z) {
        cam.z = clampedCamZ;
        changed = true;
      }

      // 3. "Home magnet": the further you zoom out, the tighter the pivot is held on the tree centre,
      //    so zooming all the way out always lands on the perfectly framed full oak (never off to a side).
      const dist = cam.distanceTo(target);
      const zoomOutFrac = dist / Math.max(controls.maxDistance, 1e-3);
      const magnet = THREE.MathUtils.smoothstep(zoomOutFrac, 0.58, 1.0);
      const xBound = TREE_PAN_HALF_X * (1 - magnet);
      const yLo = THREE.MathUtils.lerp(TREE_PAN_MIN_Y, homeTargetY, magnet);
      const yHi = THREE.MathUtils.lerp(TREE_PAN_MAX_Y, homeTargetY, magnet);
      const corrX = THREE.MathUtils.clamp(target.x, -xBound, xBound) - target.x;
      const corrY = THREE.MathUtils.clamp(target.y, yLo, yHi) - target.y;
      if (corrX !== 0 || corrY !== 0) {
        target.x += corrX;
        cam.x += corrX;
        target.y += corrY;
        cam.y += corrY;
        changed = true;
      }

      // 4. The frustum never reveals the edges of the painted park backdrop
      const viewDz = cam.z - target.z;
      if (viewDz > 0.5) {
        const distBg = Math.max(1, cam.z - BACKDROP_Z);
        const halfVisH = distBg * TAN_HALF_FOV;
        const halfVisW = halfVisH * camera.aspect;
        const tBg = distBg / viewDz;
        const hitX = cam.x + (target.x - cam.x) * tBg;
        const hitY = cam.y + (target.y - cam.y) * tBg;
        const maxHitX = Math.max(0, backdropBounds.bgW * 0.5 - halfVisW);
        const maxHitY = Math.max(0, backdropBounds.bgH * 0.5 - halfVisH);
        const bgCorrX = THREE.MathUtils.clamp(hitX, -maxHitX, maxHitX) - hitX;
        const bgCorrY =
          THREE.MathUtils.clamp(hitY, backdropBounds.centerY - maxHitY, backdropBounds.centerY + maxHitY) - hitY;
        if (Math.abs(bgCorrX) > 1e-5 || Math.abs(bgCorrY) > 1e-5) {
          cam.x += bgCorrX;
          target.x += bgCorrX;
          cam.y += bgCorrY;
          target.y += bgCorrY;
          changed = true;
        }
      }
      return changed;
    };

    const getHomeView = (): CameraView => {
      const target = new THREE.Vector3(0, homeTargetY, 0);
      const cam = new THREE.Vector3(0, homeTargetY, controls.maxDistance);
      constrainView(cam, target);
      return { cam, target };
    };

    /**
     * Frames a portrait so it is fully readable on any screen (fits height AND width), lifted above the
     * bottom inspector panel and — on wide screens — nudged right so the bottom-left inspector never covers it.
     */
    const getFruitView = (fruitIndex: number): CameraView | null => {
      const fruit = fruitsRef.current[fruitIndex];
      const parent = soulNetworkGroupRef.current;
      if (!fruit || !parent) return null;
      parent.updateWorldMatrix(true, false);
      const cardWorld = parent.localToWorld(new THREE.Vector3(fruit.baseX, fruit.baseY, fruit.baseZ));
      const viewAspect = camera.aspect || 1.6;
      const size = fruit.size;
      const fitH = (size * 2.65) / (2 * TAN_HALF_FOV);
      const fitW = (size * 1.85) / (2 * TAN_HALF_FOV * viewAspect);
      const dist = THREE.MathUtils.clamp(
        Math.max(fitH, fitW),
        controls.minDistance + 0.4,
        Math.max(controls.minDistance + 0.4, controls.maxDistance)
      );
      const visH = 2 * dist * TAN_HALF_FOV;
      const visW = visH * viewAspect;
      const viewW = container.clientWidth || 1000;
      const isNarrow = viewW < 640;
      const liftFrac = isNarrow ? 0.16 : 0.1;
      let shiftX = 0;
      if (!isNarrow) {
        const cardPx = (size / visW) * viewW;
        const inspectorRight = 24 + Math.min(384, viewW - 48);
        const desiredCenter = Math.max(viewW / 2, inspectorRight + 16 + cardPx / 2);
        const maxCenter = Math.max(viewW / 2, viewW - 72 - cardPx / 2);
        const centerPx = Math.min(desiredCenter, maxCenter);
        shiftX = ((centerPx - viewW / 2) / viewW) * visW;
      }
      const target = new THREE.Vector3(cardWorld.x - shiftX, cardWorld.y - visH * liftFrac, cardWorld.z);
      const cam = new THREE.Vector3(target.x, target.y, target.z + dist);
      constrainView(cam, target);
      return { cam, target };
    };

    const zoomBy = (factor: number) => {
      flyAnimRef.current = null;
      const dist = camera.position.distanceTo(controls.target);
      const base = zoomState.goalDist ?? dist;
      zoomState.goalDist = THREE.MathUtils.clamp(base * factor, controls.minDistance, controls.maxDistance);
      zoomState.ndc.set(0, 0);
      zoomState.until = performance.now() + 1400;
      setShowGestureHint(false);
    };

    sceneApiRef.current = { getHomeView, getFruitView, zoomBy };

    // ---------------------------------------------------------------------------------------------
    // Pointer interaction
    // ---------------------------------------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    raycaster.layers.enable(1);
    const mouse = new THREE.Vector2();
    let hoveredFruit: FruitEntry | null = null;
    const pressInfo = { x: 0, y: 0, time: 0, pointerId: -1, active: false };

    const setNdcFromClient = (target: THREE.Vector2, clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      target.x = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      target.y = -((clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1;
    };

    const getHitFruit = (clientX: number, clientY: number): FruitEntry | null => {
      if (fruitsRef.current.length === 0) return null;
      setNdcFromClient(mouse, clientX, clientY);
      camera.updateMatrixWorld();
      raycaster.setFromCamera(mouse, camera);
      const meshes = fruitsRef.current.map((f) => f.frame.hitMesh);
      const hits = raycaster.intersectObjects(meshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData?.fruitIndex;
        if (idx !== undefined) return fruitsRef.current[idx] || null;
      }
      return null;
    };

    const setHovered = (next: FruitEntry | null) => {
      if (next === hoveredFruit) return;
      if (hoveredFruit) hoveredFruit.isHovered = false;
      hoveredFruit = next;
      if (hoveredFruit) hoveredFruit.isHovered = true;
    };

    const onPointerMove = (ev: PointerEvent) => {
      if (ev.pointerType === 'touch') return;
      if (ev.buttons !== 0) {
        // Dragging: no raycasts (cheaper) and the proper "grabbing" cursor
        container.style.cursor = 'grabbing';
        return;
      }
      const hit = getHitFruit(ev.clientX, ev.clientY);
      container.style.cursor = hit ? 'pointer' : 'grab';
      setHovered(hit);
    };

    const onPointerDown = (ev: PointerEvent) => {
      pressInfo.x = ev.clientX;
      pressInfo.y = ev.clientY;
      pressInfo.time = performance.now();
      pressInfo.pointerId = ev.pointerId;
      pressInfo.active = ev.isPrimary && (ev.pointerType !== 'mouse' || ev.button === 0);
      setShowGestureHint(false);
    };

    // A portrait opens only on a real tap/click — dragging across a card to explore no longer
    // hijacks the gesture into an unwanted fly-to.
    const onPointerUp = (ev: PointerEvent) => {
      if (ev.pointerType !== 'touch') {
        container.style.cursor = hoveredFruit ? 'pointer' : 'grab';
      }
      if (!pressInfo.active || ev.pointerId !== pressInfo.pointerId) return;
      pressInfo.active = false;
      const moved = Math.hypot(ev.clientX - pressInfo.x, ev.clientY - pressInfo.y);
      const tolerance = ev.pointerType === 'touch' ? 10 : 6;
      if (moved > tolerance || performance.now() - pressInfo.time > 650) return;
      const hit = getHitFruit(ev.clientX, ev.clientY);
      if (hit) flyToFruit(hit.fruitIndex);
    };

    const onPointerCancel = () => {
      pressInfo.active = false;
    };

    const onPointerLeave = () => {
      setHovered(null);
    };

    // Smooth, eased wheel / trackpad zoom toward the cursor (replaces OrbitControls' stepped wheel zoom).
    // Registered in the capture phase on the container so it runs before OrbitControls' own canvas listener.
    const onWheel = (ev: WheelEvent) => {
      ev.preventDefault();
      ev.stopPropagation();
      flyAnimRef.current = null;
      let dy = ev.deltaY;
      if (ev.deltaMode === 1) dy *= 16;
      else if (ev.deltaMode === 2) dy *= container.clientHeight || 600;
      dy = THREE.MathUtils.clamp(dy, -240, 240);
      // Trackpad pinch arrives as ctrl+wheel with small deltas
      const sensitivity = ev.ctrlKey ? 0.01 : 0.0018;
      const dist = camera.position.distanceTo(controls.target);
      const base = zoomState.goalDist ?? dist;
      zoomState.goalDist = THREE.MathUtils.clamp(
        base * Math.exp(dy * sensitivity),
        controls.minDistance,
        controls.maxDistance
      );
      setNdcFromClient(zoomState.ndc, ev.clientX, ev.clientY);
      zoomState.until = performance.now() + 1400;
      setShowGestureHint(false);
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerCancel);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('wheel', onWheel, { passive: false, capture: true });

    // ---------------------------------------------------------------------------------------------
    // Resize: keep the user's view (zoomed / focused) instead of snapping back home
    // ---------------------------------------------------------------------------------------------
    let lastW = width;
    let lastH = height;
    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h || (w === lastW && h === lastH)) return;
      lastW = w;
      lastH = h;

      const prevMaxDistance = controls.maxDistance;
      const wasAtHome =
        activeFruitIndexRef.current === null &&
        !flyAnimRef.current &&
        zoomState.goalDist === null &&
        camera.position.distanceTo(controls.target) >= prevMaxDistance * 0.97;

      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const { targetY, camZ } = updateParkBackdrop(w, h);
      homeTargetY = targetY;
      controls.maxDistance = camZ;

      if (wasAtHome) {
        camera.position.set(0, targetY, camZ);
        controls.target.set(0, targetY, 0);
      } else if (activeFruitIndexRef.current !== null) {
        const view = getFruitView(activeFruitIndexRef.current);
        if (view) {
          flyAnimRef.current = createFlyAnim(camera.position, controls.target, view.cam, view.target, 320, 'out');
        }
      }
      constrainView(camera.position, controls.target);
      camera.lookAt(controls.target);
    };
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => onResize()) : null;
    if (resizeObserver) resizeObserver.observe(container);
    else window.addEventListener('resize', onResize);

    // Pause all work while the tree is scrolled out of view (e.g. reading O Fio da Vida) or the tab is hidden
    let isInView = true;
    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[entries.length - 1];
              if (entry) isInView = entry.isIntersecting;
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(container);

    // ---------------------------------------------------------------------------------------------
    // Animation loop
    // ---------------------------------------------------------------------------------------------
    const flyDir = new THREE.Vector3();
    const zoomPlane = new THREE.Plane();
    const zoomPivot = new THREE.Vector3();
    const camForward = new THREE.Vector3();
    let animId = 0;
    let lastFrameTime = performance.now();
    let elapsed = 0;
    let perfAccum = 0;
    let perfFrames = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const rawDt = (now - lastFrameTime) / 1000;
      lastFrameTime = now;
      if (!isInView || document.hidden) return;
      const dt = Math.min(rawDt, 0.05);
      elapsed += dt;

      if (flyAnimRef.current) {
        const fa = flyAnimRef.current;
        const t = THREE.MathUtils.clamp((now - fa.startTime) / fa.duration, 0, 1);
        const e =
          fa.ease === 'out'
            ? 1 - Math.pow(1 - t, 3)
            : t < 0.5
              ? 4 * t * t * t
              : 1 - Math.pow(-2 * t + 2, 3) / 2;
        controls.target.lerpVectors(fa.startTarget, fa.endTarget, e);
        const d = fa.startDist * Math.pow(fa.endDist / fa.startDist, e);
        flyDir.lerpVectors(fa.startDir, fa.endDir, e).normalize();
        camera.position.copy(controls.target).addScaledVector(flyDir, d);
        if (t >= 1) flyAnimRef.current = null;
      } else if (zoomState.goalDist !== null) {
        // Eased dolly about the point under the cursor (homothety keeps that point fixed on screen)
        const dist = camera.position.distanceTo(controls.target);
        const goal = zoomState.goalDist;
        let nextDist = dist + (goal - dist) * (1 - Math.exp(-dt * ZOOM_SMOOTHING));
        const reached = Math.abs(goal - nextDist) <= goal * 0.0025;
        if (reached) nextDist = goal;
        camera.updateMatrixWorld();
        camera.getWorldDirection(camForward);
        zoomPlane.setFromNormalAndCoplanarPoint(camForward, controls.target);
        raycaster.setFromCamera(zoomState.ndc, camera);
        if (!raycaster.ray.intersectPlane(zoomPlane, zoomPivot)) zoomPivot.copy(controls.target);
        const s = nextDist / Math.max(dist, 1e-4);
        camera.position.sub(zoomPivot).multiplyScalar(s).add(zoomPivot);
        controls.target.sub(zoomPivot).multiplyScalar(s).add(zoomPivot);
        if (reached || now > zoomState.until) zoomState.goalDist = null;
      }

      // Gentle ping-pong parallax sweep (OrbitControls' autoRotate would just stick at the ±8° limit)
      if (controls.autoRotate) {
        const az = controls.getAzimuthalAngle();
        if (az <= controls.minAzimuthAngle + 0.004) controls.autoRotateSpeed = -AUTO_ROTATE_SPEED;
        else if (az >= controls.maxAzimuthAngle - 0.004) controls.autoRotateSpeed = AUTO_ROTATE_SPEED;
      }

      controls.update(dt);
      if (constrainView(camera.position, controls.target)) {
        camera.lookAt(controls.target);
      }

      const time = elapsed * 1.4;
      goldenCanopyLight.intensity = 1.85 + Math.sin(time * 1.3) * 0.22;
      heartCoreLight.intensity = 1.65 + Math.sin(time * 1.6) * 0.22;

      livingTreeGroup.rotation.z = Math.sin(time * 0.75) * 0.008;
      livingTreeGroup.rotation.x = Math.cos(time * 0.58) * 0.005;
      livingTreeGroup.rotation.y = Math.sin(time * 0.42) * 0.007;

      // Pollen drifts upward through the crown and recycles above the new canopy
      for (let i = 0; i < sparkCount; i++) {
        const iy = i * 3 + 1;
        sparkPos[iy] += sparkSpeed[i] * dt;
        sparkPos[i * 3] += Math.sin(elapsed * 0.7 + sparkPhase[i]) * 0.18 * dt;
        if (sparkPos[iy] > TREE_WORLD_HEIGHT + 1.2) {
          sparkPos[iy] = 0.5;
          sparkPos[i * 3] = (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * TREE_WORLD_HEIGHT * 0.42);
        }
      }
      sparkPosAttr.needsUpdate = true;

      // Fruits: stem, spring-open frame, portrait fade, breeze damped while focused
      const nowMs = performance.now();
      const focusIdx = activeFruitIndexRef.current;
      const hoverLerp = 1 - Math.exp(-dt * 14);
      const selectLerp = 1 - Math.exp(-dt * 8);
      fruitsRef.current.forEach((f) => {
        const elapsedGrow = nowMs - f.growStart - f.growDelay;
        if (elapsedGrow > 1400) grownFruitIdsRef.current.add(f.member.id);
        const growth = evaluateFruitGrowth(elapsedGrow);
        const selected = f.fruitIndex === focusIdx;
        f.selectedMix += ((selected ? 1 : 0) - f.selectedMix) * selectLerp;
        f.hoverMix += ((f.isHovered ? 1 : 0) - f.hoverMix) * hoverLerp;
        const emphasis = Math.max(f.hoverMix, f.selectedMix * 0.85);
        f.frame.stem.scale.setScalar(Math.max(0.001, growth.stem));
        f.frame.bloom.scale.setScalar(Math.max(0.001, growth.bloom * (1 + 0.08 * emphasis)));
        f.frame.bloom.rotation.z = growth.spin * (1 - emphasis);
        const swayDamp = 1 - Math.max(emphasis, selected ? 0.8 : 0);
        const amp = 0.045 * swayDamp;
        f.frame.sway.rotation.z = Math.sin(time * 0.85 + f.phase) * amp;
        f.frame.sway.rotation.x = Math.cos(time * 0.67 + f.phase * 1.3) * amp * 0.65;
        const gate = f.photoReady ? growth.photoGate : 0;
        f.photoMix += (gate - f.photoMix) * (1 - Math.exp(-dt * 6));
        f.frame.photoMat.opacity = f.photoMix;
        f.frame.labelMat.opacity = Math.min(1, Math.max(0, growth.bloom));
        f.frame.barkMat.emissiveIntensity = 0.14 + f.hoverMix * 0.55 + f.selectedMix * 0.42;
      });

      renderer.render(scene, camera);

      // Adaptive resolution: if the device can't hold ~30 fps, step the pixel ratio down (never below 1)
      if (elapsed > 2.5) {
        perfAccum += Math.min(rawDt, 0.25);
        perfFrames++;
        if (perfFrames >= 90) {
          const avgFrame = perfAccum / perfFrames;
          if (avgFrame > 1 / 32 && currentPixelRatio > 1) {
            currentPixelRatio = Math.max(1, currentPixelRatio - 0.25);
            renderer.setPixelRatio(currentPixelRatio);
          }
          perfAccum = 0;
          perfFrames = 0;
        }
      }
    };
    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerCancel);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      sceneApiRef.current = null;

      // Free every GPU resource (geometries, materials, textures incl. portrait canvases) — the old
      // cleanup only released the renderer, leaking the whole oak on every visit to the page.
      const disposedMaterials = new Set<THREE.Material>();
      const disposedGeometries = new Set<THREE.BufferGeometry>();
      scene.traverse((obj) => {
        const renderable = obj as THREE.Mesh;
        if (renderable.geometry && !disposedGeometries.has(renderable.geometry)) {
          disposedGeometries.add(renderable.geometry);
          renderable.geometry.dispose();
        }
        const material = renderable.material as THREE.Material | THREE.Material[] | undefined;
        if (!material) return;
        (Array.isArray(material) ? material : [material]).forEach((m) => {
          if (disposedMaterials.has(m)) return;
          disposedMaterials.add(m);
          Object.values(m).forEach((value) => {
            if (value instanceof THREE.Texture) value.dispose();
          });
          m.dispose();
        });
      });
      dracoLoader.dispose();
      if (fruitTemplateRef.current) {
        disposeFruitTemplate(fruitTemplateRef.current);
        fruitTemplateRef.current = null;
      }
      bokehTex.dispose();
      groundShadowTex.dispose();
      loadedExternalTextures.forEach((t) => t.dispose());
      envRT.dispose();
      pmremGenerator.dispose();
      scene.clear();

      fruitsRef.current = [];
      soulNetworkGroupRef.current = null;
      canopyFieldRef.current = null;
      canopyGroupRef.current = null;
      sceneRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
      rendererRef.current = null;

      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [flyToFruit, computeTreeCameraFrame]);

  // Sprout a fruit-frame whenever the family, the guardian or the loaded canopy changes.
  useEffect(() => {
    const group = soulNetworkGroupRef.current;
    const template = fruitTemplateRef.current;
    const field = canopyFieldRef.current;
    if (!group || !template || !field || treeEpoch === 0) return;

    fruitsRef.current.forEach((f) => disposeFruitFrame(f.frame));
    fruitsRef.current = [];

    const anchors = placeFruitAnchors(activeFamily, guardianKeyId, field);
    const established = activeFamily.some((member) => grownFruitIdsRef.current.has(member.id));
    let freshOrdinal = 0;

    for (let idx = 0; idx < activeFamily.length; idx++) {
      const member = activeFamily[idx];
      const anchor = anchors[idx];
      if (!member || !anchor) continue;
      const isGuardian = guardianKeyId === member.id || Boolean(member.isGuardian);
      const alreadyGrown = grownFruitIdsRef.current.has(member.id);
      const entry: FruitEntry = {
        frame: undefined as unknown as FruitFrame,
        member,
        fruitIndex: idx,
        baseX: anchor.x,
        baseY: anchor.y,
        baseZ: anchor.z,
        phase: idx * 0.73,
        isHovered: false,
        hoverMix: 0,
        selectedMix: 0,
        isGuardian,
        size: anchor.size,
        growStart: alreadyGrown ? performance.now() - 8000 : performance.now(),
        growDelay: alreadyGrown ? 0 : established ? 80 + freshOrdinal++ * 150 : anchor.delayMs,
        photoReady: !member.avatarUrl,
        photoMix: 0,
      };
      const frame = createFruitFrame(template, member, isGuardian, idx, anchor.size, anisotropyRef.current, () => {
        entry.photoReady = true;
      });
      const yaw = fruitYaw(anchor.x, anchor.z);
      frame.root.position.copy(fruitHinge(anchor, yaw, anchor.size));
      frame.root.rotation.y = yaw;
      if (alreadyGrown) {
        frame.stem.scale.setScalar(1);
        frame.bloom.scale.setScalar(1);
        frame.labelMat.opacity = 1;
        if (entry.photoReady) frame.photoMat.opacity = 1;
        entry.photoMix = entry.photoReady ? 1 : 0;
      }
      entry.frame = frame;
      group.add(frame.root);
      fruitsRef.current.push(entry);
    }

    if (
      activeFruitIndexRef.current !== null &&
      (activeFruitIndexRef.current < 0 || activeFruitIndexRef.current >= fruitsRef.current.length)
    ) {
      activeFruitIndexRef.current = null;
      setActiveFruitIndex(null);
    }

    if (initialFocusMemberId) {
      const targetIdx = activeFamily.findIndex((m) => m.id === initialFocusMemberId);
      if (targetIdx !== -1) {
        const focusTimer = setTimeout(() => flyToFruit(targetIdx), 280);
        return () => {
          clearTimeout(focusTimer);
          fruitsRef.current.forEach((f) => disposeFruitFrame(f.frame));
          fruitsRef.current = [];
        };
      }
    }

    return () => {
      fruitsRef.current.forEach((f) => disposeFruitFrame(f.frame));
      fruitsRef.current = [];
    };
  }, [activeFamily, guardianKeyId, initialFocusMemberId, flyToFruit, treeEpoch]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el?.isContentEditable) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape' || e.key === '0' || e.key === 'Home') {
        resetCameraView();
      } else if (e.key === '+' || e.key === '=') {
        zoomCamera(true);
      } else if (e.key === '-' || e.key === '_') {
        zoomCamera(false);
      } else if (e.key === 'ArrowRight' && activeFruitIndexRef.current !== null) {
        e.preventDefault();
        navigateAdjacent(1);
      } else if (e.key === 'ArrowLeft' && activeFruitIndexRef.current !== null) {
        e.preventDefault();
        navigateAdjacent(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resetCameraView, navigateAdjacent, zoomCamera]);

  // Gesture hint fades out by itself after a few seconds (or on first interaction)
  useEffect(() => {
    if (!showGestureHint) return;
    const t = setTimeout(() => setShowGestureHint(false), 7000);
    return () => clearTimeout(t);
  }, [showGestureHint]);

  // Auto-hide scroll hint after 5.5s
  useEffect(() => {
    if (!showScrollHint) return;
    const t = setTimeout(() => setShowScrollHint(false), 5500);
    return () => clearTimeout(t);
  }, [showScrollHint]);

  const activeMember = activeFruitIndex !== null ? activeFamily[activeFruitIndex] || null : null;

  // Fio da Vida derived state
  const effectiveFocusIdx =
    !fioShowAllMode && orderedLineage.length > 0
      ? activeFruitIndex !== null
        ? activeFruitIndex
        : orderedLineage[0].index
      : null;

  const focusedPos =
    effectiveFocusIdx !== null
      ? orderedLineage.findIndex((item) => item.index === effectiveFocusIdx)
      : -1;

  const selectedLineageItem = focusedPos !== -1 ? orderedLineage[focusedPos] : null;
  const allBefore = focusedPos !== -1 ? orderedLineage.slice(0, focusedPos) : [];
  const allAfter = focusedPos !== -1 ? orderedLineage.slice(focusedPos + 1) : [];

  return (
    <div className="space-y-6 min-w-0">
      {/* 3D CANVAS SHELL */}
      <div className="relative w-full h-[calc(100vh-118px)] min-h-[540px] max-h-[760px] rounded-3xl overflow-hidden border border-amber-200/20 shadow-2xl bg-[#1a2416]">
        {/* Instant-load fallback while the 3D WebGL park backdrop texture loads (crop synced in JS with the 3D plane) */}
        <div
          ref={fallbackBgRef}
          className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500"
          style={{ backgroundImage: "url('/img/tree-park-bg.jpg')" }}
        />
        {/* Subtle warm golden-hour sunlight cohesion glaze */}
        <div
          className="pointer-events-none absolute inset-0 z-[11]"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 32% 28%, rgba(255, 224, 150, 0.14) 0%, rgba(255, 210, 130, 0.04) 48%, rgba(12, 20, 12, 0.16) 100%)',
          }}
        />
        {treeEpoch === 0 && (
          <div className="pointer-events-none absolute inset-0 z-[12] flex items-center justify-center">
            <div className="rounded-full border border-white/15 bg-slate-950/55 px-4 py-2 text-xs font-semibold text-amber-100 shadow-lg backdrop-blur-md">
              Cultivando a árvore…
            </div>
          </div>
        )}

        {/* Clean Single-Row Responsive Header Bar (frosted glass pills over bright sunlit sky) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-start justify-between gap-3 px-4 sm:px-6 pt-4">
          {/* Brand & Title Glass Pill */}
          <div className="min-w-0 max-w-md rounded-2xl bg-slate-950/50 border border-white/15 backdrop-blur-md px-3.5 py-2.5 shadow-lg">
            <div className="flex items-center gap-2 mb-0.5">
              <Badge className="bg-primary/25 text-sky-200 border border-sky-400/40 text-[10px] uppercase tracking-wider">
                Minha Herança Digital
              </Badge>
              <span className="text-[11px] text-amber-200 font-semibold">
                {activeFamily.length} membro{activeFamily.length === 1 ? '' : 's'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-xl font-black text-white tracking-tight leading-tight">
                Árvore Genealógica 3D
              </h2>
              <BetaBadge
                size="xs"
                className="text-amber-200 border-amber-300/50"
              />
            </div>
            <p className="hidden lg:block text-[11px] text-slate-200/85 mt-0.5 leading-snug">
              Clique em qualquer fruta-quadro para aproximar e ver o rosto de quem veio antes e depois.
            </p>
          </div>

          {/* Sleek Frosted-Glass Controls */}
          <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
            {/* Search Input */}
            <div className="relative">
              <div className="flex items-center bg-slate-950/60 border border-white/20 focus-within:border-amber-300/80 rounded-xl px-2.5 py-1.5 backdrop-blur-md shadow-md">
                <Search className="w-3.5 h-3.5 text-amber-400 mr-1.5 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setShowSearchDropdown(true)}
                  onBlur={() => setTimeout(() => setShowSearchDropdown(false), 180)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchDropdown(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchMatches.length > 0) {
                      flyToFruit(searchMatches[0].index);
                      setShowSearchDropdown(false);
                    }
                  }}
                  placeholder="Buscar familiar..."
                  className="bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none w-24 sm:w-32 lg:w-36"
                />
              </div>
              {showSearchDropdown && searchQuery.trim() && (
                <div className="absolute right-0 left-0 mt-1.5 bg-[#0b1220]/95 border border-amber-400/40 rounded-xl shadow-2xl backdrop-blur-xl max-h-56 overflow-y-auto z-30 divide-y divide-white/5">
                  {searchMatches.length === 0 ? (
                    <div className="px-3 py-2.5 text-xs text-slate-400">Nenhum membro encontrado.</div>
                  ) : (
                    searchMatches.map((m) => (
                      <button
                        key={m.member.id}
                        type="button"
                        onMouseDown={() => {
                          flyToFruit(m.index);
                          setShowSearchDropdown(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-amber-500/15 transition-colors flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">{m.member.name}</div>
                          <div className="text-[10px] text-amber-300/80 truncate">{m.member.relationship}</div>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-amber-200 shrink-0">
                          Ir
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setSimMode((v) => !v);
                setActiveFruitIndex(null);
                activeFruitIndexRef.current = null;
                setTimeout(() => resetCameraView(), 120);
              }}
              className="h-8 px-2.5 sm:px-3 rounded-xl bg-slate-950/65 hover:bg-slate-950/80 border-amber-400/55 text-amber-200 text-xs font-semibold shadow-md backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              <span>{simMode ? 'Minha Família' : 'Simular 50'}</span>
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={onAddMember}
              className="h-8 px-2.5 sm:px-3 rounded-xl button-glow text-xs font-bold"
            >
              <PlusCircle className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              <span>Familiar</span>
            </Button>

            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={resetCameraView}
              title="Centralizar Árvore"
              className="h-8 px-2.5 rounded-xl bg-[#0d1522]/85 hover:bg-[#172338] border-white/15 text-slate-200 text-xs backdrop-blur-md"
            >
              <Eye className="w-3.5 h-3.5 xl:mr-1.5 shrink-0" />
              <span className="hidden xl:inline">Centralizar</span>
            </Button>
          </div>
        </div>

        {/* Reset View Pill when zoomed in */}
        {activeFruitIndex !== null && (
          <button
            type="button"
            onClick={resetCameraView}
            className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#090e1a]/95 hover:bg-[#152038] border border-amber-400/60 shadow-lg text-amber-200 text-xs font-bold transition-all"
          >
            <Scan className="w-3.5 h-3.5 text-amber-300" />
            <span>Ver Árvore Completa (ESC)</span>
          </button>
        )}

        {/* Navigation Dock */}
        <div className="absolute right-3 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 flex flex-col gap-1.5 bg-[#0d111a]/85 border border-white/15 backdrop-blur-md p-1.5 rounded-2xl shadow-xl">
          <button
            type="button"
            onClick={() => zoomCamera(true)}
            title="Aproximar (+)"
            aria-label="Aproximar"
            className="w-8 h-8 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => zoomCamera(false)}
            title="Afastar (−)"
            aria-label="Afastar"
            className="w-8 h-8 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (controlsRef.current) {
                const next = !controlsRef.current.autoRotate;
                controlsRef.current.autoRotate = next;
                setAutoRotateOn(next);
              }
            }}
            title="Giro Suave"
            aria-label="Giro suave"
            aria-pressed={autoRotateOn}
            className={`w-8 h-8 rounded-xl hover:bg-white/10 flex items-center justify-center ${
              autoRotateOn ? 'text-emerald-400 bg-emerald-500/15' : 'text-amber-400'
            }`}
          >
            <Orbit className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={resetCameraView}
            title="Restaurar Visão (0)"
            aria-label="Restaurar visão"
            className="w-8 h-8 rounded-xl hover:bg-white/10 text-amber-300 flex items-center justify-center"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Floating Inspector Card */}
        {activeMember && activeFruitIndex !== null && (
          <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-auto max-w-sm z-30 p-4 sm:p-5 rounded-2xl bg-[#0e111a]/95 border border-amber-500/40 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                {activeMember.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeMember.avatarUrl}
                    alt={activeMember.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 border-2 border-amber-400 text-amber-200 font-bold flex items-center justify-center shrink-0">
                    {activeMember.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block truncate">
                    {activeMember.relationship}
                  </span>
                  <h4 className="text-base sm:text-lg text-white font-bold leading-tight truncate">
                    {activeMember.name}
                  </h4>
                  <span className="text-xs text-slate-400">
                    {activeMember.age ? `${activeMember.age} anos` : activeMember.isDigitalRelative ? 'Avatar Digital' : 'Família'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveFruitIndex(null);
                  activeFruitIndexRef.current = null;
                }}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeMember.poeticSummary && (
              <p className="text-xs text-slate-300 italic line-clamp-3 mb-3.5 leading-relaxed">
                {activeMember.poeticSummary}
              </p>
            )}

            <div className="flex items-center gap-2">
              {!activeMember.isSimulated && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onOpenTimeline(activeMember)}
                  className="flex-1 button-glow text-xs font-bold"
                >
                  <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                  Linha do Tempo
                </Button>
              )}
              {activeMember.isDigitalRelative && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => onOpenChat(activeMember)}
                  className="bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-500/40 text-emerald-300 text-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1" />
                  Conversar
                </Button>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-2.5 mt-3 text-[11px] text-amber-300">
              <button
                type="button"
                onClick={() => navigateAdjacent(-1)}
                className="px-2 py-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-amber-300"
              >
                ‹ Anterior
              </button>
              <span className="text-slate-400 text-[10px] font-mono">
                {activeFruitIndex + 1} de {activeFamily.length}
              </span>
              <button
                type="button"
                onClick={() => navigateAdjacent(1)}
                className="px-2 py-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-amber-300"
              >
                Próximo ›
              </button>
            </div>
          </div>
        )}

        {/* Scroll Hint to Fio da Vida */}
        {showScrollHint && (
          <button
            type="button"
            onClick={() => fioPanelRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-[#090e1a]/92 hover:bg-[#0f172a] backdrop-blur-xl border border-amber-400/50 shadow-xl text-amber-200 max-w-[92vw]"
          >
            <div className="w-7 h-7 rounded-full bg-amber-400/20 border border-amber-300/60 flex items-center justify-center text-amber-300 shrink-0">
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </div>
            <div className="text-left">
              <span className="text-xs font-bold text-white block">Role abaixo para ver O Fio da Vida</span>
              <span className="text-[10px] text-amber-300/80">Quem veio antes • Quem veio depois</span>
            </div>
          </button>
        )}

        {/* First-visit gesture hint */}
        <div
          aria-hidden={!showGestureHint || activeFruitIndex !== null}
          className={`pointer-events-none absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 flex items-center gap-2 rounded-full bg-slate-950/65 border border-white/15 backdrop-blur-md px-3.5 py-1.5 text-[11px] text-slate-100 shadow-lg whitespace-nowrap transition-all duration-700 ${
            showGestureHint && activeFruitIndex === null && !showScrollHint
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2'
          }`}
        >
          <Hand className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <span className="hidden lg:inline">Arraste para explorar • Role para aproximar • Clique numa fruta</span>
          <span className="lg:hidden">Arraste • Pinça/roda para zoom • Toque numa fruta</span>
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 right-6 z-20 hidden md:flex items-center gap-4 bg-[#090b12]/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-[11px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>Gerações & Membros</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>Guardião da Chave</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            <span>Ancestrais & Pilares</span>
          </div>
        </div>

        {/* Three.js WebGL Mount */}
        <div ref={containerRef} className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing block" />
      </div>

      {/* =====================================================================
          O FIO DA VIDA — LINHA DE GERAÇÕES (QUEM VEIO ANTES & DEPOIS)
         ===================================================================== */}
      <div
        ref={fioPanelRef}
        key={fioSurgeKey}
        className="relative rounded-3xl bg-[#070a12] border border-sky-400/30 shadow-xl p-5 sm:p-7 overflow-hidden text-white"
      >
        <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-48 bg-sky-500/10 blur-3xl rounded-full" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-48 bg-amber-500/10 blur-3xl rounded-full" />

        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-5 pb-4 border-b border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-sky-500/30 via-white/20 to-amber-500/30 border border-sky-300/50 text-white">
                O Fio da Vida
              </span>
              <span className="text-xs text-sky-300 font-semibold">
                {selectedLineageItem
                  ? `Visualizando quem veio ANTES e DEPOIS de ${selectedLineageItem.member.name}`
                  : 'Visão Completa de Gerações — Clique em qualquer pessoa para focar na Árvore 3D'}
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-white mt-1.5">
              Linha de Gerações — <span className="text-sky-300">Quem Veio Antes</span> •{' '}
              <span className="text-white">Elo Selecionado</span> •{' '}
              <span className="text-amber-300">Quem Veio Depois</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setFioSurgeKey((k) => k + 1)}
              className="rounded-xl bg-sky-500/15 hover:bg-sky-500/30 border-sky-400/40 text-sky-100 text-xs"
            >
              <Zap className="w-3.5 h-3.5 mr-1.5 text-sky-300" />
              Pulsar Energia
            </Button>
            {selectedLineageItem && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setFioShowAllMode(true)}
                className="rounded-xl bg-white/5 hover:bg-white/10 border-white/15 text-slate-200 text-xs"
              >
                <Layers className="w-3.5 h-3.5 mr-1.5 text-amber-300" />
                Ver Todas as Gerações
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              onClick={onAddMember}
              className="rounded-xl button-glow text-xs font-bold"
            >
              <PlusCircle className="w-3.5 h-3.5 mr-1.5" />
              + Adicionar Elo
            </Button>
          </div>
        </div>

        {/* Focus Banner */}
        {selectedLineageItem && (
          <div className="relative z-10 mb-4 p-3.5 rounded-2xl bg-gradient-to-r from-sky-950/75 via-[#0e1526]/95 to-amber-950/75 border border-sky-400/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-slate-200">
              <div className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_12px_#38bdf8] animate-pulse" />
              <span>
                Linhagem em foco: <strong className="text-white">{selectedLineageItem.member.name}</strong>{' '}
                <span className="text-sky-300">({selectedLineageItem.genInfo.shortBadge})</span>
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="px-2.5 py-1 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-200">
                ⏪ {allBefore.length} {allBefore.length === 1 ? 'veio antes' : 'vieram antes'}
              </span>
              <span className="text-sky-300">→</span>
              <span className="px-3 py-1 rounded-lg bg-white/15 border border-white/50 text-white font-bold">
                {selectedLineageItem.eloOrder}º Elo: {selectedLineageItem.member.name}
              </span>
              <span className="text-amber-300">→</span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200">
                ⏩ {allAfter.length} {allAfter.length === 1 ? 'veio depois' : 'vieram depois'}
              </span>
              <button
                type="button"
                onClick={() => containerRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="ml-1 px-3 py-1 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/50 text-amber-200 text-xs font-bold inline-flex items-center gap-1"
              >
                <TreePine className="w-3.5 h-3.5" />
                Ver na Árvore 3D ↑
              </button>
            </div>
          </div>
        )}

        {/* Horizontal Sequencer Track */}
        <div className="relative z-10">
          <button
            type="button"
            onClick={() => fioViewportRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#0a0f1d]/90 hover:bg-[#152038] border border-sky-400/50 text-sky-200 items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div ref={fioViewportRef} className="overflow-x-auto no-scrollbar px-2 sm:px-10 scroll-smooth">
            <div className="inline-flex items-center py-4">
              {/* Origin Node */}
              <button
                type="button"
                onClick={() => {
                  setFioShowAllMode(true);
                  setFioSurgeKey((k) => k + 1);
                }}
                className="fio-da-vida-node-active shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#091022] hover:bg-[#0e1830] border-2 border-sky-300/80 text-left transition-transform hover:scale-[1.03]"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-400 via-white to-amber-400 p-[2px] shrink-0">
                  <div className="w-full h-full rounded-full bg-[#060913] flex items-center justify-center">
                    <TreePine className="w-5 h-5 text-amber-300" />
                  </div>
                </div>
                <div>
                  <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider bg-sky-400/20 text-sky-200 border border-sky-300/40">
                    Origem • Árvore da Vida
                  </span>
                  <div className="text-sm font-bold text-white mt-1">Início do Fio da Vida</div>
                  <div className="text-[10px] text-amber-300">Minha Herança Digital</div>
                </div>
              </button>

              {selectedLineageItem ? (
                <>
                  {/* Before */}
                  {allBefore.length === 0 ? (
                    <>
                      <div className="fio-conduit-bridge">
                        <div className="fio-conduit-core">
                          <div className="fio-conduit-spark" />
                        </div>
                      </div>
                      <div className="shrink-0 px-4 py-3 rounded-2xl bg-[#091224] border border-sky-400/45 text-left">
                        <div className="text-[9px] font-extrabold uppercase tracking-wider text-sky-300">
                          ⏪ Quem Veio Antes (0)
                        </div>
                        <div className="text-xs font-bold text-white mt-0.5">Raiz Primordial da Família</div>
                        <div className="text-[10px] text-sky-200/75">1º Elo conectado à Árvore</div>
                      </div>
                    </>
                  ) : (
                    allBefore.slice(-6).map((item, i) => (
                      <div key={item.member.id} className="inline-flex items-center">
                        <div className="fio-conduit-bridge">
                          <div className="fio-conduit-core">
                            <div className="fio-conduit-spark" style={{ animationDelay: `${i * 0.2}s` }} />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => flyToFruit(item.index)}
                          className="shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#091224] hover:bg-[#101e38] border border-sky-400/75 text-left transition-transform hover:scale-[1.03]"
                        >
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-sky-300/75 bg-sky-500/20 flex items-center justify-center shrink-0 text-xs font-bold">
                            {item.member.avatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={item.member.avatarUrl} alt={item.member.name} className="w-full h-full object-cover" />
                            ) : (
                              item.member.name.slice(0, 2).toUpperCase()
                            )}
                          </div>
                          <div className="max-w-[165px]">
                            <div className="flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-sky-400 text-slate-950">
                                #{item.eloOrder}
                              </span>
                              <span className="text-[9px] font-extrabold uppercase text-sky-300">⏪ Veio Antes</span>
                            </div>
                            <div className="text-xs font-bold text-white truncate mt-0.5">{item.member.name}</div>
                            <div className="text-[10px] text-slate-300 truncate">{item.member.relationship}</div>
                          </div>
                        </button>
                      </div>
                    ))
                  )}

                  {/* Selected */}
                  <div className="fio-conduit-bridge">
                    <div className="fio-conduit-core">
                      <div className="fio-conduit-spark" />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => flyToFruit(selectedLineageItem.index)}
                    className="fio-da-vida-node-active shrink-0 flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#0e1c36] via-[#15223d] to-[#261c0d] border-2 border-white text-left"
                  >
                    <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-amber-300 bg-amber-500/20 flex items-center justify-center shrink-0 text-sm font-bold">
                      {selectedLineageItem.member.avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={selectedLineageItem.member.avatarUrl}
                          alt={selectedLineageItem.member.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        selectedLineageItem.member.name.slice(0, 2).toUpperCase()
                      )}
                    </div>
                    <div className="max-w-[195px]">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold bg-gradient-to-r from-sky-300 via-white to-amber-300 text-slate-950">
                          {selectedLineageItem.eloOrder}º Elo
                        </span>
                        <span className="text-[10px] font-extrabold uppercase text-amber-200">Em Destaque</span>
                      </div>
                      <div className="text-sm font-bold text-white truncate mt-0.5">
                        {selectedLineageItem.member.name}
                      </div>
                      <div className="text-[11px] text-sky-200 truncate">
                        {selectedLineageItem.member.relationship}
                      </div>
                    </div>
                  </button>

                  {/* After */}
                  {allAfter.length === 0 ? (
                    <>
                      <div className="fio-conduit-bridge">
                        <div className="fio-conduit-core">
                          <div className="fio-conduit-spark" />
                        </div>
                      </div>
                      <div className="shrink-0 px-4 py-3 rounded-2xl bg-[#16120a] border border-amber-400/45 text-left">
                        <div className="text-[9px] font-extrabold uppercase tracking-wider text-amber-300">
                          ⏩ Quem Veio Depois (0)
                        </div>
                        <div className="text-xs font-bold text-white mt-0.5">Elo Mais Recente da Linha</div>
                        <div className="text-[10px] text-amber-200/75">Adicione o próximo elo ao lado →</div>
                      </div>
                    </>
                  ) : (
                    allAfter.slice(0, 6).map((item, i) => (
                      <div key={item.member.id} className="inline-flex items-center">
                        <div className="fio-conduit-bridge">
                          <div className="fio-conduit-core">
                            <div className="fio-conduit-spark" style={{ animationDelay: `${i * 0.2}s` }} />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => flyToFruit(item.index)}
                          className="shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#171209] hover:bg-[#241b0d] border border-amber-400/75 text-left transition-transform hover:scale-[1.03]"
                        >
                          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-300/75 bg-amber-500/20 flex items-center justify-center shrink-0 text-xs font-bold">
                            {item.member.avatarUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={item.member.avatarUrl} alt={item.member.name} className="w-full h-full object-cover" />
                            ) : (
                              item.member.name.slice(0, 2).toUpperCase()
                            )}
                          </div>
                          <div className="max-w-[165px]">
                            <div className="flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-amber-400 text-slate-950">
                                #{item.eloOrder}
                              </span>
                              <span className="text-[9px] font-extrabold uppercase text-amber-300">⏩ Veio Depois</span>
                            </div>
                            <div className="text-xs font-bold text-white truncate mt-0.5">{item.member.name}</div>
                            <div className="text-[10px] text-slate-300 truncate">{item.member.relationship}</div>
                          </div>
                        </button>
                      </div>
                    ))
                  )}
                </>
              ) : (
                // Overview mode: show up to 16 generations
                orderedLineage.slice(0, 16).map((item, i) => (
                  <div key={item.member.id} className="inline-flex items-center">
                    <div className="fio-conduit-bridge">
                      <div className="fio-conduit-core">
                        <div className="fio-conduit-spark" style={{ animationDelay: `${i * 0.18}s` }} />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => flyToFruit(item.index)}
                      className={`shrink-0 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#0b101d] hover:bg-[#121a2e] border text-left transition-transform hover:scale-[1.03] ${
                        item.isGuardian
                          ? 'border-emerald-400/80'
                          : item.genInfo.tier === 1
                            ? 'border-sky-400/75'
                            : 'border-amber-400/75'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/40 bg-white/10 flex items-center justify-center shrink-0 text-xs font-bold">
                        {item.member.avatarUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={item.member.avatarUrl} alt={item.member.name} className="w-full h-full object-cover" />
                        ) : (
                          item.member.name.slice(0, 2).toUpperCase()
                        )}
                      </div>
                      <div className="max-w-[165px]">
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-gradient-to-r from-sky-400 via-white to-amber-300 text-slate-950">
                            #{item.eloOrder}
                          </span>
                          <span className="text-[9px] font-bold uppercase text-sky-300 truncate">
                            {item.genInfo.shortBadge}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-white truncate mt-0.5">{item.member.name}</div>
                        <div className="text-[10px] text-amber-300/90 truncate">{item.member.relationship}</div>
                      </div>
                    </button>
                  </div>
                ))
              )}

              {/* End Add Node */}
              <div className="fio-conduit-bridge">
                <div className="fio-conduit-core">
                  <div className="fio-conduit-spark" />
                </div>
              </div>
              <button
                type="button"
                onClick={onAddMember}
                className="shrink-0 flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-[#0d1422] hover:bg-[#141f35] border border-dashed border-amber-400/75 text-amber-200 text-xs font-bold transition-transform hover:scale-[1.03]"
              >
                <span className="w-9 h-9 rounded-full bg-amber-400/20 border border-amber-300/60 flex items-center justify-center text-base text-amber-300 shrink-0">
                  +
                </span>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Adicionar Próximo Elo</div>
                  <div className="text-[10px] text-amber-300/85">Continuar o Fio da Vida</div>
                </div>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fioViewportRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#0a0f1d]/90 hover:bg-[#152038] border border-amber-400/50 text-amber-200 items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
