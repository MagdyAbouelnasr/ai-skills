# Research Log — Universal UI/UX Design Engineering

## 2026-12-22 — Initial Baseline Audit & Primary-Source Synthesis (`v1.0.0`)

### Verified Live Checks Performed
1. **GitHub API Verification (`gh api`)**: Queried 20 primary repositories (AI design skills, Agent Skills spec, production design systems, accessibility engines) for live star counts, fork counts, SPDX licenses, archive status, last push timestamps, and HEAD commit SHAs.
2. **Notable Deprecation Discovered via Live API**: `Shopify/polaris-react-archive` was archived on `2026-09-11` (`6,143` stars) as Shopify transitioned Polaris toward Web Components. Recorded as `archived-deprecated` in `registry.yaml` and documented in `references/design-systems.md`.
3. **Standards Confirmed**:
   - **WCAG 2.2 AA**: SC 2.5.8 Target Size (Minimum) `>= 24×24 CSS px`; SC 2.5.5 Enhanced `>= 44×44 CSS px`; SC 2.4.11 Focus Not Obscured; SC 2.4.13 Focus Appearance.
   - **Core Web Vitals**: Good experience thresholds at 75th percentile field data — `LCP <= 2.5s`, `INP <= 200ms` (replaced FID), `CLS <= 0.1`.
   - **CSS Platform Capabilities**: Container Queries (`@container`), Dynamic Viewport Units (`dvh`/`svh`/`lvh`), `text-wrap: balance` / `pretty`, CSS Logical Properties (`margin-inline`, `padding-block`), View Transitions API (same-document widely supported; cross-document progressive enhancement), CSS Anchor Positioning (progressive enhancement with JS fallback).
4. **Baymard Institute Public Benchmarks Reviewed**: Average checkout 14.88 fields vs 6–8 needed; forced account creation drives ~24% abandonment; missing mobile address lookup/validation and split phone/ZIP inputs remain primary mobile friction sources.
5. **Unverified / Paywalled Disclosures**:
   - Full Baymard UX benchmark reports, Mobbin Pro, Page Flows, UI Sources, and `animations.dev` video lessons are paid/paywalled; only publicly documented summaries and principles were used.
   - No single canonical official `BrandKit` GitHub skill repository was found via `gh search repos`; documented honestly rather than guessing.

### Scheduled Next Reviews
- **Weekly Automated Link/Release Check**: Every Monday via `.github/workflows/source-monitor.yml`.
- **Next Monthly Emerging Practices Review**: `2027-01-01`.
- **Next Consolidated Quarterly Review**: `2027-03-31`.
