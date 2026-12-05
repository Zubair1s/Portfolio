import * as THREE from "three";

/** Notebook page size in world units (1 unit ≈ 10 cm). */
export const W = 2.2;
export const D = 3.0;
/** Height of the top page surface above the desk. */
export const PAGE_Y = 0.121;
export const FOV = 35;
/** Cover rotation when open: a half turn plus a little extra so its far edge rests on the desk. */
export const COVER_OPEN = Math.PI + Math.asin(0.13 / (W + 0.04));

export const LAMP_BASE = new THREE.Vector3(-3.6, 0, -3.0);
export const LAMP_JOINT = new THREE.Vector3(-3.35, 1.95, -3.15);
export const LAMP_HEAD = new THREE.Vector3(-2.3, 2.45, -2.05);
export const LAMP_AIM = new THREE.Vector3(0.3, 0, 0.2);

/** Intro timeline, in seconds. */
export const T = {
  lampOn: 0.35,
  flickerEnd: 0.95,
  moveA: [0.9, 2.9] as const,
  cover: [2.3, 3.8] as const,
  moveB: [3.3, 5.0] as const,
  reveal: 4.95,
  end: 5.6,
};

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const seg = (t: number, [a, b]: readonly [number, number]) => easeInOutCubic(clamp((t - a) / (b - a), 0, 1));

const FLICKER = [0, 1, 0, 0, 1, 0.35, 1, 0, 1, 1];
export function lampPower(t: number) {
  if (t < T.lampOn) return 0;
  if (t >= T.flickerEnd) return 1;
  return FLICKER[Math.floor(((t - T.lampOn) / (T.flickerEnd - T.lampOn)) * FLICKER.length)] ?? 1;
}

export type Pose = { pos: THREE.Vector3; target: THREE.Vector3 };
export type Poses = { wide: Pose; mid: Pose; hand: Pose & { dist: number; camZ: number } };

/**
 * Camera poses. The final "hand-off" pose looks straight down at the open page and is
 * solved so the 3D page lands exactly where the HTML sheet sits on screen. That is what
 * makes the cross-fade from WebGL page → real HTML page seamless.
 */
export function computePoses(sheet: HTMLElement | null): Poses {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const rect = sheet?.getBoundingClientRect();
  const sheetW = rect?.width ?? Math.min(880, vw - 32);
  const sheetTop = rect ? rect.top + window.scrollY : 72;

  const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const dist = (W * vh) / (2 * tan * sheetW);
  const pxPerUnit = sheetW / W;
  const camZ = -D / 2 - (sheetTop - vh / 2) / pxPerUnit;

  // Narrow/portrait screens need the establishing shots pulled back.
  const push = Math.max(1, 1.35 / (vw / vh));
  const away = (target: THREE.Vector3, from: THREE.Vector3) =>
    target.clone().add(from.clone().sub(target).multiplyScalar(push));

  const wideT = new THREE.Vector3(-0.2, 0.3, -0.7);
  const midT = new THREE.Vector3(0, 0, -0.2);
  return {
    wide: { target: wideT, pos: away(wideT, new THREE.Vector3(4.6, 4.3, 6.4)) },
    mid: { target: midT, pos: away(midT, new THREE.Vector3(0.9, 3.4, 3.5)) },
    hand: {
      target: new THREE.Vector3(0, PAGE_Y, camZ),
      pos: new THREE.Vector3(0, PAGE_Y + dist, camZ),
      dist,
      camZ,
    },
  };
}
