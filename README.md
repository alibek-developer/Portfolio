# Alibek — portfolio

True-black portfolio drawn in white line: girih, the geometric patterns of Registan, computed and drawn live on a 2D canvas.
The home page is one scroll-driven story, "how I work": understand, plan, build, check, then one white star per project, then about and contact. Copying the email places the visitor's star in the empty spot. Type is Archivo. Colour comes only from real things: tool logos (`src/data/brands.ts`) and each project's `color`.
Next.js (App Router), React, TypeScript, Tailwind CSS 4. No animation or 3D libraries.

Design: `docs/superpowers/specs/2026-12-31-portfolio-2027-girih-design.md`. Earlier versions: `archive/v1-src`, `archive/v2-src`, `archive/v3-src`.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test
npm run build && npm start
```

## Where things are

| What | Where |
|---|---|
| Page copy (EN/UZ) | `src/data/translations.ts` |
| Projects | `src/data/projects.ts` |
| Email, GitHub, site URL | `src/data/personal.ts` |
| Colours and type sizes | `src/app/globals.css` |
| Story chapters and their order | `src/components/sections/Story.tsx` |
| Story timing and camera (tested) | `src/lib/story.ts` |
| Story drawing and scroll | `src/components/girih/StoryStage.tsx` |
| Pattern geometry and tile colours | `src/lib/girih.ts` |

English is served at `/`, Uzbek at `/uz`. A test checks that both languages have the same keys.

## Add a project

Fill in a `draft` entry in `src/data/projects.ts` in both languages and set `status: "published"`. It gets its own star and chapter on the home page automatically, and its own page at `/work/<slug>`. List real screenshots (under `public/projects/`) in `gallery`.

## HDP Academy links

- `showGithub: false`: the public repo contains hidden obfuscated code in `init`, `backend/init` and `eslint.config.js`. Clean the repo before setting this to `true`.
- `showLive: false`: the deployment served raw source instead of the app when last checked (2026-12-19).

## Deploy

Import the repo in Vercel, deploy, then set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) to the production URL and redeploy. Without it, metadata points to `http://localhost:3000`.
