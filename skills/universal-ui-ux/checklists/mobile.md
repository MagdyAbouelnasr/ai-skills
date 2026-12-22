# Mobile Verification Checklist

- [ ] `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">` present (no `user-scalable=no` or `maximum-scale=1`).
- [ ] Root shell uses `min-height: 100dvh` (with `100vh` fallback) and `env(safe-area-inset-*)` on sticky header, drawers, bottom bars, and footer.
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) across `320, 360, 375, 390, 414, 430` px portrait and `667×375`, `844×390` landscape.
- [ ] Sticky header is single-row (`<= 72px` tall) with zero wrapped or clipped navigation labels.
- [ ] Mobile menu drawer / bottom navigation opens cleanly, locks background scroll, closes on `Escape` and backdrop tap, and restores focus to trigger.
- [ ] All interactive targets measure `>= 44×44px` (zero WCAG 2.2 SC 2.5.8 `< 24×24px` violations) with `>= 8px` separation around destructive actions.
- [ ] Body copy and form inputs are `>= 16px` (prevents iOS Safari auto-zoom on focus).
- [ ] Inputs declare accurate `type`, `inputmode`, `autocomplete`, and `enterkeyhint`; single fields used for phone and full name; paste is never blocked.
- [ ] Hero/card media aspect ratios are capped on portrait tablet (`768px`) and mobile landscape (`375–390px` height).
- [ ] Hover-only interactions have touch equivalents (`@media (hover: hover)` gating; no hover-only menus or row actions).
- [ ] `scroll-margin-top` clears the sticky header on anchor jumps (`#section`).
