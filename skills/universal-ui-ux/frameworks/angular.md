# Angular Implementation Guide (v19–v22 · Primary Stack)

> Prioritized for modern Standalone, Signals, Zoneless Angular enterprise & consumer platforms.

## 1. Architecture, Reactivity & Performance (`INP <= 200ms`, `LCP <= 2.5s`)
- **Modern Baseline:** Standalone components (`standalone: true` default in v19+), `inject()`, signal-based `input()` / `output()` / `model()` / `computed()`, built-in control flow (`@if`, `@for` with mandatory `track`, `@switch`), `ChangeDetectionStrategy.OnPush`, and Zoneless (`provideZonelessChangeDetection()`) where compatible.
- **Lazy & Deferred Loading:** Use route-level `loadComponent` / `loadChildren` and template `@defer (on viewport)` / `@defer (on interaction)` with geometry-matched `@placeholder` and `@loading (after 150ms; minimum 300ms)` blocks to avoid layout shift (`CLS = 0`) and skeleton flashes.
- **Images:** Use `NgOptimizedImage` (`ngSrc`, explicit `width`/`height`, `priority` ONLY on the LCP hero image — never on below-the-fold images!).
- **Async Cancellation & Race Conditions:** Use `switchMap` for live search/filter streams, `exhaustMap` for submit mutations (prevents duplicate submissions!), and `takeUntilDestroyed()` (`@angular/core/rxjs-interop`) for cleanup. Never leave raw `subscribe()` leaks.

## 2. Accessibility, Overlays & RTL (`@angular/cdk`)
- **Headless Primitives:** Prefer `@angular/cdk/a11y` (`CdkTrapFocus`, `LiveAnnouncer`, `FocusMonitor`), `@angular/cdk/dialog`, `@angular/cdk/overlay`, and `@angular/cdk/menu` over hand-rolling focus traps or brittle z-index popovers.
- **Live Announcements:** Inject `LiveAnnouncer` for async form submissions, filter result counts, and Undo toasts.
- **Bilingual RTL/LTR:** Use `@angular/cdk/bidi` (`Directionality`, `dir` binding on `document.documentElement`), CSS logical properties (`margin-inline-start`, `padding-inline-end`), and `@ngx-translate` or Angular i18n with live switching and `<bdi>` around phone numbers/codes.
- **View Transitions:** Enable `withViewTransitions()` inside `provideRouter(routes, withViewTransitions())` and guard animations against `prefers-reduced-motion`.

## 3. Motion, Forms & Testing
- **Motion:** Prefer native CSS transitions/animations + `@angular/core` `animate.enter` / `animate.leave` (v20.2+) over legacy heavy `@angular/animations` when simple state transitions suffice.
- **Forms:** Use strictly typed Reactive Forms (`FormGroup<T>`, `NonNullableFormBuilder`), inline blur validation + `aria-describedby` error IDs, and custom `ControlValueAccessor` with preserved keyboard focus.
- **Verification:** Vitest for fast unit/component tests + Playwright with `@axe-core/playwright` across `dir="ltr"` and `dir="rtl"` and the 11-viewport matrix.
