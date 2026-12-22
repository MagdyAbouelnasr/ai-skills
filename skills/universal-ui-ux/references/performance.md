# Perceived Performance, Asynchronous UX & Core Web Vitals

> **Key Principle:** Actual backend latency, frontend rendering speed, and **perceived speed** are distinct levers. Fast perceived UX never fakes success or lies about progress — it gives immediate truthful feedback (`<= 100ms`), prevents duplicate mutations, preserves user work, and recovers gracefully from failure.

---

## 1. Core Web Vitals Targets (Mandatory Engineering Budgets)

Measured at the **75th percentile of real user page loads (field data)** per Google `web.dev`:

| Metric | Good | Needs Improvement | Poor | Primary Levers |
| :--- | :---: | :---: | :---: | :--- |
| **LCP** (Largest Contentful Paint) | `<= 2.5s` | `2.5s – 4.0s` | `> 4.0s` | Server TTFB, `fetchpriority="high"` on hero image, preload critical fonts, avoid client-only render waterfalls, compress/subset bundles |
| **INP** (Interaction to Next Paint) | `<= 200ms` | `200ms – 500ms` | `> 500ms` | Break up long JS tasks (`> 50ms`), avoid layout thrashing, defer non-critical hydration/analytics, OnPush/Zoneless or memoized updates |
| **CLS** (Cumulative Layout Shift) | `<= 0.1` | `0.1 – 0.25` | `> 0.25` | Explicit `width`/`height` or `aspect-ratio` on media, reserve space for async banners/ads, `font-display: swap` + metric-matched fallbacks |

### Lab vs Field Measurements (Never Conflate Them!)
- **Lab data** (Lighthouse, Chrome DevTools Performance trace, WebPageTest): Controlled synthetic device/network — essential for debugging and CI regression checks, **cannot capture real user INP** across real mid-tier Android phones and varied network conditions.
- **Field / RUM data** (CrUX, `web-vitals` library, OpenTelemetry/SigNoz): Actual user experience across real devices, geographies, cache states, and interactions. Always verify production impact with RUM.

---

## 2. Asynchronous UX & Perceived Performance Patterns (All 23 Patterns)

### Loading & Media Delivery
1. **Skeleton loaders:** Mirror the exact geometry and aspect ratio of incoming content (`CLS = 0`). Delay showing skeletons by `150–250ms` so fast cached responses never flash; avoid generic pulsing boxes that shift layout on load.
2. **BlurHash / LQIP placeholders:** Decode tiny inline base64/BlurHash previews for hero or gallery media so layout bounds appear immediately without visual emptiness.
3. **Progressive image loading:** Serve modern formats (`AVIF`/`WebP`), responsive `srcset`/`sizes`, eager + `fetchpriority="high"` for LCP hero media only.
4. **Lazy loading:** Apply `loading="lazy"` + `decoding="async"` strictly to **below-the-fold** images and heavy route/component chunks (`@defer` in Angular, `React.lazy` / dynamic `import()`). Never lazy-load the LCP hero image!
5. **Preloading (`<link rel="preload">`):** Reserve strictly for truly critical above-the-fold resources (primary WOFF2 font, hero image) — over-preloading starves bandwidth.
6. **Prefetching (`<link rel="prefetch">` / router intent prefetch):** Warm likely next routes or data on pointer-hover, focus, or viewport intersection; respect `navigator.connection?.saveData`.
7. **Pre-rendering (SSG / ISR / Speculation Rules API):** Pre-render static/marketing/case-study routes at build time or via conservative Speculation Rules (`eagerness: "moderate"`).
8. **Instant navigation:** Keep persistent shells mounted, render cached shell/data immediately, and stream/hydrate fresh details without full-page white flashes.
9. **Streaming interfaces:** Stream long-running responses (SSR HTML streaming, LLM token streaming, chunked tables) with stable scroll anchoring so users read early output without waiting for completion.

### Data Freshness & Network Resilience
10. **Stale-while-revalidate (SWR):** Display cached data immediately (`0ms` perceived load) while revalidating silently in the background; show subtle non-disruptive refresh cues when data updates.
11. **Background synchronisation:** Queue low-risk offline mutations (notes, bookmarks, drafts) via Service Worker / IndexedDB and replay cleanly on reconnect with conflict status visibility.
12. **Request cancellation:** Cancel superseded requests via `AbortController` or RxJS `switchMap` on live search, tab switches, and component teardown to prevent stale responses overwriting newer state (race conditions).
13. **Request deduplication:** Coalesce identical concurrent GET requests (via TanStack Query, RxJS `shareReplay`, or in-flight Map) so multiple widgets don't hammer the backend.
14. **Offline states:** Detect offline status truthfully (`navigator.onLine` + failed fetch), clearly label read-only/cached views, disable actions that require live connectivity, and auto-recover on reconnect.
15. **Retry strategies:** Retry transient `5xx`/network failures with **exponential backoff + jitter** (`1s, 2s, 4s`), capped retries (e.g., max 3), and an explicit user-triggered "Retry" button; never auto-retry `4xx` validation/auth errors blindly.
16. **Error recovery:** Explain *what* failed and *how* to recover in plain language, keep already-entered form input intact, and offer contextual retry or fallback paths.

### Mutations & Safety
17. **Optimistic updates:** Update UI immediately **only when failure is rare and safely reversible** (likes, toggles, bookmarks, task renames). Always snapshot previous state for deterministic rollback + clear error notification if the server rejects. **Never use optimistic success for payments, bookings, or irreversible deletions!**
18. **Idempotency keys:** Attach a unique client-generated UUID (`Idempotency-Key` header) to create/payment/checkout requests so network retries never double-charge or create duplicate records.
19. **Duplicate submission prevention:** Immediately enter pending/busy state (`aria-busy="true"`, keep focusable or disable safely) on form submit until the request settles.
20. **Undo toasts:** For reversible destructive actions (archive, remove item, move to trash), execute cleanly and show a `5–8s` accessible Undo toast (`role="status"`) rather than an intrusive modal — reserve blocking confirmation modals for irreversible high-impact actions.
21. **Autosaving:** Debounce draft saves (`800–1500ms`) with explicit truthful status (`Saving…` → `Saved at 14:02` → `Offline — saved locally`).
22. **Preserving user input:** Never wipe forms on validation errors, token refresh, or accidental back-navigation (persist drafts in `sessionStorage` / `localStorage` where non-sensitive).
23. **Complete 5-state UI design:** Every async view MUST explicitly design and test all 5 states:
    - **Loading** (geometry-matched skeleton or inline spinner after delay)
    - **Empty** (explains why empty + primary next action)
    - **Error** (plain diagnosis + safe retry + preserved context)
    - **Success** (clear outcome + logical next step)
    - **Partial data** (renders available sections while isolating failed sub-widgets without crashing the entire page!)
