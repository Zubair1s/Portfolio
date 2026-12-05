/**
 * Tiny event bus between the HTML page and the 3D desk scene.
 * The intro state itself lives on <html> classes so CSS can react before React hydrates:
 *   .intro  → intro is playing (sheet hidden, scroll locked)
 *   .no-3d  → WebGL unavailable or failed; static desk background
 *   data-lamp="day" | "night"
 */
export type DeskEvent = "skip" | "replay" | "lamp";
export type Lamp = "day" | "night";

const bus = typeof window !== "undefined" ? new EventTarget() : null;

export function emitDesk(type: DeskEvent) {
  bus?.dispatchEvent(new Event(type));
}

export function onDesk(type: DeskEvent, fn: () => void) {
  bus?.addEventListener(type, fn);
  return () => bus?.removeEventListener(type, fn);
}

export function getLamp(): Lamp {
  if (typeof document === "undefined") return "night";
  return document.documentElement.dataset.lamp === "day" ? "day" : "night";
}

export function setLamp(lamp: Lamp) {
  document.documentElement.dataset.lamp = lamp;
  try {
    localStorage.setItem("lamp", lamp);
  } catch {}
  emitDesk("lamp");
}

/** Runs before first paint (inlined in <head>). Keep it dependency-free ES5. */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');
var l;try{l=localStorage.getItem('lamp')}catch(e){}
if(l!=='day'&&l!=='night'){l=matchMedia('(prefers-color-scheme: light)').matches?'day':'night'}
d.dataset.lamp=l;
var gl=false;try{var c=document.createElement('canvas');gl=!!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){}
if(!gl){d.classList.add('no-3d');return}
var s=false;try{s=sessionStorage.getItem('introSeen')==='1'}catch(e){}
if(!s&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro');
try{history.scrollRestoration='manual'}catch(e){}
setTimeout(function(){if(!window.__deskStarted){d.classList.remove('intro')}},7000)}})();`;
