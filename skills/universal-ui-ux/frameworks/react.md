# React Implementation Guide (React 19 + TypeScript)

## 1. Primitives & Accessibility
- **Headless A11y First:** Prefer **Radix UI Primitives**, **Base UI (`@base-ui-components/react`)**, or **React Aria Components** for dialogs, drawers, dropdowns, comboboxes, popovers, tabs, and tooltips rather than hand-coding focus traps, roving tabindex, or safe-triangle menus.
- **Focus Management:** Use `useRef` to move focus into custom drawers on open and return focus to the trigger button on `Escape` or close. Lock body scroll cleanly in `useEffect` with deterministic cleanup.
- **Forms:** Pair accessible native `<label htmlFor={useId()}>`, `aria-invalid`, and `aria-describedby` with `useActionState` / React Hook Form / Zod; disable/guard submissions with `aria-busy` rather than abruptly removing focusable buttons.

## 2. Performance & Async UX
- **Responsive INP:** Wrap expensive non-urgent UI updates (large table filtering, tab switching) in `useTransition` or `useDeferredValue` so typing stays `< 50ms`.
- **Async Caching & Cancellation:** Use TanStack Query (or AbortController inside `useEffect`) for stale-while-revalidate, request deduplication, retry backoff, and safe optimistic updates with `onError` rollback.
- **Code Splitting:** Lazy-load heavy secondary routes/modals via `React.lazy` + `<Suspense>` with geometry-matched skeletons.

## 3. Styling & Motion
- Use CSS custom properties (semantic tokens) + Tailwind CSS v4 (or CSS Modules) so brand identity is isolated from generic component defaults.
- Prefer CSS transitions (`150–250ms`, `ease-out`) and native View Transitions; introduce `motion` (`framer-motion` / `motion/react`) strictly when gesture-driven drag, spring physics, or shared-layout FLIP is justified, always wrapped in `<MotionConfig reducedMotion="user">`.
