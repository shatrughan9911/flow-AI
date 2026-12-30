# Design System: FLOW AI

> Saved via `ui-ux-pro-max` (`"B2B AI automation service"`, stack `nextjs`), with FLOW AI's existing colors, fonts, and logo overriding the skill's default palette/font suggestions.

## Brand Overrides (Active Source of Truth)
- **Colors**: `#FFFFFF` (primary light), `#F5F8F6` (secondary light), `#101713` (primary dark), `#18231D` (secondary dark), `#159B68` (primary emerald), `#B9E8D1` (mint highlight), `#17221C` (main graphite text), `#65736B` (muted text), `#E7ECE9` (1px hairline borders).
- **Typography**: Self-hosted `Sora Variable` (headings) and `Inter Variable` (body).
- **Logo**: Original FLOW AI split-gear + 4-node circuit mark (`public/images/FLOW LOGO.png`, adapted cleanly in `FlowLogo.tsx`).

## `ui-ux-pro-max` Pattern & UX Guidance Applied
- **Pattern**: *Product Demo + Features* — interactive demo (`WorkflowPlayground`) with visible controls, off-screen animation pausing (`IntersectionObserver`), and non-autoplay fallback under `prefers-reduced-motion`.
- **Style**: *AI-Native UI* (minimal chrome, clean streaming/circuit feedback, accessible light & dark modes).
- **Animation & Reduced Motion (`ux` + `gsap`)**:
  - Respect `@media (prefers-reduced-motion: reduce)` / `useReducedMotion()` / `gsap.matchMedia()`.
  - Animate `transform` and `opacity` only; keep stagger counts bounded and pauses active off-screen.
  - Provide keyboard equivalents for every pointer/gesture control (including swipeable tabs and Hold to Confirm).
- **Next.js Performance (`--stack nextjs`)**:
  - Lazy-load heavy 3D (`HeroCanvas3D`) and interactive `@xyflow/react` playground (`WorkflowPlaygroundCanvas`) via `next/dynamic(..., { ssr: false })`.
  - Use self-hosted fonts (`@fontsource-variable/sora`, `@fontsource-variable/inter`) for zero CLS.
- **Responsive Targets**: `375px`, `390px`, `768px`, and `1440px` with zero horizontal overflow.
