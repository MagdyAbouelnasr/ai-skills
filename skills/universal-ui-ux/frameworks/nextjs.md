# Next.js Implementation Guide (App Router)

## 1. Rendering, Streaming & Core Web Vitals
- **Server Components First:** Keep layout shells, marketing sections, case studies, and read-only views as React Server Components (`RSC`) to minimize client JS bundle size and maximize `INP`/`LCP`. Add `'use client'` strictly at interactive leaf boundaries.
- **Streaming & Suspense:** Stream slow data widgets inside `<Suspense fallback={<MatchedSkeleton />}>` rather than blocking the entire route TTFB. Isolate per-widget error boundaries (`error.tsx`) for resilient partial-data states.
- **Media & Fonts:** Always use `next/image` (with `priority` on the single LCP hero image, accurate `sizes` attribute, and `placeholder="blur"` where available) and `next/font` for zero-CLS self-hosted font loading.
- **Navigation:** Leverage `<Link prefetch>` responsibly; avoid prefetching dozens of heavy dynamic routes on mobile cellular connections.

## 2. Metadata, Viewports & Security
- Export `viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }` in root `layout.tsx` (never `maximumScale: 1` or `userScalable: false`).
- Keep Server Actions idempotent where possible, validate inputs strictly on the server (Postel's Law stops at security boundaries), and render accessible inline validation errors via `useActionState`.
- Support locale/RTL cleanly via root `<html lang={locale} dir={isRtl ? 'rtl' : 'ltr'}>` and logical Tailwind classes (`ms-*`, `pe-*`, `start-*`).
