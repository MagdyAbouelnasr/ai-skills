# Responsive & Adaptive Layout Architecture

> **Core Rule:** Never simply shrink a desktop layout onto a phone or stretch a phone layout across an ultrawide monitor. Adapt information density, navigation chrome, media aspect ratios, and interaction patterns to each viewport class.

---

## 1. Standard 11-Width Verification Matrix (+ Landscape)

Always design and verify across these exact CSS pixel widths (stored in `tests/visual-regression/viewport-matrix.json`):
- **Compact Phones:** `320` (iPhone SE / small Android), `360` (standard Android), `375` (iPhone mini/SE3)
- **Modern Phones:** `390` (iPhone 14/15/16), `414`, `430` (Pro Max / large Android)
- **Mobile Landscape:** `667×375`, `844×390` (critical — sticky headers & square hero images routinely break here!)
- **Tablets & Foldables:** `768` (iPad portrait), `1024` (iPad landscape / small laptop)
- **Desktops & Ultrawide:** `1280`, `1440`, `1920` (constrain reading measure to `60–75ch` and container max-width so lines never span 1800px!)

## 2. Core Responsive Primitives

- **Intrinsic Sizing & CSS Grid:** Prefer `grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))` over brittle fixed column counts. Always put `min-w-0` on flex/grid children so long text, emails, URLs, or code blocks truncate/wrap instead of causing horizontal overflow!
- **Container Queries (`@container`):** Style reusable components (cards, widgets, sidebars, embedded tables) based on their **container's** width rather than viewport width (`container-type: inline-size`).
- **Fluid Typography (`clamp()`):** Scale display headings smoothly across viewports (e.g., `font-size: clamp(2rem, 6vw, 3.5rem)`) while keeping body copy `>= 16px` (`1rem`) on mobile (prevents iOS Safari auto-zoom on `<input>` focus too!). Always include a relative unit (`rem`) inside `clamp()` so browser zoom (200%) still scales text per WCAG 1.4.4.
- **Dynamic Viewport Units:** Use `min-height: 100dvh` (with `100vh` fallback before it) for full-height shells, and `svh` for fixed hero heights where address-bar resizing would cause jarring reflow.
- **Safe Area Insets:** Include `viewport-fit=cover` in `<meta name="viewport">` and pad sticky headers, bottom bars, drawers, and footers with `env(safe-area-inset-top/right/bottom/left, 0px)`.
- **Overflow Hygiene:** Use `overflow-x: clip` (not `overflow-x: hidden`, which breaks `position: sticky`!) as a guardrail, while fixing the actual root cause of any element exceeding `100%` width.

## 3. Adaptive Breakpoint Decisions

- **Navigation:** Collapse desktop inline links into an accessible mobile/tablet drawer below the width where links would wrap or crowd the brand mark (`768px` or `1024px` depending on link count). **Never let header nav links wrap into 2–3 lines or build a 100px+ multi-row sticky mobile header.**
- **Media Aspect Ratios:** Large `aspect-square` desktop visuals become massive vertical walls on `768px` portrait tablets and `667×375` landscape phones. Cap media container width (`max-w-md`) or switch to `aspect-[4/3]` / `aspect-[16/10]` on compact & landscape viewports.
- **Tablet (`768px`–`1024px`):** Treat tablet as its own deliberate layout — often 2-column card grids, spacious readable measure, and collapsible navigation drawer — not stretched 1-column mobile or cramped 12-column desktop.
- **Foldables:** Test narrow cover displays (`280–344px`) and unfolded tablet spans (`~700–840px`); use CSS `viewport-segments` / dual-column avoidance around center hinges where supported.

## 4. Responsive Tables & Data-Heavy Interfaces

Choose the right pattern based on user comparison needs:
1. **Horizontal scroll wrapper** (`overflow-x: auto` + sticky first identifier column + subtle scroll-edge shadow) — best when users must compare values across columns (financial ledgers, pricing matrices, telemetry).
2. **Stacked key-value cards on mobile (`< 640px`)** — best for order histories, user lists, and admin queues where users scan one record at a time.
3. **Priority columns + expandable row details** — keep 2–3 core columns visible on mobile/tablet and disclose secondary metadata cleanly on tap.
4. **Never shrink table font size below `12–13px` or crush columns into 1-letter vertical stacks.**
