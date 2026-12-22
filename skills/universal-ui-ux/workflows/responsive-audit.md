# Workflow — Responsive & Mobile-First Audit

1. **Verify viewport & safe-area foundation:** Confirm `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">` (no `user-scalable=no`), `100dvh` root shell, `env(safe-area-inset-*)`, and `overflow-x: clip`.
2. **Capture BEFORE baseline across all 11 widths + landscape:** `320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920` + `667×375` & `844×390` (`tests/visual-regression/viewport-matrix.json`).
3. **Measure objective metrics per viewport:**
   - Horizontal overflow (`scrollWidth - innerWidth <= 0`)
   - Header height & wrapping (single row, `<= 72px`, zero wrapped nav links)
   - Touch target bounding boxes (`0` elements `< 24×24px`; target `0` `< 44×44px`)
   - Media height proportionality on `768px` tablet and mobile landscape
   - Anchor-jump `scroll-margin-top` clearance beneath sticky headers
4. **Visually inspect key screenshots** (`320`, `375`, `768`, landscape, `1280`) — automated DOM checks miss clipped words, awkward badge dot wraps, and giant square images!
5. **Fix adaptively (never just shrink desktop):** Replace multi-row mobile headers with accessible Escape-dismissible drawers/bottom tabs, apply fluid `clamp()` typography, cap tablet/landscape media aspect ratios, add `min-w-0` + `break-words` to flex/grid children.
6. **Add permanent Playwright regression test** + capture AFTER screenshots and compare before/after side by side.
