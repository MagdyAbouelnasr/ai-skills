# Performance & Async UX Checklist

- [ ] **LCP `<= 2.5s`:** Hero LCP image uses eager loading + `fetchpriority="high"`, modern compressed format (`AVIF`/`WebP`/optimized JPEG), and no client-fetch waterfall.
- [ ] **INP `<= 200ms`:** Zero long blocking JS tasks on click/tap; heavy lists/filters deferred or virtualized; `touch-action: manipulation` applied.
- [ ] **CLS `<= 0.1`:** Explicit `width`/`height` or `aspect-ratio` on all images/media; geometry-matched skeletons; self-hosted subsetted WOFF2 fonts with `font-display: swap`.
- [ ] Below-the-fold media and heavy secondary routes/modals are lazy-loaded (`loading="lazy"`, dynamic `import()`, Angular `@defer`).
- [ ] All 5 async states implemented: Loading (delayed `150–250ms` to avoid flash), Empty, Error (with retry), Success, and Partial Data isolation.
- [ ] Live searches/filters cancel stale requests (`AbortController` / RxJS `switchMap`) and deduplicate concurrent identical fetches.
- [ ] Mutations guard against duplicate submits (`aria-busy` / `exhaustMap`), attach `Idempotency-Key` on payments/orders, and preserve form input on failure.
- [ ] Optimistic updates used ONLY for safely reversible actions with deterministic rollback — never for payments or irreversible deletes.
- [ ] Lab metrics (Lighthouse/DevTools) clearly distinguished from real-user field RUM data (CrUX / OpenTelemetry / `web-vitals`).
