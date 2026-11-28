# Nerissa Gacheri: portfolio

"I build what you see. Then I go looking underneath."

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start
npm run typecheck
```

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, three.js with React Three Fiber and a custom GLSL point shader, canvas 2D for the simulator. No animation library.

`npm test` runs the tests for the failure simulator (Node 24).

## The ideas

- **Surface / Underneath:** the first screen has two layers and a lens between them (`src/components/hero/`).
- **Break my payment system:** a deterministic failure model with four defences (`src/components/chaos/`). Learn `sim.ts` well enough to explain it aloud.
- **X-ray:** press Alt + X to see which file draws each part, with live figures (`src/components/XRay.tsx`).
- **The log:** commit counts per day in `src/data/pulse.json`, aggregated from local git history on 27 November 2026. It does not update itself.

## Where to edit

| What | File |
| --- | --- |
| Name, email, GitHub, navigation | `src/content/profile.ts` |
| Projects, statuses, case studies | `src/content/projects.ts` |
| Ticket lab scenarios | `src/components/lab/scenarios.ts` |
| Colours, type, layout | `src/app/globals.css` |
| 3D forms | `src/components/scene/shapes.ts` |
| Hero lens | `src/components/hero/Hero.tsx` |
| Failure simulator | `src/components/chaos/sim.ts` |
| Portrait and screenshots | `public/images/` |

Page copy lives in each `src/app/*/page.tsx`.

## Before publishing

1. Read every page and confirm the wording is true and sounds like you.
2. Confirm that collaborators and clients are happy for team work, screenshots and architecture notes (especially AllSet) to appear.
3. Set `NEXT_PUBLIC_SITE_URL` to the real address **at build time** so canonical links, the sitemap and social previews are correct.
4. Add LinkedIn to `src/content/profile.ts` and the pages that list channels, if you want it shown.

## Credits

Fonts: Bricolage Grotesque, Newsreader and IBM Plex Mono (SIL Open Font License). Map points derived from Natural Earth data through `world-atlas`. Project screenshots belong to their respective owners.
# Personal-portfolio
