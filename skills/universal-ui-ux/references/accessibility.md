# Accessibility Standards (WCAG 2.2 AA & WAI-ARIA APG)

> Accessibility sits at **Priority #1** in the Decision Hierarchy. It is a mandatory engineering contract, never an optional post-launch audit.

## 1. Mandatory WCAG 2.2 AA Floor
- **1.1.1 Non-text Content:** Meaningful `alt` on informative images; `alt=""` + `aria-hidden="true"` on purely decorative graphics/icons.
- **1.3.1 Info & Relationships:** Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), ordered headings (`<h1>` once per page, no skipped levels), `<label for>`, `<fieldset>/<legend>`, semantic `<table>` with `<th scope>`.
- **1.4.3 / 1.4.11 Contrast:** Normal text `>= 4.5:1`; large text (`>= 24px` or `>= 18.66px` bold) `>= 3:1`; UI components, borders of inputs, icons, and focus indicators `>= 3:1`.
- **1.4.4 / 1.4.10 Reflow & Zoom:** Readable and functional at `200%` zoom and `320px` CSS width with **zero horizontal scrolling** for vertical content; never block pinch-zoom (`user-scalable=no` forbidden).
- **2.1.1 Keyboard & 2.1.2 No Keyboard Trap:** Every interactive action reachable and operable via `Tab`, `Shift+Tab`, `Enter`, `Space`, `Arrow` keys, and `Escape`.
- **2.4.1 Bypass Blocks:** Visible-on-focus "Skip to main content" link as first focusable element.
- **2.4.7 / 2.4.11 / 2.4.13 Focus Visibility:** Never write `outline: none` without a clear `:focus-visible` replacement (`>= 2px` outline, `>= 3:1` contrast, `outline-offset: 2px`). Sticky headers/footers must not completely obscure focused elements (`scroll-margin-top`).
- **2.5.7 Dragging Movements (WCAG 2.2):** Every drag-and-drop or swipe interaction MUST provide a single-pointer button/menu alternative!
- **2.5.8 Target Size (Minimum, WCAG 2.2 AA):** `>= 24×24 CSS px` strict floor; **target `>= 44×44 CSS px`** (SC 2.5.5 / Apple HIG) for all touch controls.
- **3.3.1 / 3.3.3 / 3.3.7 Error Handling & Redundant Entry (WCAG 2.2):** Identify errors in text linked via `aria-describedby` + `aria-invalid="true"`; explain how to fix; do not force users to re-enter previously submitted data in the same process.
- **3.3.8 Accessible Authentication (WCAG 2.2):** Do not block password paste or require cognitive puzzles without an accessible passkey/magic-link/password-manager alternative.

## 2. WAI-ARIA Authoring Practices Rules
- **First Rule of ARIA:** Use native `<button>`, `<a href>`, `<input>`, `<select>`, `<dialog>`, `<details>` before reaching for `role="..."`.
- **Dialogs & Drawers:** Use `role="dialog" aria-modal="true"` (or native `<dialog>`), move focus inside on open, trap `Tab` inside while open, close on `Escape` and backdrop click, mark background inert (`inert` attribute or scroll lock), and **return focus to the triggering button on close**.
- **Menus & Disclosures:** Toggle button carries `aria-expanded="true|false"` and `aria-controls="<panel-id>"`.
- **Live Regions:** Status toasts use `role="status" aria-live="polite"`; urgent blocking errors use `role="alert" aria-live="assertive"`.
- **Screen Reader Smoke Checks:** Verify accessible names (every icon-only button has `aria-label`), landmark counts, and logical DOM reading order matching visual order.
- **Automated + Manual Balance:** Run `axe-core` in CI/Playwright (catches ~30–50% of WCAG issues automatically) and ALWAYS complement with keyboard-only walkthrough and screen-reader checks!
