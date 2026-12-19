# Alibek Portfolio v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (native, this session). Steps use checkbox syntax.

**Goal:** Ship v1 of the black-and-white, typography-led, 3D + scroll-motion portfolio described in the spec.

**Architecture:** Next.js App Router site. Content in `src/data/*`, typed EN/UZ dictionary, language in URL (`/`, `/uz`). One Lenis instance driven by `gsap.ticker`; GSAP/ScrollTrigger effects in small reusable animation components. One lazy-loaded R3F hero scene with a static fallback.

**Tech Stack:** Next.js, React, TypeScript, Tailwind, GSAP (+`@gsap/react`, ScrollTrigger, SplitText, ScrambleText), Lenis, three, `@react-three/fiber`, `@react-three/drei`, lucide-react, clsx, tailwind-merge, vitest (data/i18n tests only).

**Spec:** `docs/superpowers/specs/2026-12-19-portfolio-design.md` (plus the PRD pasted in chat).

## Global Constraints
- Palette: bg `#080808`, text `#F5F5F5`, secondary `#929292`, muted `#606060`, border `rgba(255,255,255,0.12)`, surface `#111111`. Black/white only.
- Fonts: Inter Tight + Instrument Serif italic via `next/font`.
- Never invent facts. Allowed facts: Alibek, Software Engineer, Uzbekistan, 1+ year experience, started programming 2022, HDP Academy (verified stack/features in spec), email `a1ibekdew0@gmail.com`, GitHub `https://github.com/alibek-developer`, HDP repo `https://github.com/alibek-developer/HDP-App`.
- HDP live link hidden (`showLive: false`). HDP visual = illustrative mockup, labelled illustrative. Projects 2–3 are drafts: not rendered, not routed.
- One Lenis instance; only the HDP showcase is pinned; no other scroll-hijack.
- `prefers-reduced-motion`: no scrubbed/staggered motion, no preloader animation, no 3D autorotation.
- No horizontal overflow from 320px up. No new dependency beyond the stack above.

## Review Focus
- No WebGL / context lost → static fallback shows, page still usable.
- Reduced motion on → all text visible without animation (no invisible-until-animated content).
- 320px width → no horizontal overflow, no clipped headline.
- Clipboard API unavailable → copy button falls back to selecting the email and says so.
- `/work/unknown` and `/work/<draft-slug>` → 404.
- Language switch keeps the current section and updates `<html lang>`.
- Anchor nav works with Lenis (no jump, hash updates).
- Fonts loading late → ScrollTrigger refreshed, no layout jump.

---

### Task 1: Scaffold, tooling, design tokens
**Files:** Create Next app in project root; `src/app/globals.css`, `src/lib/utils.ts` (`cn(...inputs: ClassValue[]): string`), `vitest.config.ts`.
**Produces:** CSS variables for palette/type scale, `cn`, scripts `lint`, `typecheck`, `test`.
- [ ] Scaffold Next (TypeScript, Tailwind, ESLint, App Router, `src/`), keep `docs/` and `.kombai/` untouched.
- [ ] Install the stack and vitest; fonts in `layout.tsx`; tokens in `globals.css`.
- [ ] Verify: `npm run lint && npx tsc --noEmit && npm run build` pass.

### Task 2: Data layer, i18n, routing
**Files:** `src/data/{personal,projects,skills,translations,links}.ts`, `src/lib/i18n.ts`, `src/app/[[...lang]]` routing (`/`, `/uz`), tests `src/data/__tests__/content.test.ts`.
**Interfaces — Produces:** `type Lang = "en" | "uz"`; `getDictionary(lang: Lang): Dictionary`; `type Project`; `getPublishedProjects(): Project[]`; `getProject(slug: string): Project | undefined` (undefined for drafts).
- [ ] Tests: `en` and `uz` dictionaries have identical key sets; `getPublishedProjects()` returns only `hdp-academy`; `getProject("project-two")` is `undefined`; no published project has an empty required field.
- [ ] Implement; run `npm test` → PASS.

### Task 3: Motion infrastructure
**Files:** `src/components/animations/{AnimationProvider,TextReveal,ScrollReveal}.tsx`, `src/hooks/{useReducedMotion,useMediaQuery}.ts`, `src/lib/animations.ts`.
**Produces:** `<AnimationProvider>` (registers plugins, one Lenis, `gsap.ticker` link, `lagSmoothing(0)`, refresh on `document.fonts.ready`); `<TextReveal as="h1|h2|p" mode="chars|words|scrub">`; `<ScrollReveal>`; `scrollToId(id: string): void` using Lenis.
- [ ] Reduced-motion path renders final state with no GSAP setup. Verify in browser both modes.

### Task 4: UI primitives, Navbar, language switch, Preloader
**Files:** `src/components/ui/{Button,SectionLabel,MagneticLink}.tsx`, `src/components/layout/{Navbar,LanguageSwitcher,Preloader}.tsx`.
- [ ] Navbar: transparent→dark on scroll, active-section indicator, mobile menu with focus trap and `Esc`, skip link. Switcher navigates `/` ↔ `/uz` preserving hash.
- [ ] Preloader: mask-reveal wordmark, 0→100%, ≤1.6s, skipped on reduced motion and on repeat visits (sessionStorage).

### Task 5: Hero + 3D sculpture
**Files:** `src/components/sections/Hero.tsx`, `src/components/three/{HeroScene,Sculpture,SceneFallback}.tsx`.
- [ ] `HeroScene` loaded via `next/dynamic({ ssr: false })`; chrome twisted-torus, procedural Lightformers lighting, mouse parallax, `frameloop` paused when off-screen, DPR/segments reduced on mobile, error boundary + WebGL check → `SceneFallback`.
- [ ] Scroll: sculpture scales down, headline drifts up (`scrub`). Verify no-WebGL by forcing the fallback.

### Task 6: About + Statement
**Files:** `src/components/sections/{About,Statement}.tsx`.
- [ ] About: PRD copy, word-by-word scrub brighten. Statement: oversized copy, scrubbed words + slow horizontal drift line.

### Task 7: Selected Work + HDP pinned showcase
**Files:** `src/components/projects/{ProjectCard,DeviceMockup}.tsx`, `src/components/sections/SelectedWork.tsx`.
- [ ] Renders published projects only. HDP: pinned, mockup scales 0.56→1, metadata fades in; mockup labelled "Illustrative"; GitHub link shown, live link hidden when `showLive` is false.

### Task 8: Experience + Tech stack
**Files:** `src/components/sections/{Experience,TechStack}.tsx`.
- [ ] Timeline: 2022 started programming; 2026 HDP Academy; line draws with scroll. Tech grid from `skills.ts` with ScrambleText hover (disabled under reduced motion).

### Task 9: Contact + Footer
**Files:** `src/components/sections/Contact.tsx`, `src/components/layout/Footer.tsx`.
- [ ] `mailto:` CTA; copy button with visible "Copied" state and the clipboard-unavailable fallback; footer with giant wordmark, links, current year, back-to-top.

### Task 10: Project detail route
**Files:** `src/app/work/[slug]/page.tsx` (+ `/uz` variant), `src/components/projects/{ProjectHero,ProjectGallery}.tsx`.
- [ ] Sections render only when data exists; `generateStaticParams` from published projects; unknown/draft slug → `notFound()`; back-to-work and next-project links.

### Task 11: SEO
**Files:** `src/app/{sitemap,robots}.ts`, `generateMetadata` per page, JSON-LD (`Person`), favicon, OG image.
- [ ] Title/description from the spec; `hreflang` EN/UZ; canonical uses `NEXT_PUBLIC_SITE_URL` (placeholder until the Vercel URL exists — documented).

### Task 12: QA and handoff
- [ ] `npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build` all pass.
- [ ] In a real browser at 360 / 768 / 1440: no overflow, keyboard path works, reduced motion works, no console errors, both languages, `/work/hdp-academy` loads, `/work/project-two` is 404.
- [ ] `README.md`: run, edit content, add a project, deploy to Vercel, known limitations (HDP live link hidden, mockup illustrative, canonical URL pending).
