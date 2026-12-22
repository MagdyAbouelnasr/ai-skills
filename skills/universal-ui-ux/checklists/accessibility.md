# Accessibility Checklist (WCAG 2.2 AA Mandatory Floor)

- [ ] Semantic landmarks present (`<header>`, `<nav>`, `<main id="main-content">`, `<footer>`) + "Skip to main content" link visible on focus.
- [ ] Single `<h1>` per route; logical heading progression (`h1` → `h2` → `h3`) without skipped levels.
- [ ] Text contrast `>= 4.5:1` (normal text), `>= 3:1` (large text, UI borders, icons, focus rings).
- [ ] Every informative `<img>` has meaningful `alt`; decorative icons carry `aria-hidden="true"` or `alt=""`.
- [ ] Every icon-only button/link has an accurate `aria-label` or visually hidden text.
- [ ] Every interactive element uses native `<button>` or `<a href>` (not `<div onClick>`) and meets `>= 24×24px` strict floor (`>= 44×44px` target).
- [ ] Visible `:focus-visible` indicator (`>= 2px`, `>= 3:1` contrast); sticky bars never completely obscure focused elements (`SC 2.4.11`).
- [ ] Dialogs/drawers use `role="dialog" aria-modal="true"` (or native `<dialog>`), trap focus, close on `Escape`, and return focus to trigger.
- [ ] Form inputs have persistent `<label for>`, `aria-invalid`, and `aria-describedby` error messages; password paste is allowed (`SC 3.3.8`).
- [ ] Every drag/swipe interaction has a single-pointer button/keyboard alternative (`SC 2.5.7`).
- [ ] `prefers-reduced-motion: reduce` respected without breaking functionality.
- [ ] Automated `axe-core` scan reports `0` critical/serious violations AND manual keyboard walkthrough passes.
