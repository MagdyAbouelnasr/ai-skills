# Interaction Design & Motion Engineering

> **Core Principle:** Motion must communicate **state**, **hierarchy**, **spatial continuity**, or **tactile feedback**. Never add decorative animation that delays task completion or degrades Core Web Vitals (`INP`/`CLS`). Prefer native CSS and browser APIs; add JS animation libraries only when spring physics, layout FLIP, or gesture velocity provide measurable UX value.

---

## 1. Timing, Easing & Spring Benchmarks

Evidence synthesized from Apple HIG, Material 3 motion specs, Emil Kowalski (`animations.dev`), Rauno Freiberg, and Josh Comeau:

| Category | Duration | Curve / Spring | Use Cases |
| :--- | :--- | :--- | :--- |
| **Micro feedback** | `100–150ms` | `ease-out` (`cubic-bezier(0.25, 1, 0.5, 1)`) | Press scale (`0.97–0.985`), hover colour, toggle knob, icon swap |
| **Standard UI state** | `150–250ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Popovers, dropdowns, tooltips, tab indicator slide, accordion expand |
| **Surface / Sheet / Modal** | `220–320ms` | `cubic-bezier(0.32, 0.72, 0, 1)` (iOS-like ease-out) | Drawers, bottom sheets, dialogs, route transitions |
| **Exit / Dismiss** | `~20–30% faster` than enter | `ease-out` or subtle `ease-in` | Closing modals, dismissing toasts (`140–200ms` feels crisp) |
| **Spring (Snappy UI)** | Physics-driven (~`200–300ms` settle) | `stiffness: 420, damping: 32, mass: 1` | Interruptible drawers, shared element transitions, swipe-to-dismiss |
| **Spring (Gentle)** | Physics-driven (~`320–420ms` settle) | `stiffness: 260, damping: 28, mass: 1` | Layout reflows, card expansions |

**Rules of Thumb:**
- **Never use `ease-in` for entering UI** (feels sluggish at start); use **strong `ease-out`** so motion responds instantly to user intent.
- **Animate only compositor-friendly properties** (`transform`, `opacity`, `clip-path`, `filter` sparingly). Never animate `width`, `height`, `top`, `left`, or `margin` in hot loops (causes layout thrashing and poor `INP`).
- **Gate hover motion:** Wrap hover transforms in `@media (hover: hover) and (pointer: fine)` so touch devices don't get stuck hover states.
- **Reusable Motion Tokens:** See `templates/design-tokens.json` (`motion.duration.*`, `motion.easing.*`, `motion.spring.*`).

---

## 2. The 24 Core Microinteraction & Motion Patterns

1. **Pulse to confirm an action:** Brief single-cycle scale/ring confirmation (`150–220ms`) on save/like/copy; never infinite looping pulse on static UI.
2. **Expanding the same element instead of replacing it:** Morph a button/card into its expanded form or inline editor in place to preserve spatial context and prevent change blindness.
3. **Shared element transitions:** Visually connect an item between list and detail views (via CSS View Transitions `view-transition-name` or FLIP) so users keep spatial orientation.
4. **Crossfading icons with blur:** Swap icon states (e.g., Copy → Checkmark, Menu → Close) over `140–180ms` using `opacity`, subtle `scale(0.85 → 1)`, and `blur(2px → 0)` (respect reduced motion: instant swap).
5. **Rubber-band movement past boundaries:** Apply logarithmic resistance (`offset = raw / (1 + Math.abs(raw) * k)`) when dragging a sheet/carousel past its detent so boundaries feel physical, never broken.
6. **Mask-based reveals:** Use `clip-path: inset(...)` or `overflow: hidden` inner translate for crisp, layout-free reveals of menus, text lines, or panels.
7. **Staging visual focus:** Dim backdrop subtly (`rgba(20,21,24,0.3)`) and elevate active dialog/popover cleanly without heavy multi-layer blur that stalls mobile GPUs.
8. **Interruptible animations:** Mid-flight state reversals (clicking close while opening, rapidly hovering tabs) must smoothly retarget from the current rendered value — never jump or lock input! CSS transitions and springs are naturally interruptible; keyframe animations are not unless carefully managed.
9. **Spring-based animations:** Inherit gesture release velocity (`vx`, `vy`) into spring physics for drawers, swipe cards, and draggable handles so motion matches the user's finger speed.
10. **Gesture-driven transitions:** Map continuous pointer drag progress (`0..1`) directly to transform/opacity (1:1 tracking under the finger) before committing or snapping back on release.
11. **Predictive back navigation:** On mobile web/apps, support edge-swipe back previews where platform allows and avoid hijacking browser horizontal edge gestures (`touch-action: pan-y` on carousels).
12. **Swipe-to-dismiss sheets:** Allow downward drag on bottom sheets with clear velocity/distance threshold (e.g., `> 35%` height or `vy > 500px/s`), plus an accessible visible Close button and `Escape` key!
13. **Drag-to-dismiss interactions:** Toasts and lightboxes dismiss along their entry axis with spring snap-back if threshold isn't crossed; pause auto-dismiss timers on hover/focus/drag.
14. **View Transitions API:** Use `document.startViewTransition()` (feature-detected!) for smooth DOM/route state changes with zero animation library overhead; always provide clean instant fallback for unsupported browsers and reduced motion.
15. **Layout animations (FLIP):** First-Last-Invert-Play transforms for list reordering, filter transitions, and active tab pill sliding (`transform` only, never layout reflow).
16. **Staggered entrances:** Keep stagger tight (`20–40ms` per item, total cap `<= 250ms`, max 5–6 items staggered) — long waterfall staggers feel painfully slow on repeat visits.
17. **Context-preserving transitions:** Keep persistent headers, active filters, or parent anchors stationary while inner content crossfades (`150ms`) so users never feel lost.
18. **Morphing buttons and containers:** Transition button state (`Idle → Submitting → Done`) while locking `min-width` to prevent layout shift (`CLS = 0`).
19. **Press feedback:** Immediate tactile compression (`active:scale-[0.98]`, `duration-100`) on buttons/cards provides instant Doherty-threshold confirmation on both touch and desktop.
20. **Animated state changes:** Crossfade/slide numeric badges, tabs, and toggle switches smoothly; use `font-variant-numeric: tabular-nums` so counters never jitter horizontally.
21. **Scroll-linked animations:** Use native CSS `animation-timeline: view()` / `scroll()` strictly as progressive enhancement for purposeful reading progress or subtle parallax — never hijack native scroll speed or block scrolling.
22. **Direction-aware transitions:** Slide wizard steps or carousels left when advancing (`next`) and right when returning (`back`); match direction polarity in RTL (`dir="rtl"` reverses horizontal direction!).
23. **Menu pointer-intent detection:** Protect diagonal pointer paths into open submenus via safe-triangle polygon (`Floating UI` `safePolygon`) instead of fragile fixed hover delays.
24. **Reduced-motion alternatives:** Never break state visibility when `@media (prefers-reduced-motion: reduce)` is active! Replace spatial translations/zooms/staggers with instant state changes or ultra-subtle `opacity` fades (`<= 100ms`), and set `scroll-behavior: auto`.

---

## 3. Reduced Motion Contract (Mandatory)

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```
When JS springs or View Transitions are used, check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and bypass spatial travel while preserving functional state changes.
