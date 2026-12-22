# Workflow — Scoped Redesign

1. **Preserve what works:** Audit existing analytics/user mental models, brand identity (`.agents/design-context.md`), routes, SEO metadata, and verified content authority files before changing anything.
2. **Define measurable success criteria:** e.g., reduce mobile header height by 40%, eliminate `<44px` touch violations, cut checkout fields from 14 to 7, achieve `LCP <= 2.5s`.
3. **Select matching profile & framework guide:** Read `profiles/<type>.md` and `frameworks/<stack>.md`.
4. **Design all 5 states & breakpoints upfront:** Loading, empty, error, success, partial data across `320px`–`1920px` (and RTL if bilingual).
5. **Reuse existing tokens & primitives** unless a documented ADR (`templates/design-decision.md`) justifies a new token or dependency.
6. **Verify via before/after screenshots, Playwright checks, keyboard walkthrough, and `checklists/release.md`.**
