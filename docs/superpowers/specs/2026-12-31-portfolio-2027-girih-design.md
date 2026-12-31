# Alibek Portfolio 2027 (v3, "Girih") — Design

Date: 2026-12-31 · Status: approved by the owner in chat · Supersedes the look in `2026-12-19-portfolio-design.md`; its content rules still apply.

## Intent
A new version of the existing portfolio that recruiters and clients remember, and that leads them to email Alibek. (The purpose is the builder's reading; the owner did not correct it.)

## Goals
- One memorable idea: girih, the geometric patterns of Registan. It joins Uzbekistan, mathematics (HDP Academy) and code.
- Projects come first after the hero.
- HDP Academy is told as a full case study with real app screenshots.
- Fast on phones; few effects besides the pattern.

## Non-goals
CMS, backend, contact form, blog, theme toggle, holiday decoration, new languages.

## Anti-goals
- The current cream paper + serif + orange look, or any other template look.
- Invented facts, outcomes, users or screenshots.

## Approaches
1. **New girih identity on the existing Next.js code** — picked by the owner. Keeps routing, i18n, SEO and data; replaces the visual layer.
2. Keep the current look and only improve content — cheapest, but the look stays generic.
3. Rebuild from scratch in another stack — no visitor-facing gain, loses working routing and i18n.

## Design (as approved)
- **Hero:** a pattern drawn live by code replaces the 3D knot. It responds to pointer and touch. Beside it: the name and one sentence on what he does.
- **Colour:** tile cobalt, turquoise, white, deep ink.
- **Type:** a strict geometric sans replaces the serif.
- **Order:** hero → projects → about and path → contact. The separate technologies section and the large statement are removed.
- **HDP Academy:** problem, solution, result, with real screenshots.
- **Motion:** the pattern reassembles between sections; other effects are few.
- **Unchanged:** EN at `/`, UZ at `/uz`, all URLs, verified facts only. The current version is archived.

## Constraints
- `prefers-reduced-motion` shows a complete static pattern. All text is readable without JavaScript animation.
- No horizontal overflow from 320px. WCAG AA text contrast. Keyboard access throughout.
- Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.

## Builder's calls
- Pattern rendered in 2D (canvas or SVG), so three.js and its packages can be removed.
- Archive the current source to `archive/v2-src`.
- Skills fold into the about section as one line of text.
- "Result" in the case study means what was built, since no usage numbers are known.
- Until real HDP screenshots exist, the current labelled mockup stays. Projects two and three stay hidden until the owner supplies details.

## Update, 2026-12-31 (owner's request: dark mode, remove the old look)
- The site is dark only: deep ink ground, cobalt, turquoise, white.
- GSAP, Lenis and lucide were removed along with three.js; the pattern is the only motion.
- The old mockup is replaced by drawings of the four learning steps, labelled as drawings.
- The HDP-App GitHub link is hidden because that repo contains hidden obfuscated code. Real app screenshots wait until it is cleaned, since the app must not be run before that.

## Update 2, 2026-12-31 (owner's request: tell the portfolio as a story, with scroll animation)
- The home page is one pinned scene driven by scroll, in six chapters: cover, 2022, tools, HDP Academy, today, the empty place (contact).
- This replaces the separate sections and the "few effects" rule. Scroll itself stays native; only the scene is eased.
- Reduced motion: chapters become plain screens with a finished still picture each.

## Update 3, 2026-12-31 (owner's request: new colours and font, keep the story)
- Palette: suzani at night. Aubergine ground, pomegranate, plum, saffron, rose, cream. Neighbouring big stars never share a colour.
- Type: Lalezar (headings), Onest (text). Replaces Jost.
- New ending: copying the email makes the camera step back while the visitor's cream star fills the empty place.

## Update 4, 2026-12-31 (owner's request: more serious, the story too)
- Palette: cut stone. Near-black green, three depths of malachite, grey stone, brass as the only accent. Replaces suzani.
- Type: Archivo, slightly wide, for everything. Replaces Lalezar and Onest.
- Motion: tiles part and settle; no tumbling or flying in. The pointer effect is weaker.
- Copy: plain statements of fact instead of metaphors. The six chapters stay.

## Update 5, 2026-12-31 (discussed and agreed with the owner)
- True black, white line, grey secondary text, no accent colour. White fill only where attention belongs (project stars, the visitor's star).
- The story is "how I work": understand, plan, build, check. It names no project, so adding projects never changes it.
- Each published project is a white star with its own chapter, all in the same form. The phone drawing stays on the HDP page only.
- The four process sentences are drafts written for the owner; they must match how the owner really works.
- The green version is kept in `archive/v3-src`.

## Update 6, 2026-12-31 (agreed with the owner: the text side felt empty)
- Step and project titles are large; a line drawn on the canvas runs between title and sentence and is the drawing's own axis (`tie`, `ruleAt` in `src/lib/story.ts`, `--rule` in `globals.css`).
- Two faint lines carry the drawing's height to the left in steps 1 to 3. The pattern continues very faintly behind text instead of being cut to black.

## Update 7, 2026-12-31 (agreed with the owner)
- The site stays black and white; colour comes only from real things: tool logos light up in step 3 as each star closes, and a project's own colour sits in the centre of its white star.
- The drawing shows its real numbers (360°, 12 × 30°, 30°, live contact angle θ).
- The last screen sits inside the visible outline of the empty place, with the same line under its headings.
- Progress: a star that completes itself plus chapter links on large screens, a thin line under the header on phones.
