# Workflow — UI/UX Pull Request & Design Review

Use when reviewing a UI diff, branch, or generated component before merge.

1. **Scope & Brand Check:** Does the diff follow `.agents/design-context.md` and reuse existing components/tokens? Flag unrequested dependencies or generic AI-slop styling.
2. **Accessibility Gate (Blocker):**
   - Semantic HTML elements (`button` vs `a` vs `div`)?
   - Visible `:focus-visible` and keyboard operability (`Tab`, `Enter`, `Space`, `Escape`)?
   - Touch targets `>= 44×44px` (strict floor `>= 24×24px`)?
   - Contrast `>= 4.5:1` text / `>= 3:1` UI components?
   - Form `<label>`s, `aria-describedby` errors, `alt` text, `prefers-reduced-motion`?
3. **Responsive Gate (Blocker):**
   - Zero horizontal overflow at `320px`, `375px`, `768px`, `1280px`, `1920px`?
   - Safe areas, `min-w-0` on flex/grid items, no wrapped header nav items, no giant tablet/landscape hero images?
4. **Async & Performance Gate:**
   - Are loading, empty, error, and partial states handled?
   - Are requests cancelled (`AbortController`/`switchMap`) and double-submits blocked?
   - Explicit image dimensions (`CLS <= 0.1`), `transform`/`opacity` animations only?
5. **RTL Check (if bilingual):** Logical CSS properties (`ms-*`, `pe-*`, `start-*`), zero Arabic `letter-spacing`, mirrored directional icons, `<bdi>` on numbers/emails?
6. **Report concisely:** Group findings into `Blocking (P0/P1)`, `Improvements (P2)`, and `Verified Passing Checks`.
