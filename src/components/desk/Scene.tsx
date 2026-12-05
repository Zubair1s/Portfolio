"use client";

import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { getLamp, onDesk } from "@/lib/desk-bus";
import { Books, Desk, Lamp, Mug, Notebook, Pencil, StickyNote, Trophy } from "./objects";
import { COVER_OPEN, FOV, LAMP_AIM, LAMP_HEAD, PAGE_Y, T, clamp, computePoses, lampPower, seg, type Poses } from "./rig";
import { coverTexture, insideCoverTexture, paintPage } from "./textures";

declare global {
  interface Window {
    __deskStarted?: boolean;
  }
}

const root = () => document.documentElement;
const sheetEl = () => document.getElementById("sheet");
const UP = new THREE.Vector3(0, 1, 0);
const DOWN_UP = new THREE.Vector3(0, 0, -1);

// Scratch vectors reused every frame.
const p = new THREE.Vector3();
const tgt = new THREE.Vector3();
const up = new THREE.Vector3();

const DAY_BG = new THREE.Color("#c9b89c");
const NIGHT_BG = new THREE.Color("#120d09");

type Textures = { page: THREE.CanvasTexture; cover: THREE.Texture; inside: THREE.Texture };

async function fontsReady() {
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2000))]);
}

function World({ textures, onFirstFrame }: { textures: Textures; onFirstFrame: () => void }) {
  const size = useThree((s) => s.size);
  const coverRef = useRef<THREE.Group>(null);
  const pagesRef = useRef<THREE.Group>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const spot = useRef<THREE.SpotLight>(null);
  const bulb = useRef<THREE.MeshStandardMaterial>(null);
  const dust = useRef<THREE.Group>(null);
  const night = useRef(getLamp() === "night" ? 1 : 0);

  const st = useRef({
    mode: (root().classList.contains("intro") ? "intro" : "live") as "intro" | "live",
    t: root().classList.contains("intro") ? 0 : T.end,
    revealed: !root().classList.contains("intro"),
    handedOff: !root().classList.contains("intro"),
    zoom: 1,
    mx: 0,
    my: 0,
    sx: 0,
    sy: 0,
    parallax: 0,
    first: true,
    hideTimer: 0 as number | ReturnType<typeof setTimeout>,
  });
  const poses = useRef<Poses>(computePoses(sheetEl()));
  const revealRef = useRef<() => void>(() => {});

  // Re-solve the hand-off pose whenever the viewport changes.
  useEffect(() => {
    poses.current = computePoses(sheetEl());
  }, [size.width, size.height]);

  useEffect(() => {
    if (spot.current) {
      spot.current.target.position.copy(LAMP_AIM);
      spot.current.target.updateMatrixWorld();
    }
    const s = st.current;
    if (s.mode === "live") paintPage(textures.page, sheetEl(), false);
    else window.scrollTo({ top: 0, behavior: "instant" });

    const reveal = () => {
      if (s.revealed) return;
      s.revealed = true;
      root().classList.remove("intro");
      try {
        sessionStorage.setItem("introSeen", "1");
      } catch {}
      clearTimeout(s.hideTimer);
      // Once the HTML sheet has faded in on top, the notebook underneath shows its next, blank page.
      s.hideTimer = setTimeout(() => {
        paintPage(textures.page, sheetEl(), false);
        s.handedOff = true;
      }, 900);
    };
    revealRef.current = reveal;

    const skip = () => {
      if (s.mode !== "intro") return;
      s.t = T.end;
      reveal();
    };
    const replay = () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      clearTimeout(s.hideTimer);
      paintPage(textures.page, sheetEl());
      poses.current = computePoses(sheetEl());
      root().classList.add("intro");
      Object.assign(s, { mode: "intro", t: 0, revealed: false, handedOff: false, zoom: 1, parallax: 0 });
    };
    const onKey = (e: KeyboardEvent) => {
      if (s.mode === "intro" && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        skip();
      }
    };
    const onScrollIntent = () => {
      if (s.mode === "intro" && s.t > 0.8) skip();
    };
    const onPointer = (e: PointerEvent) => {
      s.mx = (e.clientX / window.innerWidth) * 2 - 1;
      s.my = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const offs = [onDesk("skip", skip), onDesk("replay", replay)];
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onScrollIntent, { passive: true });
    window.addEventListener("touchmove", onScrollIntent, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      offs.forEach((off) => off());
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onScrollIntent);
      window.removeEventListener("touchmove", onScrollIntent);
      window.removeEventListener("pointermove", onPointer);
      clearTimeout(s.hideTimer);
    };
  }, [textures]);

  useFrame((state, rawDt) => {
    const { camera, scene } = state;
    // Cap big frame gaps (tab switches) but keep the intro on real time on slow devices.
    const dt = Math.min(rawDt, 0.1);
    const s = st.current;
    const P = poses.current;

    // Lighting: ease between daylight and lamp-light.
    night.current = THREE.MathUtils.damp(night.current, getLamp() === "night" ? 1 : 0, 3, dt);
    const n = night.current;
    const power = s.mode === "intro" ? lampPower(s.t) : 1;
    if (hemi.current) hemi.current.intensity = THREE.MathUtils.lerp(1.5, 0.22, n);
    if (sun.current) sun.current.intensity = THREE.MathUtils.lerp(2.6, 0.03, n);
    if (spot.current) spot.current.intensity = power * THREE.MathUtils.lerp(10, 55, n);
    if (bulb.current) bulb.current.emissiveIntensity = power * THREE.MathUtils.lerp(0.8, 4, n);
    scene.environmentIntensity = THREE.MathUtils.lerp(0.75, 0.12, n);
    const bg = scene.background as THREE.Color;
    bg.copy(DAY_BG).lerp(NIGHT_BG, n);
    scene.fog?.color.copy(bg);
    if (dust.current) dust.current.visible = n > 0.5 && power > 0.5;

    if (s.mode === "intro") {
      s.t += dt;
      const t = s.t;
      const a = seg(t, T.moveA);
      const b = seg(t, T.moveB);
      p.copy(P.wide.pos).lerp(P.mid.pos, a).lerp(P.hand.pos, b);
      tgt.copy(P.wide.target).lerp(P.mid.target, a).lerp(P.hand.target, b);
      // A little hand-held drift on the establishing shot.
      const drift = 1 - b;
      p.x += Math.sin(t * 0.7) * 0.06 * drift;
      p.y += Math.sin(t * 0.9) * 0.04 * drift;
      up.copy(UP).lerp(DOWN_UP, b).normalize();
      camera.position.copy(p);
      camera.up.copy(up);
      camera.lookAt(tgt);
      if (coverRef.current) coverRef.current.rotation.z = COVER_OPEN * seg(t, T.cover);

      if (t >= T.reveal) revealRef.current();
      if (t >= T.end) s.mode = "live";
    } else {
      // Live: the page is HTML now. Scrolling pulls the camera up to show more desk.
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = clamp(window.scrollY / maxScroll, 0, 1);
      s.zoom = THREE.MathUtils.damp(s.zoom, 1 + 0.7 * progress, 4, dt);
      if (s.handedOff) s.parallax = Math.min(1, s.parallax + dt * 0.6);
      s.sx = THREE.MathUtils.damp(s.sx, s.mx, 2.5, dt);
      s.sy = THREE.MathUtils.damp(s.sy, s.my, 2.5, dt);
      const k = s.parallax;
      camera.position.set(s.sx * 0.16 * k, PAGE_Y + P.hand.dist * s.zoom, P.hand.camZ + s.sy * 0.1 * k);
      camera.up.copy(DOWN_UP);
      camera.lookAt(s.sx * 0.05 * k, PAGE_Y, P.hand.camZ);
      if (coverRef.current) coverRef.current.rotation.z = COVER_OPEN;
    }

    if (s.first) {
      s.first = false;
      onFirstFrame();
    }
  });

  return (
    <>
      <color attach="background" args={["#120d09"]} />
      <fog attach="fog" args={["#120d09", 13, 30]} />

      <hemisphereLight ref={hemi} args={["#fff0dc", "#2b1d12", 0.3]} />
      <directionalLight
        ref={sun}
        position={[7, 10, 5]}
        intensity={0.1}
        color="#e9efff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0004}
      />
      <spotLight
        ref={spot}
        position={LAMP_HEAD.clone().add(LAMP_AIM.clone().sub(LAMP_HEAD).normalize().multiplyScalar(0.22))}
        color="#ffc27d"
        angle={0.62}
        penumbra={0.65}
        distance={18}
        decay={1.1}
        intensity={0}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.02}
      />

      {/* Local studio lighting for reflections on metal: no HDR download. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
        <Lightformer intensity={3} color="#ffd59a" position={[-5, 3, -2]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer intensity={1.4} color="#cfe0ff" position={[6, 2, 3]} rotation-y={-Math.PI / 2} scale={[5, 3, 1]} />
      </Environment>

      <Desk />
      <Notebook
        pageTex={textures.page}
        coverTex={textures.cover}
        insideTex={textures.inside}
        coverRef={coverRef}
        pagesRef={pagesRef}
      />
      <Mug night={night} />
      <Trophy />
      <Pencil />
      <StickyNote />
      <Books />
      <Lamp ref={bulb} />
      <group ref={dust}>
        <Sparkles count={45} scale={[2.6, 2.2, 2.6]} position={[-1.1, 1.3, -0.9]} size={2.2} speed={0.2} opacity={0.55} color="#ffd9a0" />
      </group>
    </>
  );
}

export default function Scene() {
  const [textures, setTextures] = useState<Textures | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (root().classList.contains("no-3d")) return;
    window.__deskStarted = true;
    let alive = true;
    fontsReady().then(() => {
      if (!alive) return;
      setTextures({ page: paintPage(null, sheetEl()), cover: coverTexture(), inside: insideCoverTexture() });
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className={`desk-layer${visible ? " ready" : ""}`} aria-hidden="true">
      {textures && (
        <Canvas
          shadows="percentage"
          dpr={[1, 1.75]}
          camera={{ fov: FOV, near: 0.05, far: 80, position: [4.6, 4.3, 6.4] }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <World textures={textures} onFirstFrame={() => setVisible(true)} />
        </Canvas>
      )}
    </div>
  );
}
