# Web Design Consultant Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, high-credibility personal portfolio website for a Web Design Consultant in Vietnamese with modular mock data, interactive case study details, static brief-builder contact flow, and purposeful `animejs` v5 animations.

**Architecture:** Clean React 19 + TypeScript + Vite SPA organized into a centralized mock data module (`src/data/portfolio.ts`), pure testable utilities (`src/utils/*`), scoped `animejs` v5 motion hooks (`src/motion/*`), and focused section components (`src/components/*`) styled with CSS design tokens in `src/index.css` and `src/styles/portfolio.css`. Pure logic is unit-tested using Node 24's native `node --test` runner with zero extra dependencies.

**Tech Stack:** React 19.3, TypeScript 6, Vite 8, Anime.js 5.0.1, CSS Custom Properties, Node 24 built-in `node:test`.

**Spec:** [docs/superpowers/specs/2026-12-11-web-consultant-portfolio-design.md](../specs/2026-12-11-web-consultant-portfolio-design.md)

## Global Constraints
- Static frontend only: zero backend API calls or server dependencies (`DESIGN.md`, user requirement).
- Do not add npm dependencies (`DESIGN.md` §7).
- `animejs` `^5.0.1` only; respect `prefers-reduced-motion`; cleanup via `scope.revert()` in React `useEffect`; animate only `transform`, `opacity`, or SVG `draw` (`DESIGN.md` §5.3).
- Clearly label all mock/placeholder personal info and sample case studies (`DESIGN.md` §3.4 & §9).
- Vietnamese diacritics must render cleanly (`DESIGN.md` §3.3); TypeScript strict flags (`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`) must pass.

## Review Focus
- Empty or whitespace-only inputs in the static brief builder must show clear validation errors and never generate broken `mailto:` links.
- Long Vietnamese text or over-limit subject/body in `mailto:` URL generation must be properly URI-encoded and safely bounded.
- Case study filter returning an empty category or unknown filter must degrade gracefully instead of crashing.
- `prefers-reduced-motion: reduce` must bypass animated hiding and leave every section immediately readable.
- Case study modal must trap/handle Escape key and backdrop click cleanly without leaving body scroll locked on unmount.

---

### Task 1: Pure Contact Brief & Case Study Filter Utilities (TDD)

**Files:**
- Create: `src/utils/contactBrief.ts`
- Create: `src/utils/portfolioFilters.ts`
- Test: `tests/utils.test.ts`

**Interfaces:**
- Produces in `src/utils/contactBrief.ts`:
  - `export type BriefFormInput = { name: string; company: string; service: string; goal: string; budget: string; }`
  - `export type BriefValidationErrors = Partial<Record<'name' | 'goal', string>>`
  - `export function validateBriefInput(input: BriefFormInput): BriefValidationErrors`
  - `export function formatBriefSummary(input: BriefFormInput): string`
  - `export function buildMailtoHref(recipientEmail: string, input: BriefFormInput): string`
- Produces in `src/utils/portfolioFilters.ts`:
  - `export type CaseStudyCategory = 'all' | 'corporate' | 'conversion' | 'design-system'`
  - `export type FilterableCaseStudy = { id: string; category: Exclude<CaseStudyCategory, 'all'> }`
  - `export function filterCaseStudies<T extends FilterableCaseStudy>(items: readonly T[], category: CaseStudyCategory): T[]`

- [ ] **Step 1: Write failing unit tests in `tests/utils.test.ts`**
  Cover `validateBriefInput` (rejects empty/whitespace `name` and `goal`, accepts valid input), `formatBriefSummary` (formats Vietnamese brief summary cleanly with optional company/budget fallback), `buildMailtoHref` (encodes Vietnamese diacritics and newlines safely, guards invalid/empty email), and `filterCaseStudies` (returns all for `'all'`, filters exact category, returns empty array cleanly when none match).

- [ ] **Step 2: Run test to verify it fails**
  Run: `node --test tests/utils.test.ts`
  Expected: FAIL with module not found for `../src/utils/contactBrief.ts`.

- [ ] **Step 3: Implement `src/utils/contactBrief.ts` and `src/utils/portfolioFilters.ts`**
  Keep functions pure, strictly typed with `import type` where needed, compatible with both Vite and Node 24 TypeScript execution.

- [ ] **Step 4: Run tests to verify they pass**
  Run: `node --test tests/utils.test.ts`
  Expected: PASS (all tests green, 0 failures).

---

### Task 2: Mock Data Schema & Centralized Portfolio Content

**Files:**
- Create: `src/data/portfolio.ts`
- Modify: `tests/utils.test.ts` (add data integrity tests)

**Interfaces:**
- Consumes: `CaseStudyCategory` from `../utils/portfolioFilters.ts`
- Produces in `src/data/portfolio.ts`:
  - `export type ConsultantProfile`, `export type ServiceItem`, `export type CaseStudyItem`, `export type ProcessStep`, `export type FaqItem`, `export type PillarItem`
  - `export const PORTFOLIO_DATA: { profile: ConsultantProfile; pillars: PillarItem[]; services: ServiceItem[]; caseStudies: CaseStudyItem[]; process: ProcessStep[]; principles: string[]; faqs: FaqItem[]; }`

- [ ] **Step 1: Add data schema integrity tests to `tests/utils.test.ts`**
  Verify `PORTFOLIO_DATA` has non-empty required profile fields, `isPlaceholder` flag = `true`, valid email containing `@`, at least 3 services, at least 3 case studies matching valid categories, 4 process steps, and unique IDs across collections.

- [ ] **Step 2: Run test to verify it fails**
  Run: `node --test tests/utils.test.ts`
  Expected: FAIL with module not found for `../src/data/portfolio.ts`.

- [ ] **Step 3: Implement `src/data/portfolio.ts`**
  Populate realistic Vietnamese consulting mock data (profile for Duy Thái — `[Thông tin mẫu]`, 4 consulting services, 3 detailed sample case studies clearly marked `[Case study minh họa]`, 4 consulting process steps, working principles, 5 practical FAQs).

- [ ] **Step 4: Run tests to verify they pass**
  Run: `node --test tests/utils.test.ts`
  Expected: PASS (all tests green).

---

### Task 3: Design Tokens, Typography & Responsive Layout Styles

**Files:**
- Modify: `index.html`
- Modify: `src/index.css`
- Create: `src/styles/portfolio.css`

**Interfaces:**
- Defines CSS custom properties (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--text-muted`, `--border-subtle`, `--accent-primary`, `--accent-soft`, `--status-available`, `--font-sans`, `--font-mono`, `--container-max`), editorial grid classes, section spacing, interactive hover states, modal styles, and `@media (prefers-reduced-motion: reduce)` fallbacks.

- [ ] **Step 1: Update `index.html`**
  Set `<html lang="vi">`, descriptive Vietnamese title & meta description, and load `Be Vietnam Pro` + `JetBrains Mono` fonts cleanly.

- [ ] **Step 2: Replace template styles in `src/index.css` and create `src/styles/portfolio.css`**
  Define design tokens and responsive layout rules for mobile (<640px), tablet (640px-1024px), and desktop (>1024px) with zero horizontal overflow.

---

### Task 4: Scoped Anime.js v5 Motion Module & Portfolio Components

**Files:**
- Create: `src/motion/portfolioMotion.ts`
- Create: `src/components/Navbar.tsx`
- Create: `src/components/HeroSection.tsx`
- Create: `src/components/ServicesSection.tsx`
- Create: `src/components/CaseStudiesSection.tsx`
- Create: `src/components/CaseStudyModal.tsx`
- Create: `src/components/ProcessSection.tsx`
- Create: `src/components/AboutFaqSection.tsx`
- Create: `src/components/ContactSection.tsx`
- Create: `src/components/Footer.tsx`
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`

**Interfaces:**
- Consumes: `PORTFOLIO_DATA` from `../data/portfolio.ts`, `filterCaseStudies` from `../utils/portfolioFilters.ts`, `validateBriefInput`, `formatBriefSummary`, `buildMailtoHref` from `../utils/contactBrief.ts`.
- Produces in `src/motion/portfolioMotion.ts`:
  - `export function initPortfolioMotion(rootElement: HTMLElement): () => void` (creates an `animejs` v5 `Scope` with `mediaQueries: { reducedMotion: '(prefers-reduced-motion: reduce)' }`, orchestrates Hero `createTimeline`, SVG blueprint `svg.createDrawable`, and `onScroll` staggered reveals; returns cleanup function calling `scope.revert()`).
  - `export function animateModalEntrance(modalElement: HTMLElement): () => void`

- [ ] **Step 1: Implement `src/motion/portfolioMotion.ts`**
  Use `animejs` v5 APIs (`createScope`, `createTimeline`, `animate`, `onScroll`, `stagger`, `svg.createDrawable`) with reduced-motion guard so content is never trapped invisible.

- [ ] **Step 2: Implement section components (`Navbar`, `HeroSection`, `ServicesSection`, `CaseStudiesSection`, `CaseStudyModal`, `ProcessSection`, `AboutFaqSection`, `ContactSection`, `Footer`)**
  Include custom inline SVG blueprint visual & stylized avatar placeholder badge, interactive category filter tabs, accessible CaseStudyModal (`Escape` + backdrop close + `aria-modal`), FAQ accordion (`aria-expanded`), and ContactSection with one-click copy (`navigator.clipboard`) and static Brief Builder (`mailto:` + copy summary).

- [ ] **Step 3: Wire everything in `src/App.tsx` and clean up `src/main.tsx`**
  Remove unused Vite template styles/imports (`App.css` if unused), mount `initPortfolioMotion` on main container ref with cleanup.

---

### Task 5: Full Verification (Tests, Typecheck, Lint, Build & Browser Check)

**Files:**
- Verify all files in `src/` and `tests/`

- [ ] **Step 1: Run unit test suite**
  Run: `node --test tests/utils.test.ts`
  Expected: 100% PASS.

- [ ] **Step 2: Run ESLint**
  Run: `npm run lint`
  Expected: Exit code 0, zero errors/warnings.

- [ ] **Step 3: Run TypeScript check and production build**
  Run: `npm run build`
  Expected: `tsc -b && vite build` exits 0 with bundle output in `dist/`.

- [ ] **Step 4: Verify rendered site in browser**
  Start Vite dev server, inspect rendered layout on desktop & mobile viewport, verify animations, filters, modal open/close, FAQ toggle, and brief builder validation/copy flow, with zero console errors.
