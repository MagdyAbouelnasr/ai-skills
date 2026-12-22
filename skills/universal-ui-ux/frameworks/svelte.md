# Svelte Implementation Guide (Svelte 5 / SvelteKit)

## 1. Primitives & Runes Reactivity
- Prefer **Bits UI** or **Melt UI** for WAI-ARIA compliant dialogs, popovers, tabs, and menus with automatic focus management and keyboard support.
- Leverage Svelte 5 runes (`$state`, `$derived`, `$effect`) cleanly without heavy runtime overhead; keep derived state pure to preserve crisp `INP <= 200ms`.

## 2. Motion, Transitions & Progressive Enhancement
- Built-in `svelte/transition` (`fade`, `fly`, `slide`) and `svelte/animate` (`flip`) are lightweight, but **ALWAYS gate positional transitions (`fly`/`slide`) behind a `prefers-reduced-motion` check** (drop `y`/`x` offset to `0` or `duration: 0` when reduced motion is enabled!).
- In SvelteKit, use progressive `<form use:enhance>` so core submissions work reliably, show instant pending states, preserve user input on validation failure, and avoid full-page reloads.
- Integrate `onNavigate` with `document.startViewTransition` (feature-detected + reduced-motion guarded) for silky route transitions.
