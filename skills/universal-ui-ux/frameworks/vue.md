# Vue Implementation Guide (Vue 3 / Nuxt)

## 1. Accessible Primitives & Composition
- Prefer **Reka UI (formerly Radix Vue)** or **PrimeVue / Nuxt UI (unstyled/tokenized)** for dialogs, popovers, comboboxes, and menus with verified WAI-ARIA keyboard handling and focus trapping.
- Use `<script setup lang="ts">`, `useId()` (Vue 3.5+) for deterministic `<label :for>` / `aria-describedby` bindings, and `<Teleport to="body">` for overlays/drawers with `Escape` handling and focus restoration.

## 2. Motion, Reactivity & Performance
- Use `<Transition>` and `<TransitionGroup>` with CSS `transform`/`opacity` (`150–250ms ease-out`) and check `prefers-reduced-motion` before applying positional travel.
- Lazy-load heavy views and dialogs with `defineAsyncComponent` + matched loading/error components.
- Use `AbortController` or `@tanstack/vue-query` / Nuxt `useAsyncData` for deduplication, SWR caching, and race-free search queries.
- Apply CSS logical properties (`margin-inline`, `padding-inline`) and reactive `<html dir>` binding (`useHead` in Nuxt) for seamless RTL/LTR switching.
