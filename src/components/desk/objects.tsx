"use client";

import { useFrame } from "@react-three/fiber";
import { forwardRef, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { D, LAMP_AIM, LAMP_BASE, LAMP_HEAD, LAMP_JOINT, PAGE_Y, W } from "./rig";
import { plaqueTexture, steamTexture, stickyTexture, woodTexture } from "./textures";

const v2 = (pts: [number, number][]) => pts.map(([x, y]) => new THREE.Vector2(x, y));

export function Desk() {
  const map = useMemo(() => woodTexture(), []);
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[34, 22]} />
      <meshStandardMaterial map={map} roughness={0.62} />
    </mesh>
  );
}

type NotebookProps = {
  pageTex: THREE.Texture;
  coverTex: THREE.Texture;
  insideTex: THREE.Texture;
  coverRef: RefObject<THREE.Group | null>;
  pagesRef: RefObject<THREE.Group | null>;
};

export function Notebook({ pageTex, coverTex, insideTex, coverRef, pagesRef }: NotebookProps) {
  const ringZ = useMemo(() => {
    const zs: number[] = [];
    for (let z = -D / 2 + 0.1; z <= D / 2 - 0.1; z += 0.16) zs.push(z);
    return zs;
  }, []);
  const CW = W + 0.04;
  const CD = D + 0.04;

  return (
    <group>
      <group ref={pagesRef}>
        <mesh position={[0, 0.01, 0]} castShadow receiveShadow>
          <boxGeometry args={[CW, 0.02, CD]} />
          <meshStandardMaterial color="#1d3a34" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.07, 0]} castShadow receiveShadow>
          <boxGeometry args={[W, 0.1, D]} />
          <meshStandardMaterial color="#ece3cd" roughness={0.95} />
        </mesh>
        <mesh position={[0, PAGE_Y, 0]} rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[W, D]} />
          <meshStandardMaterial map={pageTex} roughness={0.9} />
        </mesh>
      </group>

      {/* Front cover hinges on the spiral at the left edge. */}
      <group ref={coverRef} position={[-W / 2 - 0.02, 0.13, 0]}>
        <group position={[CW / 2, 0, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[CW, 0.02, CD]} />
            <meshStandardMaterial color="#1d3a34" roughness={0.8} />
          </mesh>
          <mesh position-y={0.0105} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[CW, CD]} />
            <meshStandardMaterial map={coverTex} roughness={0.75} />
          </mesh>
          <mesh position-y={-0.0105} rotation-x={Math.PI / 2}>
            <planeGeometry args={[CW, CD]} />
            <meshStandardMaterial map={insideTex} roughness={0.9} />
          </mesh>
          <mesh position={[CW / 2 - 0.28, 0.013, 0]} castShadow>
            <boxGeometry args={[0.05, 0.006, CD + 0.01]} />
            <meshStandardMaterial color="#141414" roughness={0.55} />
          </mesh>
        </group>
      </group>

      {ringZ.map((z) => (
        <mesh key={z} position={[-W / 2 - 0.01, 0.075, z]} castShadow>
          <torusGeometry args={[0.085, 0.011, 8, 28]} />
          <meshStandardMaterial color="#d0d0d0" metalness={1} roughness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

export function Mug({ night }: { night: RefObject<number> }) {
  const steamMap = useMemo(() => steamTexture(), []);
  const puffs = useRef<THREE.Sprite[]>([]);
  const body = useMemo(
    () => v2([[0, 0], [0.36, 0], [0.395, 0.02], [0.405, 0.07], [0.42, 0.9], [0.42, 0.92], [0.385, 0.92], [0.37, 0.1], [0, 0.1]]),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const strength = 0.12 + 0.16 * (night.current ?? 1);
    puffs.current.forEach((s, i) => {
      if (!s) return;
      const off = i / puffs.current.length;
      const k = (t * 0.26 + off) % 1;
      s.position.set(Math.sin(t * 1.3 + off * 9) * 0.1 * k, 0.86 + k * 1.15, Math.cos(t * 0.9 + off * 5) * 0.06 * k);
      s.scale.setScalar(0.22 + k * 0.65);
      (s.material as THREE.SpriteMaterial).opacity = Math.sin(k * Math.PI) * strength;
    });
  });

  return (
    <group position={[2.55, 0, -1.55]} rotation-y={0.7}>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[body, 48]} />
        <meshStandardMaterial color="#efe7d8" roughness={0.32} side={THREE.DoubleSide} />
      </mesh>
      <mesh position-y={0.78} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.374, 40]} />
        <meshStandardMaterial color="#3a2213" roughness={0.15} />
      </mesh>
      <mesh position={[0.42, 0.48, 0]} rotation-z={-Math.PI / 2} castShadow>
        <torusGeometry args={[0.2, 0.045, 14, 32, Math.PI]} />
        <meshStandardMaterial color="#efe7d8" roughness={0.32} />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => (
        <sprite
          key={i}
          ref={(s) => {
            if (s) puffs.current[i] = s;
          }}
        >
          <spriteMaterial map={steamMap} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  );
}

export function Trophy() {
  const plaque = useMemo(() => plaqueTexture(), []);
  const cup = useMemo(
    () =>
      v2([
        [0.17, 0.28], [0.2, 0.31], [0.09, 0.4], [0.06, 0.62], [0.1, 0.7], [0.2, 0.76], [0.34, 0.9],
        [0.42, 1.15], [0.45, 1.38], [0.42, 1.38], [0.39, 1.16], [0.31, 0.93], [0.18, 0.81], [0, 0.8],
      ]),
    [],
  );
  const gold = (
    <meshStandardMaterial color="#d9ab4c" metalness={1} roughness={0.24} />
  );
  return (
    <group position={[-2.55, 0, -2.85]} rotation-y={0.35}>
      <mesh position-y={0.14} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.28, 0.8]} />
        <meshStandardMaterial color="#2a1910" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.14, 0.401]}>
        <planeGeometry args={[0.56, 0.21]} />
        <meshStandardMaterial map={plaque} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh castShadow>
        <latheGeometry args={[cup, 48]} />
        {gold}
      </mesh>
      <mesh position={[0.42, 1.1, 0]} rotation-z={-Math.PI / 2} castShadow>
        <torusGeometry args={[0.16, 0.03, 10, 24, Math.PI]} />
        {gold}
      </mesh>
      <mesh position={[-0.42, 1.1, 0]} rotation-z={Math.PI / 2} castShadow>
        <torusGeometry args={[0.16, 0.03, 10, 24, Math.PI]} />
        {gold}
      </mesh>
    </group>
  );
}

export function Pencil() {
  return (
    <group position={[1.95, 0.046, 0.85]} rotation-y={1.2}>
      <mesh rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.046, 0.046, 1.5, 6]} />
        <meshStandardMaterial color="#f0b22e" roughness={0.45} />
      </mesh>
      <mesh position-x={0.84} rotation-z={-Math.PI / 2} castShadow>
        <coneGeometry args={[0.046, 0.18, 6]} />
        <meshStandardMaterial color="#e6c597" roughness={0.8} />
      </mesh>
      <mesh position-x={0.905} rotation-z={-Math.PI / 2}>
        <coneGeometry args={[0.016, 0.055, 8]} />
        <meshStandardMaterial color="#2b2b2b" roughness={0.4} />
      </mesh>
      <mesh position-x={-0.81} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.048, 0.048, 0.12, 14]} />
        <meshStandardMaterial color="#b9b9b9" metalness={1} roughness={0.3} />
      </mesh>
      <mesh position-x={-0.93} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.046, 0.046, 0.12, 14]} />
        <meshStandardMaterial color="#e98b8b" roughness={0.8} />
      </mesh>
    </group>
  );
}

export function StickyNote() {
  const map = useMemo(() => stickyTexture(), []);
  return (
    <mesh position={[2.45, 0.004, 1.85]} rotation={[-Math.PI / 2, 0, -0.2]} receiveShadow>
      <planeGeometry args={[0.8, 0.8]} />
      <meshStandardMaterial map={map} roughness={0.9} />
    </mesh>
  );
}

export function Books() {
  return (
    <group position={[3.7, 0, -3.3]} rotation-y={-0.4}>
      <mesh position-y={0.11} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.22, 2.2]} />
        <meshStandardMaterial color="#7a2e22" roughness={0.7} />
      </mesh>
      <mesh position={[0.05, 0.31, 0.05]} rotation-y={0.15} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.18, 2.0]} />
        <meshStandardMaterial color="#2f4a6b" roughness={0.7} />
      </mesh>
      <mesh position={[-0.02, 0.47, 0]} rotation-y={-0.1} castShadow receiveShadow>
        <boxGeometry args={[1.3, 0.14, 1.85]} />
        <meshStandardMaterial color="#d8cfb8" roughness={0.85} />
      </mesh>
    </group>
  );
}

function Rod({ a, b, r }: { a: THREE.Vector3; b: THREE.Vector3; r: number }) {
  const { pos, quat, len } = useMemo(() => {
    const dir = b.clone().sub(a);
    return {
      len: dir.length(),
      pos: a.clone().add(b).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()),
    };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat} castShadow>
      <cylinderGeometry args={[r, r, len, 12]} />
      <meshStandardMaterial color="#2c2c2c" metalness={0.7} roughness={0.35} />
    </mesh>
  );
}

/** Desk lamp body. The SpotLight lives in the scene so it can be animated. */
export const Lamp = forwardRef<THREE.MeshStandardMaterial>(function Lamp(_, bulbRef) {
  const { shadeQuat, shadePos, bulbPos } = useMemo(() => {
    const aim = LAMP_AIM.clone().sub(LAMP_HEAD).normalize();
    return {
      shadeQuat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), aim.clone().negate()),
      shadePos: LAMP_HEAD.clone().addScaledVector(aim, 0.12),
      bulbPos: LAMP_HEAD.clone().addScaledVector(aim, 0.2),
    };
  }, []);
  return (
    <group>
      <mesh position={[LAMP_BASE.x, 0.04, LAMP_BASE.z]} castShadow receiveShadow>
        <cylinderGeometry args={[0.36, 0.4, 0.08, 32]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.7} roughness={0.35} />
      </mesh>
      <Rod a={new THREE.Vector3(LAMP_BASE.x, 0.08, LAMP_BASE.z)} b={LAMP_JOINT} r={0.035} />
      <mesh position={LAMP_JOINT} castShadow>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color="#2c2c2c" metalness={0.7} roughness={0.35} />
      </mesh>
      <Rod a={LAMP_JOINT} b={LAMP_HEAD} r={0.03} />
      <mesh position={shadePos} quaternion={shadeQuat}>
        <coneGeometry args={[0.32, 0.42, 32, 1, true]} />
        <meshStandardMaterial color="#9b2f1f" metalness={0.3} roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={bulbPos}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial ref={bulbRef} color="#fff3d6" emissive="#ffcf86" emissiveIntensity={0} />
      </mesh>
    </group>
  );
});
