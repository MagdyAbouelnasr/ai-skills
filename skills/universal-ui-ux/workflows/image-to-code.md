# Workflow — Image / Screenshot / Mockup to Production Code

> Static mockups show **one viewport** and **one happy state**. Translating pixels literally produces brittle, inaccessible UI. Always engineer the missing responsive, semantic, and interactive dimensions.

1. **Inspect visual structure first:** Identify layout regions (header, nav, hero, grid, sidebar, footer), semantic colour roles, typographic hierarchy, spacing rhythm, and radii.
2. **Map to existing project tokens & components:** Check `.agents/design-context.md` first — never hardcode raw hex/px values when semantic tokens or existing components match.
3. **Engineer semantic HTML:** Use real `<header>`, `<nav>`, `<main>`, `<h1–h3>`, `<button>`, `<a href>`, `<figure>`, `<dl>`, `<form>/<label>` — never `<div>` soup or text baked inside images.
4. **Adapt across all viewports (`320px`–`1920px`):** Design how multi-column desktop mockups stack on `320px`–`430px`, adapt on `768px` tablet, handle mobile navigation via accessible drawer/bottom bar, and cap image heights in landscape.
5. **Add missing real-world states:** `:focus-visible`, `@media (hover: hover)`, `active` press feedback, `disabled`, `loading`, `empty`, `error`, `prefers-reduced-motion`, and `>= 44×44px` touch targets.
6. **Verify visually & programmatically:** Render in headless Chrome/Playwright, compare against the reference screenshot while confirming 0px overflow, WCAG AA contrast, and passing keyboard/a11y checks.
