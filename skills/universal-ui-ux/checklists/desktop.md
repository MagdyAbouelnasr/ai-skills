# Desktop & Tablet Verification Checklist

- [ ] Layouts adapt deliberately across `768, 1024, 1280, 1440, 1920` px (no giant stretched single-column mobile blocks or cramped wrapped navbars at `768px`–`1024px`).
- [ ] Reading columns constrained to `45–75ch` (`max-w-2xl` / `max-w-6xl` containers) so ultrawide `1920px` displays never stretch text edge-to-edge.
- [ ] Desktop inline navigation items stay on a single line (`whitespace-nowrap`) with active indicator (`aria-current`).
- [ ] Full keyboard operability (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Arrow` keys, `Escape`) with visible high-contrast `:focus-visible` outlines.
- [ ] Submenus/flyouts use pointer-intent tolerance (safe triangle) or click triggers and never vanish on diagonal mouse travel.
- [ ] Tooltips appear on both hover and keyboard focus, stay hoverable, and dismiss on `Escape`.
- [ ] Data tables use `tabular-nums`, right-aligned numbers (LTR), sticky headers where scrollable, and clean overflow behavior.
- [ ] Text zoom to `200%` causes zero text overlap, clipped buttons, or horizontal page scroll.
