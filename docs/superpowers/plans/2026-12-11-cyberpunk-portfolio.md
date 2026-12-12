# Cyberpunk Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign `duythai-portfolio` into a high-tech Cyberpunk / Neo-Tokyo HUD portfolio with a black void (`#05060A`) interactive tech-blue internet network background, Anime.js v5 scroll-driven 3D Ring for Services, and crisp Vietnamese typography without sacrificing readability or conversion.

**Architecture:** Preserve all mock portfolio data in `src/data/portfolio.ts` and existing validation/filtering utilities, while introducing pure geometric math (`ringMath.ts`) and network particle math (`networkField.ts`) tested via Node's built-in test runner. Replace the light theme CSS tokens with `DESIGN.md` cyberpunk tokens, render a GPU-friendly HTML5 Canvas internet-mesh backdrop (`CyberNetworkBackground`), upgrade `ServicesSection` into a scroll-driven 3D Ring with keyboard/button/dot controls and mobile/reduced-motion fallback, and orchestrate all motion inside `src/motion/portfolioMotion.ts` using Anime.js v5 `createScope` and `onScroll`.

**Tech Stack:** React 19, TypeScript 6 (`erasableSyntaxOnly: true`, `verbatimModuleSyntax: true`), Vite 8, Anime.js `^5.0.1`, Node `node:test` runner.

**Spec:** `DESIGN.md` + User choice: Option 1 (Cyberpunk Balanced).

## Global Constraints

- Background void `#05060A`, surfaces `#0B0F1A` / `#111827`, grid line `#1E2A3F`, primary text `#E6F1FF`, muted text `#8EA2C0` (contrast ≥ 4.5:1), accents `#00F0FF` (cyan), `#0EA5E9` (tech-blue), `#FF2BD6` (magenta), `#7B2FFF` (violet), `#2BFFA6` (success), `#FF3B5C` (danger).
- Fonts with full Vietnamese diacritics: `Chakra Petch` (display/headings), `Be Vietnam Pro` (body), `JetBrains Mono` (HUD/mono labels).
- Anime.js v5 (`^5.0.1`) API only: `animate`, `createTimeline`, `createScope`, `onScroll`, `stagger`, `svg.createDrawable`, `text.scrambleText`. Clean `scope.revert()` on unmount/resize/reduced-motion.
- No scroll hijacking; natural vertical scroll drives the 3D Ring.
- Accessibility: semantic landmarks, single `h1`, `:focus-visible` thick neon border, `aria-hidden="true"` + `pointer-events: none` on decorative layers, `aria-live="polite"` on active ring item and form status, no flashes > 3Hz, full `prefers-reduced-motion` + manual "Giảm hiệu ứng" toggle.
- No fabricated projects, metrics, or testimonials; preserve `PORTFOLIO_DATA` placeholder markers and `tests/utils.test.ts`.

## Review Focus

1. `ringMath` boundary inputs (`panelCount` = 0, 1, 2; `panelWidth` <= 0; `progress` < 0 or > 1) must never return `NaN`, `Infinity`, negative radius, or out-of-range indices.
2. Reduced motion (`prefers-reduced-motion: reduce` or manual toggle) must immediately stop the canvas `requestAnimationFrame` loop, revert Anime.js timelines, and display Services in a flat accessible grid.
3. React StrictMode double-mount and window resize must `revert()` previous Anime.js scopes and cancel stale RAF handles without duplicate observers or memory leaks.
4. Keyboard navigation in `ServicesSection` 3D Ring (Prev/Next/Dot controls) must smoothly scroll to the exact section scroll position for that panel and announce the active service via `aria-live="polite"`.
5. Form errors, modal Escape/backdrop close, and horizontal overflow clipping (`overflow-x: clip`) must prevent layout breakages across desktop and mobile viewports.

---

### Task 1: Pure 3D Ring & Network Topology Utilities (TDD)

**Files:**
- Create: `src/utils/ringMath.ts`
- Create: `src/utils/networkField.ts`
- Test: `tests/ringMath.test.ts`
- Test: `tests/networkField.test.ts`

**Interfaces:**
- Produces in `src/utils/ringMath.ts`:
  - `RingGeometry = { radius: number; stepDeg: number; maxRotationDeg: number }`
  - `computeRingGeometry(panelCount: number, panelWidth: number, gapRatio?: number): RingGeometry`
  - `getActiveRingIndex(progress: number, panelCount: number): number`
  - `getTargetScrollTopForPanel(sectionTop: number, sectionHeight: number, viewportHeight: number, index: number, panelCount: number): number`
- Produces in `src/utils/networkField.ts`:
  - `NetworkNode = { x: number; y: number; vx: number; vy: number; radius: number; pulsePhase: number }`
  - `NetworkEdge = { from: number; to: number; strength: number }`
  - `computeAdaptiveNodeCount(width: number, height: number): number`
  - `findNetworkEdges(nodes: ReadonlyArray<Pick<NetworkNode, 'x' | 'y'>>, maxDistance: number, maxConnectionsPerNode?: number): NetworkEdge[]`

- [ ] **Step 1: Write failing tests in `tests/ringMath.test.ts` and `tests/networkField.test.ts`**
  Cover normal N=4 ring radius (`(w/2)/tan(pi/N) * (1 + gapRatio)`), stepDeg = 90, maxRotationDeg = -270, progress clamping (`-0.2 -> 0`, `1.5 -> 3`), single-panel edge case (`N <= 1`), adaptive node count capping for mobile vs desktop, and deterministic edge distance + max-connection capping.
- [ ] **Step 2: Run `node --test tests/ringMath.test.ts tests/networkField.test.ts` to verify RED**
  Expected: FAIL with module not found.
- [ ] **Step 3: Implement `src/utils/ringMath.ts` and `src/utils/networkField.ts`**
  Keep functions pure, zero DOM dependencies, safe against zero/negative inputs.
- [ ] **Step 4: Run `node --test tests/*.test.ts` to verify GREEN**
  Expected: All unit tests in `utils.test.ts`, `ringMath.test.ts`, and `networkField.test.ts` pass.

---

### Task 2: Fonts, Cyberpunk Design Tokens & Base CSS

**Files:**
- Modify: `index.html`
- Modify: `src/index.css`

**Interfaces:**
- Produces CSS custom properties in `:root`: `--bg-void`, `--bg-surface`, `--bg-elevated`, `--bg-glass`, `--line`, `--line-bright`, `--text`, `--text-muted`, `--text-dim`, `--neon-cyan`, `--neon-blue`, `--neon-magenta`, `--neon-violet`, `--neon-yellow`, `--success`, `--danger`, `--glow-cyan`, `--glow-blue`, `--font-display`, `--font-sans`, `--font-mono`, `--dur-fast`, `--dur-base`, `--dur-slow`, `--ease-cyber`.

- [ ] **Step 1: Update `index.html`**
  Add Google Fonts `Chakra Petch:wght@600;700` alongside `Be Vietnam Pro` and `JetBrains Mono`, and `<meta name="theme-color" content="#05060A" />`.
- [ ] **Step 2: Update `src/index.css`**
  Replace light-theme variables with `DESIGN.md` cyberpunk void palette, `#05060A` background, `Chakra Petch` display font token, thick neon `:focus-visible` outline, and `overflow-x: clip`.

---

### Task 3: Interactive Tech-Blue Internet Network Background (`CyberNetworkBackground`)

**Files:**
- Create: `src/components/CyberNetworkBackground.tsx`
- Consumes: `computeAdaptiveNodeCount`, `findNetworkEdges` from `src/utils/networkField.ts`

**Interfaces:**
- Produces: `CyberNetworkBackground({ reducedEffects }: { reducedEffects: boolean })`

- [ ] **Step 1: Implement `CyberNetworkBackground.tsx`**
  - Fixed full-screen layer (`aria-hidden="true"`, `pointer-events: none`, `z-index: 0`) over `#05060A` black void.
  - Layers:
    1. Subtle CSS perspective cyber-grid floor + radial dark vignette + faint horizontal scanlines (disabled when `reducedEffects` is true).
    2. HTML5 `<canvas>` rendering tech-blue (`#0EA5E9`) & neon-cyan (`#00F0FF`) network nodes, distance-weighted connection lines, animated data packets pulsing along edges, and gentle mouse-proximity highlight (only on fine pointer devices).
    3. Clean lifecycle: `ResizeObserver` / resize handler, `requestAnimationFrame` loop paused when `document.hidden` or `reducedEffects === true` (in reduced mode, draws one clean static constellation frame and stops).

---

### Task 4: HUD Navbar, Side Progress Rail & Hero Boot Sequence

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/HeroSection.tsx`

**Interfaces:**
- `Navbar({ reducedEffects, onToggleReducedEffects, activeSectionId }: NavbarProps)`
- `App` manages `reducedEffects` initialized from `window.matchMedia('(prefers-reduced-motion: reduce)').matches` + `activeSectionId` via `IntersectionObserver`, sets `data-reduced-effects` on root wrapper, and renders a desktop-only HUD side progress rail (`00`–`05`).

- [ ] **Step 1: Update `src/App.tsx`**
  Add `CyberNetworkBackground`, `reducedEffects` state + media query listener, `IntersectionObserver` scroll-spy for `#top`, `#services`, `#case-studies`, `#process`, `#about-faq`, `#contact`, and desktop HUD progress rail.
- [ ] **Step 2: Update `src/components/Navbar.tsx`**
  Cyberpunk dark glass navbar with `//` mono nav indices, active section highlight, manual `Hiệu ứng: Bật / Giảm` toggle (`aria-pressed`), and Escape-closable mobile menu drawer.
- [ ] **Step 3: Update `src/components/HeroSection.tsx`**
  Add compact HUD boot strip (`SYS.READY // 2026.12`), `Chakra Petch` hero heading with `.hero-highlight` RGB-split glow, `js-hero-scramble` marker for Anime.js `text.scrambleText`, chamfered cyber dossier card on the right with `#00F0FF`/`#0EA5E9`/`#2BFFA6` blueprint SVG, while keeping every real mock-data string from `PORTFOLIO_DATA`.

---

### Task 5: Signature Scroll-Driven 3D Ring (`ServicesSection`)

**Files:**
- Modify: `src/components/ServicesSection.tsx`
- Consumes: `getTargetScrollTopForPanel` from `src/utils/ringMath.ts`

**Interfaces:**
- DOM contract consumed by `portfolioMotion.ts`:
  - `.js-ring-rail` (`#services .ring-section`), `.ring-sticky`, `.ring-camera`, `.ring-scene`, `.ring`, `.ring-panel[data-index]`, `.ring-bg-grid`, `.js-ring-counter`, `.js-ring-progress-fill`.

- [ ] **Step 1: Refactor `src/components/ServicesSection.tsx`**
  - Render `// 01 — SERVICES` section header + 3D Ring stage containing all 4 service panels from `PORTFOLIO_DATA.services` in semantic DOM order.
  - Track `activeIndex` state (updated via custom event or callback from motion layer and synced with Prev/Next/Dot buttons).
  - Prev/Next/Dot buttons compute target scroll position via `getTargetScrollTopForPanel` and call `window.scrollTo({ top, behavior: reducedEffects ? 'auto' : 'smooth' })`.
  - Include `<div className="sr-only" aria-live="polite">` announcing active service title and index.
  - When `reducedEffects` is true or mobile breakpoint applies (`isCompact`), render the clean static `.services-grid` fallback with zero 3D transform obstruction.

---

### Task 6: Holographic Case Studies, Process Circuit, About/FAQ, Contact & Complete Stylesheet

**Files:**
- Modify: `src/components/CaseStudiesSection.tsx`
- Modify: `src/components/CaseStudyModal.tsx`
- Modify: `src/components/ProcessSection.tsx`
- Modify: `src/components/AboutFaqSection.tsx`
- Modify: `src/components/ContactSection.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/styles/portfolio.css`

- [ ] **Step 1: Upgrade JSX components with HUD terminal labels, chamfer frames, and accessible error indicators**
  - `CaseStudiesSection.tsx`: HUD cyber-wireframe preview with scanline veil cleared on hover, chamfered cards, preserved category tabs & modal trigger.
  - `CaseStudyModal.tsx`: dark elevated glass modal with neon cyan border & Escape/backdrop handling.
  - `ProcessSection.tsx`: glowing cyan/blue dashed circuit connector SVG + HUD step cards.
  - `AboutFaqSection.tsx`: cyber dossier card + neon-accented FAQ accordion.
  - `ContactSection.tsx`: uplink terminal styling + text & icon prefix (`⚠`) on validation errors and `✓` on success feedback.
  - `Footer.tsx`: cyber terminal footer.
- [ ] **Step 2: Rewrite `src/styles/portfolio.css`**
  Implement all cyberpunk void/surface/HUD/chamfer/glow/ring-3D/responsive/reduced-motion styles cleanly using CSS variables from `src/index.css`.

---

### Task 7: Anime.js v5 Motion Choreography & Scroll-Driven 3D Ring

**Files:**
- Modify: `src/motion/portfolioMotion.ts`
- Consumes: `computeRingGeometry`, `getActiveRingIndex` from `src/utils/ringMath.ts`

**Interfaces:**
- `initPortfolioMotion(rootElement: HTMLElement, options: { reducedEffects: boolean; onActiveServiceChange?: (index: number) => void }): () => void`
- `animateModalEntrance(modalElement: HTMLElement): () => void`
- `animateFilteredCards(gridElement: HTMLElement): () => void`

- [ ] **Step 1: Update `src/motion/portfolioMotion.ts`**
  - When `reducedEffects` is true (or `(prefers-reduced-motion: reduce)` matches), return no-op cleanup immediately so all content stays visible statically.
  - Hero timeline: quick boot status + `text.scrambleText` on `.js-hero-scramble` + staggered CTA/pillars + SVG blueprint draw + subtle status pulse.
  - Services 3D Ring (`setupServicesRing`): measure `.ring-panel` width, compute `computeRingGeometry(N, panelWidth, 0.28)`, set `--n`, `--radius`, `--i` CSS custom properties, attach `onScroll({ target: rail, enter: 'top top', leave: 'bottom bottom', sync: 0.35, onUpdate })` + `createTimeline({ defaults: { ease: 'linear' }, autoplay: scroll })` rotating `.ring`, tilting `.ring-scene` (`rotateX: [10, 2]`, `z: [-110, 60]`), and counter-shifting `.ring-bg-grid`. Only toggle `.is-active` class and call `onActiveServiceChange` when active index actually changes.
  - Debounced `ResizeObserver` / resize listener reverts and rebuilds the ring scope cleanly on width change (and switches off on `< 768px` compact layout).
  - Scroll-triggered section headers, case/about/contact cards, and process SVG stroke draw.

---

### Task 8: Final Verification (Tests, Lint, Build, Browser Inspection)

- [ ] **Step 1: Run full test suite (`node --test tests/*.test.ts`)**
  Confirm 100% pass, 0 skipped.
- [ ] **Step 2: Run lint and TypeScript + Vite build (`npm run lint` and `npm run build`)**
  Confirm exit code 0, zero warnings/errors.
- [ ] **Step 3: Live browser visual & interaction verification**
  Start `npm run dev`, inspect rendered page in Chrome via `browser` subagent at desktop (1440×900) and mobile (390×844): verify black cyber internet network background, 3D Ring scroll rotation & button/dot navigation, Case Study filter tabs + modal, Contact form validation, "Giảm hiệu ứng" toggle, zero horizontal overflow, and zero console errors.
