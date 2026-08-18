# GENESIS — Implementation Plan

Status: preparation complete (audit → skills → research → design system). Implementation not started.

---

## 1. Current architecture

- **Stack:** None. `landing.html` is a single self-contained file — inline CSS + one IIFE script. No `package.json`, no git repo, no build system, no dependencies.
- **Assets:** 240 JPEG frames (`ezgif-frame-001.jpg` → `240`), 1920×1080, ~15.9 MB total (~66 KB avg), 25 fps ≈ 9.6 s. Duplicated in project root **and** `frames/`; `landing.html` references the root copies.
- **Styling:** Plain CSS with custom properties. Existing tokens are minimal: `--ink #fff`, `--deep #05070a`, `--dim`, `--faint`, `--line`. Uses **Inter** (generic; will be replaced).
- **Routing:** Single page, anchor navigation only (`#origin`, `#frames`, `#chapters`).
- **Sections:** Loader → hero (canvas behind) → origin story → frames gallery → chapters → footer.

## 2. Existing animation architecture (PRESERVE)

Canvas-drawn, scroll-scrubbed image sequence (`landing.html:509-676`). Production-grade already:

- Rolling decode cache (`Map`, `WINDOW=14`, `MAX_FLIGHT=6`) — bounded memory, never loads all 240 frames
- Direction-aware decode scheduling; eased progress (`cur += (prog - cur) * 0.08`)
- Crossfade between adjacent frames (`globalAlpha = frac`)
- DPR capped at 2; cover-fit draw; `requestAnimationFrame` loop
- Reduced-motion fallback → static mid-sequence frame

**Decision:** do not replace. Integrate around it. The canvas scrubber reads `window.scrollY`, so Lenis must be the single scroll driver.

## 3. Recommended tech stack

- **Build:** Vite + vanilla ES modules (component-style functions, shared tokens). No React — canvas + scroll site; a framework only adds weight.
- **Animation:** GSAP + ScrollTrigger + **Lenis** (vanilla, via npm). Keep the canvas scrubber untouched.
- **3D:** skip Three.js in core. Optional lazy-loaded shader element on the archive page later.
- **Fonts:** Google Fonts, `font-display: swap`.
- **Assets:** keep JPEG frames (opaque → no alpha overhead). Optionally re-encode to WebP for the archive gallery only.

## 4. Skills / tools acquired

Installed (verified in `~\.agents\skills`):
- `gsap-framer-scroll-animation` (3K installs) — full GSAP ScrollTrigger + Lenis reference
- `threejs` (2.4K installs) — 3D/post-processing guidance

Already present & loaded:
- `frontend-design` + `anthropic-frontend-design` — anti-AI-slop craft, typography/color/motion
- `ui-ux-pro-max` — 99 UX guidelines, motion/contrast/a11y rules
- `design-consistency-auditor` — token discipline + a11y audit
- `web-design-guidelines` — Vercel standards

Toolchain available on machine: Node v25, npm 11, git, Python 3.11, ffmpeg 8.

## 5. Design system — GENESIS

### Typography
- Display: **Unbounded** (wide, cosmic, title-sequence energy) — wordmark, chapter numerals, big statements
- Body: **Archivo** (refined grotesque, warm, readable)
- Mono: **IBM Plex Mono** — metadata, frame counts, timeline labels

### Color
| Token | Value | Role |
|---|---|---|
| `--void` | `#060809` | near-black base |
| `--surface` | `#0B0E12` | warm near-black surface |
| `--bone` | `#EAE6DE` | off-white text |
| `--electric` | `#5E8BFF` | restrained electric blue — metadata/interaction |
| `--gold` | `#C9A361` | warm gold — chapter markers, highlights |
| `--dim` | `#9AA6B2` | secondary text |
| `--faint` | `rgba(234,230,222,.55)` | tertiary text |
| `--line` | `rgba(234,230,222,.12)` | borders/dividers |

### Spacing
- 4 px base scale; section rhythm `clamp(96px, 14vh, 168px)`; container 1240 px.

### Motion tokens
- Reveal easing `cubic-bezier(.16,1,.3,1)`; scroll scrub linear (`ease: none`)
- Durations: micro 150–300 ms, reveals 700–1100 ms, page enter ~900 ms / exit ~600 ms, stagger 60–90 ms
- `prefers-reduced-motion`: collapse to single fade/static — no scrub, no Lenis

## 6. Page architecture

| Route | Purpose |
|---|---|
| `index.html` | preserved canvas scrub + origin story |
| `film.html` | pinned scrub chapter + timeline |
| `archive.html` | frames/cards grid (+ optional WebGL element) |
| `about.html` | editorial manifest |

Shared CSS/JS via Vite modules; each page loads only what it needs.

## 7. Component architecture

Reusable components (shared module library):
`Navbar`, `Footer`, `PageTransition`, `Hero` (canvas), `SectionHeader`, `Timeline`, `ArchiveCard`, `MetadataLabel`, `CTA`, `ProgressIndicator`, `Marquee`, `ChapterIndex`.

## 8. Animation architecture

- **Lenis** drives scroll on non-touch devices; synced via the canonical recipe:
  `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(time => lenis.raf(time*1000))` + `gsap.ticker.lagSmoothing(0)`
- Canvas scrubber reads Lenis-driven `scrollY` (no change to its logic)
- `ScrollTrigger.batch` for reveals; pinned scrub sections on `film.html`; character-staggered headlines; horizontal chapter gallery
- Page transitions: exit ~600 ms → load route → enter ~900 ms

## 9. Performance strategy

- Preserve bounded rolling-decode cache; DPR cap 2
- `content-visibility: auto` on below-fold sections; lazy frames
- `font-display: swap`; animate transform/opacity only
- No Lenis on touch devices; reduced-motion short-circuits JS motion
- `ScrollTrigger.refresh()` after fonts/layout settle

## 10. Testing strategy

- Static preview server + browser QA at 375 / 768 / 1440
- Reduced-motion on/off verification
- Performance-tab frame profiling (aim ~60fps during scrub)
- Optional: Playwright smoke test (load, scroll, no console errors)

---

## Quality bar

Target: premium creative-development portfolio / Awwwards-level experience — NOT "nice modern website". Own visual identity; do not copy another site. GENESIS voice: cosmic, deliberate, cinematic — "from the void".
