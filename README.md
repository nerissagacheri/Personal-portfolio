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

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, three.js with React Three Fiber and a custom GLSL point shader. No animation library.

## The ideas

- **Surface / Underneath:** the first screen has two layers and a lens between them (`src/components/hero/`).

## Contact form

Messages are sent through Gmail by `src/app/api/contact/route.ts`. It needs a Google app password in `GMAIL_APP_PASSWORD`: in `.env.local` on this computer, and in the environment settings of the host when deployed. The host must run server code (for example Vercel or Netlify). Without the password the form says it could not send and offers the visitor's email app.

## Where to edit

| What | File |
| --- | --- |
| Name, email, GitHub, navigation | `src/content/profile.ts` |
| Projects, statuses, case studies | `src/content/projects.ts` |
| Ticket lab scenarios | `src/components/lab/scenarios.ts` |
| Colours, type, layout | `src/app/globals.css` |
| 3D forms | `src/components/scene/shapes.ts` |
| Hero lens | `src/components/hero/Hero.tsx` |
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
