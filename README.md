# Zubair Ahmed — portfolio

A research-notebook portfolio. The site opens on a 3D desk at night: the lamp flickers on, the camera
moves in, the notebook cover opens, and the 3D page hands off seamlessly to the real HTML page.

Live: https://zubair-nine.vercel.app

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components) + **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **React Three Fiber 9** + **drei** + **three.js** for the desk scene (all models and textures are generated in code: no downloads)
- **Motion** for scroll reveals
- Self-hosted Google fonts via `next/font` (Fraunces, Newsreader, Caveat, JetBrains Mono)

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/profile.ts` | All the content: projects, wins, skills, links. Edit this to update the site. |
| `src/components/notebook/` | The HTML notebook page |
| `src/components/desk/` | The 3D scene: `rig.ts` (camera timeline + hand-off math), `objects.tsx`, `textures.ts`, `Scene.tsx` |
| `src/lib/desk-bus.ts` | Pre-paint boot script and the page ↔ scene events (skip, replay, lamp) |

## Behaviour notes

- The intro plays once per browser session; the ↺ button replays it, and the ☀/☾ button switches day and lamp light.
- Visitors who prefer reduced motion skip the intro. Devices without WebGL get a painted desk and the page straight away.
- The final camera pose is solved from the HTML sheet's on-screen size, so the 3D page lands exactly under it at any viewport.
