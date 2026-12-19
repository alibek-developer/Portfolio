# Alibek Portfolio — Design

Date: 2026-12-19 · Status: awaiting approval · Source spec: the PRD the owner pasted in chat (kept as the product spec; this doc records decisions made on top of it).

## Intent
A single-page, black-and-white, editorial portfolio for Alibek (Software Engineer, ~1 year experience, Uzbekistan). It must read as a custom art-directed site, not a template. Audience: recruiters, teams, founders. Success: a visitor understands who he is, opens HDP Academy, and emails him.

## Goals / Non-goals / Anti-goals
- Goals: premium typography-led design; one signature 3D hero; cinematic but controlled scroll motion; EN/UZ; fast; accessible; truthful content.
- Non-goals: CMS, backend, contact form, blog, theme toggle, analytics, portrait photo.
- Anti-goals: generic dev-template look; invented achievements/employers/dates; scroll-hijacking; 3D that blocks loading; copying the reference sites.

## Decisions made with the owner
- No photo anywhere. About is typography + small 3D/graphic details.
- Scroll-effect inspiration: pulatdzyn.com (source read: GSAP + ScrollTrigger + SplitText + ScrambleText + Lenis). We borrow the *ideas* only, re-expressed in our own identity.
- Experience section = real milestones only: (a) the year he started programming, (b) HDP Academy.

## Scroll / motion language (borrowed ideas, original execution)
| Where | Effect |
|---|---|
| Preloader | ALIBEK revealed by mask, 0→100%, thin line; short, skippable, reduced-motion safe |
| Headlines everywhere | SplitText chars/words rise from a mask (`yPercent 110→0`, expo.out, small stagger), `once` |
| Hero | on scroll the 3D sculpture shrinks/recedes and the headline drifts up (`scrub`) |
| About | large paragraph brightens word by word (`scrub`, opacity) |
| Selected Work | **only pinned section**: HDP device mockup scales 0.56→1, then metadata fades in; slots 2–3 stay hidden until real data exists |
| Experience | vertical timeline line draws with scroll; entries reveal |
| Tech | monochrome grid; hover scrambles the label (ScrambleText) |
| Statement | oversized text, scrubbed word highlight + slow horizontal drift line |
| Contact / Footer | large text rises by chars; giant ALIBEK wordmark in footer |
All motion off or reduced under `prefers-reduced-motion`; no other scroll pinning.

## Approaches considered (how it is built) — owner delegated the how; my pick marked
1. **Next.js App Router + R3F + GSAP + Lenis (PRD stack)** — picked. Matches PRD, Vercel-native, route-based case studies and metadata.
2. Astro + islands — lighter, but R3F/GSAP everywhere gives little gain and departs from the PRD.
3. Vanilla Vite + Three — maximum control, but loses routing/SEO/i18n tooling.

## Technical calls (mine, correctable)
- Stack per PRD: Next.js, React, TypeScript, Tailwind, GSAP (+`@gsap/react`, ScrollTrigger, SplitText, ScrambleText), Lenis, three, `@react-three/fiber`, drei, lucide-react, clsx, tailwind-merge. Exact versions are chosen and verified at install time, not assumed.
- Fonts: Inter Tight (sans) + Instrument Serif italic for accent words, via `next/font`. Not the reference site's Playfair.
- Lenis is a single instance driven by `gsap.ticker`; `lenis.on('scroll', ScrollTrigger.update)`; `lagSmoothing(0)`.
- i18n: language in the URL — `/` English, `/uz` Uzbek, `/work/[slug]` and `/uz/work/[slug]`. One translation dictionary, typed; metadata and `hreflang` per language. Switcher keeps the current section.
- Hero 3D: one chrome twisted-torus sculpture, procedural lighting (drei Lightformers, no external HDR/GLB downloads), subtle mouse parallax, slow rotation. Lazy-loaded; renders only while visible; lower DPR and geometry detail on mobile; static SVG/CSS fallback when WebGL is missing or fails. The scene can never block the page.
- Content lives in `src/data/*` (personal, projects, skills, translations, links). Project `status: "published" | "draft"`; drafts are not rendered or routed.
- Contact: `mailto:` + copy-to-clipboard with visible feedback. No form, no backend.
- Scaffold in this folder (`portfolio/`). It sits inside a larger git repo that also holds the CRM and HDP admin work; nothing is committed until the owner asks, and a separate repo for the portfolio is recommended before deploying.
- Phases and quality gates follow the PRD (lint, `tsc`, production build, check at 360/768/1440, keyboard, reduced motion, no-WebGL).

## Verified facts about HDP Academy (from the repo, 2026-12-19)
- Repo `alibek-developer/HDP-App` (public, MIT), created 2026-10-30; TypeScript; Expo SDK 58, React Native 0.88, React Navigation, Zustand + AsyncStorage.
- README (Uzbek): math-learning app, flow video lesson → example → test → result; correct answers earn coins and XP, coins can be exchanged for real prizes in a shop; 22 screens; `backend/` (wrangler/Cloudflare-style) and push-notification docs exist.
- Copy for the site is limited to these facts. Anything beyond (users, results, role details) stays out until supplied.
- **Problem:** `https://hdpapp-topaz.vercel.app/` currently serves the raw `index.ts` source as `video/mp2t` (repo's `vercel.json` has no build/output config), so the live link is broken and cannot supply screenshots.

## Owner answers (approved 2026-12-19)
1. Started programming in **2022**. Timeline milestones: 2022 — started programming; 2026 — HDP Academy. Note: the PRD says "1+ year of experience"; that is kept as the professional-experience label and 2022 is shown only as "started programming". Owner may revise wording after seeing v1.
2. HDP live link is **hidden** (`liveUrl` kept in data but `showLive: false`) until the deployment is fixed.
3. HDP visual is an **illustrative device mockup**, labelled as illustrative; no fake screenshots.
4. Build v1 now; owner reviews it and sends suggestions for v2.

## Left to the builder
Component breakdown, exact type scale/spacing tokens, sculpture geometry tuning, Uzbek copy drafting (owner reviews), SEO/structured data, sitemap/robots, Vercel instructions.
