# Native Web Platform Guide (HTML, Modern CSS, Vanilla JS / Web Components)

> Always check if the native browser platform solves the problem before adding a JavaScript library!

## 1. Native Interactive HTML Primitives
- **`<dialog>` + `.showModal()`:** Built-in top-layer rendering (zero z-index wars!), `::backdrop`, automatic `Escape` dismissal, inert background, and focus trapping. Always restore focus to the opener on `close`.
- **Popover API (`popover="auto"` + `popovertarget`):** Native light-dismiss popovers, menus, and toasts in the top layer with zero JS boilerplate.
- **`<details>` & `<summary>`:** Zero-JS accessible accordions and progressive disclosure (group with shared `name="..."` for exclusive accordions).
- **Form Inputs:** Native `inputmode`, `autocomplete`, `enterkeyhint`, `<datalist>`, and Constraint Validation API paired with accessible custom inline error summaries.

## 2. Modern CSS Capabilities
- **Container Queries:** `container-type: inline-size` + `@container (min-width: 30rem)` for truly portable components.
- **Logical Properties:** `inline-size`, `margin-inline`, `padding-block`, `inset-inline-start` for automatic LTR/RTL mirroring.
- **Typography:** `text-wrap: balance`, `text-wrap: pretty`, `font-variant-numeric: tabular-nums`, `clamp()`.
- **Viewports & Safe Areas:** `100dvh`, `100svh`, `env(safe-area-inset-*)`, `overflow-x: clip`.
- **Progressive Enhancements:** `document.startViewTransition()`, CSS Anchor Positioning (`anchor-name` / `position-anchor`), and `animation-timeline: scroll()/view()` — always feature-detect (`@supports`) and respect `prefers-reduced-motion`.
- **Web Components:** When building framework-agnostic components (e.g., Shopify Polaris's shift to Web Components), expose CSS custom properties + `::part()` for theming and ensure Shadow DOM ARIA delegation (`ElementInternals`) works cleanly with forms and screen readers.
