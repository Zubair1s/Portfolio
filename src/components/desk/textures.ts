import * as THREE from "three";
import { D, W } from "./rig";

type Paint = (g: CanvasRenderingContext2D, w: number, h: number) => void;

function canvasTexture(w: number, h: number, paint: Paint) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  paint(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Font stacks from next/font CSS variables, so the canvas uses the same self-hosted fonts. */
function font(varName: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return v ? `${v}, ${fallback}` : fallback;
}
const hand = () => font("--font-caveat", "cursive");
const display = () => font("--font-fraunces", "Georgia, serif");
const mono = () => font("--font-jetbrains", "monospace");

function seeded(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function letterSpacing(g: CanvasRenderingContext2D, v: string) {
  if ("letterSpacing" in g) (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = v;
}

export function woodTexture() {
  const t = canvasTexture(2048, 1024, (g, w, h) => {
    const rnd = seeded(11);
    const base = g.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, "#6a4326");
    base.addColorStop(0.5, "#7b4f2d");
    base.addColorStop(1, "#5d3a20");
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    const planks = 4;
    for (let p = 0; p < planks; p++) {
      const y0 = (p * h) / planks;
      g.fillStyle = `rgba(${p % 2 ? "0,0,0" : "255,210,160"},${0.03 + rnd() * 0.04})`;
      g.fillRect(0, y0, w, h / planks);
      g.fillStyle = "rgba(20,8,2,.55)";
      g.fillRect(0, y0, w, 3);
    }
    for (let i = 0; i < 1100; i++) {
      const y = rnd() * h;
      const amp = 2 + rnd() * 7;
      const f = 0.002 + rnd() * 0.008;
      const ph = rnd() * 6.28;
      g.strokeStyle = rnd() < 0.6 ? `rgba(38,18,6,${0.05 + rnd() * 0.13})` : `rgba(255,214,160,${0.02 + rnd() * 0.05})`;
      g.lineWidth = 0.5 + rnd() * 1.8;
      g.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const yy = y + Math.sin(x * f + ph) * amp + Math.sin(x * f * 3.3 + ph) * amp * 0.3;
        if (x === 0) g.moveTo(x, yy);
        else g.lineTo(x, yy);
      }
      g.stroke();
    }
    for (let k = 0; k < 6; k++) {
      const x = rnd() * w;
      const y = rnd() * h;
      for (let r = 3; r < 44; r += 4) {
        g.strokeStyle = `rgba(36,16,5,${0.14 - r / 360})`;
        g.lineWidth = 1.4;
        g.beginPath();
        g.ellipse(x, y, r * 2.4, r * 0.7, 0, 0, Math.PI * 2);
        g.stroke();
      }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 2.6);
  return t;
}

const COVER = "#1d3a34";

export function coverTexture() {
  const w = 1024;
  const h = Math.round((w * (D + 0.04)) / (W + 0.04));
  return canvasTexture(w, h, (g) => {
    const rnd = seeded(5);
    g.fillStyle = COVER;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(${rnd() < 0.5 ? "255,255,255" : "0,0,0"},${rnd() * 0.05})`;
      g.fillRect(rnd() * w, rnd() * h, 2, 2);
    }
    g.strokeStyle = "rgba(255,255,255,.12)";
    g.lineWidth = 3;
    g.strokeRect(40, 40, w - 80, h - 80);

    // Paper label
    const lw = w * 0.64;
    const lh = h * 0.21;
    const lx = (w - lw) / 2;
    const ly = h * 0.2;
    g.fillStyle = "#efe5cc";
    g.fillRect(lx, ly, lw, lh);
    g.strokeStyle = "#a99a78";
    g.lineWidth = 2;
    g.strokeRect(lx + 14, ly + 14, lw - 28, lh - 28);
    g.textAlign = "center";
    g.fillStyle = "#4a4134";
    g.font = `500 26px ${mono()}`;
    letterSpacing(g, "6px");
    g.fillText("RESEARCH NOTEBOOK", w / 2, ly + 66);
    letterSpacing(g, "0px");
    g.fillStyle = "#1f3b82";
    g.font = `700 104px ${hand()}`;
    g.fillText("Zubair Ahmed", w / 2, ly + lh * 0.66);
    g.fillStyle = "#6d604b";
    g.font = `400 21px ${mono()}`;
    g.fillText("vol. 2026 · ML · systems · algorithms", w / 2, ly + lh - 32);

    g.fillStyle = "rgba(255,255,255,.4)";
    g.font = `500 28px ${mono()}`;
    g.textAlign = "right";
    g.fillText("No. 001", w - 80, h - 80);
  });
}

export function insideCoverTexture() {
  const w = 1024;
  const h = Math.round((w * (D + 0.04)) / (W + 0.04));
  const t = canvasTexture(w, h, (g) => {
    g.fillStyle = "#e7dbbe";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(120,90,40,.08)";
    for (let y = 0; y < h; y += 22) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y + 30);
      g.stroke();
    }
    g.save();
    g.translate(w / 2, h * 0.42);
    g.rotate(-0.05);
    g.textAlign = "center";
    g.fillStyle = "#1f3b82";
    g.font = `600 64px ${hand()}`;
    g.fillText("If found, please return to", 0, 0);
    g.font = `700 96px ${hand()}`;
    g.fillText("Zubair Ahmed", 0, 110);
    g.font = `600 56px ${hand()}`;
    g.fillStyle = "#ad4218";
    g.fillText("(or just hire him)", 0, 200);
    g.restore();
  });
  // The cover flips over, so its inside face is seen rotated by 180°.
  t.center.set(0.5, 0.5);
  t.rotation = Math.PI;
  return t;
}

export function plaqueTexture() {
  return canvasTexture(512, 192, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, "#c9a14a");
    grd.addColorStop(0.5, "#f0d48a");
    grd.addColorStop(1, "#a8802f");
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = "rgba(60,40,10,.5)";
    g.lineWidth = 4;
    g.strokeRect(10, 10, w - 20, h - 20);
    g.textAlign = "center";
    g.fillStyle = "#3a2708";
    g.font = `700 58px ${display()}`;
    g.fillText("FPSC 2025", w / 2, 92);
    g.font = `500 26px ${mono()}`;
    letterSpacing(g, "5px");
    g.fillText("1ST PLACE", w / 2, 148);
  });
}

export function stickyTexture() {
  return canvasTexture(512, 512, (g, w, h) => {
    g.fillStyle = "#fde58a";
    g.fillRect(0, 0, w, h);
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, "rgba(0,0,0,0)");
    grd.addColorStop(1, "rgba(120,90,0,.12)");
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#3b2f10";
    g.font = `700 64px ${hand()}`;
    g.fillText("TODO", 40, 92);
    g.font = `600 50px ${hand()}`;
    ["✓ win FPSC '25", "✓ ICPC regionals", "☐ graduate '27", "☐ your team?"].forEach((line, i) =>
      g.fillText(line, 40, 172 + i * 76),
    );
  });
}

export function steamTexture() {
  return canvasTexture(128, 128, (g, w) => {
    const grd = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    grd.addColorStop(0, "rgba(255,255,255,.9)");
    grd.addColorStop(0.4, "rgba(255,255,255,.35)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, w, w);
  });
}

/**
 * Paints the top page of the 3D notebook as a copy of the HTML sheet: same paper,
 * same 32px rules, same margin line and holes, and the hero text drawn at the exact
 * positions of the [data-tex] elements. When the camera lands, the two line up.
 * With withText=false it paints the blank page underneath, once the HTML sheet has taken over.
 */
export function paintPage(existing: THREE.CanvasTexture | null, sheet: HTMLElement | null, withText = true) {
  const rect = sheet?.getBoundingClientRect();
  const cssW = rect?.width ?? 880;
  const cw = Math.min(2048, Math.round(cssW * Math.min(window.devicePixelRatio || 1, 2)));
  const ch = Math.round((cw * D) / W);
  const k = cw / cssW;
  const cssH = ch / k;

  const paint: Paint = (g) => {
    const cs = sheet ? getComputedStyle(sheet) : null;
    const num = (name: string, fb: number) => parseFloat(cs?.getPropertyValue(name) ?? "") || fb;
    const line = num("--line", 32);
    const marginX = num("--margin-x", 88);
    const holeX = num("--hole-x", 22);
    const root = getComputedStyle(document.documentElement);

    g.setTransform(k, 0, 0, k, 0, 0);
    g.fillStyle = cs?.backgroundColor || "#fbf6e8";
    g.fillRect(0, 0, cssW, cssH);
    g.fillStyle = root.getPropertyValue("--rule").trim() || "rgba(74,112,176,.22)";
    for (let y = line; y < cssH; y += line) g.fillRect(0, y - 1, cssW, 1);
    g.fillStyle = root.getPropertyValue("--margin-red").trim() || "rgba(212,78,66,.55)";
    g.fillRect(marginX - 1, 0, 2, cssH);
    g.fillStyle = "#1a130d";
    for (let y = 32; y < cssH; y += 64) {
      g.beginPath();
      g.arc(holeX, y, 6, 0, Math.PI * 2);
      g.fill();
    }

    if (withText && sheet && rect) {
      sheet.querySelectorAll<HTMLElement>("[data-tex]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        const text = (el.textContent ?? "").trim();
        g.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
        g.fillStyle = s.color;
        letterSpacing(g, s.letterSpacing === "normal" ? "0px" : s.letterSpacing);
        g.textBaseline = "middle";
        g.fillText(s.textTransform === "uppercase" ? text.toUpperCase() : text, r.left - rect.left, r.top - rect.top + r.height / 2);
      });
    }
  };

  if (existing && existing.image instanceof HTMLCanvasElement) {
    const c = existing.image;
    c.width = cw;
    c.height = ch;
    paint(c.getContext("2d")!, cw, ch);
    existing.needsUpdate = true;
    return existing;
  }
  return canvasTexture(cw, ch, paint);
}
