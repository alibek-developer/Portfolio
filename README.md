# Alibek — portfolio

Black-and-white, typography-led portfolio with a 3D hero and scroll-driven motion.
Next.js (App Router) · React · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger, SplitText, ScrambleText) · Lenis · Three.js / React Three Fiber.

Design and plan: `docs/superpowers/specs/2026-12-19-portfolio-design.md`, `docs/superpowers/plans/2026-12-19-portfolio-v1.md`.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm test
npm run build && npm start
```

## Languages

English is served at `/`, Uzbek at `/uz` (and `/uz/work/<slug>`). Internally both live under `src/app/[lang]`; `next.config.ts` rewrites `/` and `/work/:slug` to the English segment.
All copy lives in `src/data/translations.ts` (typed; a test checks that `en` and `uz` have the same keys). Accent words in headlines are wrapped in `*asterisks*`.

## Edit content

| What | Where |
|---|---|
| Email, GitHub, site URL | `src/data/personal.ts` |
| Page copy (EN/UZ) | `src/data/translations.ts` |
| Skills | `src/data/skills.ts` |
| Projects | `src/data/projects.ts` |

### Add a project

Edit `src/data/projects.ts`: fill one of the `draft` entries (or add a new one) with real details in both languages, then set `status: "published"`. It then appears in Selected Work and gets its own page at `/work/<slug>` and `/uz/work/<slug>` automatically. Drafts are neither rendered nor routed. Add real screenshots under `public/projects/` and list them in `gallery` to show the gallery section.

### HDP Academy live link

`showLive: false` hides the live link because `https://hdpapp-topaz.vercel.app/` currently serves the raw `index.ts` source instead of the app (the HDP repo's `vercel.json` has no build or output configuration; an Expo web export would fix it). Once it works, set `showLive: true`.

## Deploy to Vercel

1. Push this folder as its own repository (it currently sits inside a larger repo) and import it in Vercel. Framework preset: Next.js, defaults for build and output.
2. Deploy once to get the production URL.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` (see `.env.example`) with that URL (or your custom domain) and redeploy, so canonical URLs, `hreflang`, the sitemap and Open Graph use it.
4. Check `/sitemap.xml`, `/robots.txt`, and share a link to confirm the preview image (`/opengraph-image`).

## Known limitations

- The HDP visual is an illustrative wireframe mockup, labelled as such; there are no real app screenshots yet.
- Projects two and three are unpublished placeholders (no real details were provided).
- "1+ year of experience" is shown in the hero and About; the timeline shows "2022 — started programming" and "2026 — HDP Academy". Adjust the wording in `translations.ts` if you prefer a different framing.
- Without `NEXT_PUBLIC_SITE_URL`, metadata falls back to `http://localhost:3000`.
- Lighthouse was not run in this environment; performance relies on a lazy-loaded 3D scene that pauses off-screen, reduced DPR/geometry on mobile, and a static fallback.
# Portfolio
