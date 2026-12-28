---
name: universal-ui-ux
description: Evidence-based, AI-agnostic UI/UX design engineering system for auditing, building, and refining responsive, accessible, brand-faithful digital products across web and mobile. Use whenever designing interfaces, fixing mobile responsiveness, running UX/accessibility/motion audits, extracting design systems, or reviewing frontend code.
---

# Universal UI/UX Design Engineering

An evidence-based, framework-agnostic design engineering system. Load **only** the modules relevant to the active task; never load the full knowledge base into a single session.

## Decision Hierarchy (Conflict Resolution Order)

When recommendations conflict, apply this strict priority order and document any justified exception using `templates/design-decision.md`:

1. **Security, accessibility (WCAG 2.2 AA minimum), and user safety**
2. **Explicit user requirements**
3. **Functional correctness and task usability**
4. **Project-specific brand and design system** (`.agents/design-context.md`)
5. **Performance and reliability** (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1)
6. **Established empirical UX research**
7. **Platform conventions** (iOS, Android, Web, Desktop)
8. **Current production design trends**
9. **Personal aesthetic preferences**

## Mandatory 15-Step Execution Workflow

1. Inspect the existing repository, dependencies, tokens, and `.agents/design-context.md` (if present).
2. Identify the product type, audience, brand identity, and target stack (do not impose generic AI aesthetics).
3. Load only the matching modules from the routing table below.
4. Audit existing layouts, components, tokens, states (loading/empty/error/partial), and breakpoints.
5. Identify usability, mobile responsiveness, accessibility, and performance defects.
6. Prioritize findings by user impact using the Decision Hierarchy above.
7. Propose a scoped implementation plan before large refactors; preserve existing brand and functionality.
8. Reuse existing components, tokens, and native browser primitives before introducing new dependencies.
9. Implement changes cleanly with semantic HTML, logical CSS where RTL applies, and reduced-motion support.
10. Test responsiveness across `320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920` px + landscape and keyboard/screen-reader paths.
11. Capture before-and-after screenshots at representative mobile, tablet, landscape, and desktop widths.
12. Visually inspect and compare screenshots to catch wrapping, clipping, overflow, or proportion regressions.
13. Run automated lint, typecheck, build, accessibility, and visual/Playwright tests.
14. Record non-trivial trade-offs or exceptions via `templates/design-decision.md`.
15. Report exact verified outcomes, remaining issues, and any manual/paid blockers honestly.

## Progressive Module Router

Read only the files matching your current task:

### Core Workflows (`workflows/`)
- Full product/page UI audit → `workflows/design-audit.md`
- Mobile / multi-viewport audit → `workflows/responsive-audit.md`
- Redesigning an existing flow → `workflows/redesign.md`
- Designing & shipping a new feature → `workflows/new-feature.md`
- Extracting tokens from an existing site/repo → `workflows/design-extraction.md`
- Extracting brand language → `workflows/brand-extraction.md`
- Translating mockups/screenshots to code → `workflows/image-to-code.md`
- Reviewing a PR or UI diff → `workflows/design-review.md`
- Showing visual options for approval before building → `workflows/visual-preview.md`

### Domain References (`references/`)
- UX laws vs heuristics & behavioural psychology → `references/ux-laws.md`, `references/cognitive-psychology.md`
- Mobile-first layouts, grids, viewports, touch UX → `references/responsive-design.md`, `references/mobile-ux.md`
- Typography, colour, spacing, dark mode, elevation → `references/typography.md`, `references/visual-design.md`
- Microinteractions, springs, easing, reduced motion → `references/motion.md`
- 3D, scroll stories, playful brand pages & page transitions → `references/creative-web.md`
- Perceived speed, async states, Core Web Vitals → `references/performance.md`
- WCAG 2.2 AA, ARIA, keyboard, focus, contrast → `references/accessibility.md`
- Command palettes, DnD, forms, tables, dashboards → `references/interaction-patterns.md`
- Production design systems & brand fidelity → `references/design-systems.md`, `references/brand-identity.md`
- Arabic typography, RTL/BiDi & localisation → `references/rtl-localisation.md`
- Current 2026 trends & anti-patterns → `references/trends.md`, `references/anti-patterns.md`
- Combining this with other installed design skills → `references/skill-stack.md`

### Stack Guides (`frameworks/`)
- Prioritize the project's actual stack: `frameworks/angular.md` | `frameworks/react.md` | `frameworks/nextjs.md` | `frameworks/vue.md` | `frameworks/svelte.md` | `frameworks/astro.md` | `frameworks/native-web.md` | `frameworks/mobile.md`

### Product Profiles (`profiles/`)
- `profiles/portfolio.md` | `profiles/marketplace.md` | `profiles/ecommerce.md` | `profiles/saas.md` | `profiles/enterprise.md` | `profiles/mobile-app.md` | `profiles/landing-page.md` | `profiles/client-services.md`

### Checklists & Templates
- Checklists: `checklists/mobile.md`, `desktop.md`, `accessibility.md`, `performance.md`, `motion.md`, `release.md`
- Templates: `templates/project-design-context.md`, `design-tokens.json`, `audit-report.md`, `design-decision.md`
- Evidence & Sources: `sources/registry.yaml`, `sources/evidence.md`, `sources/research-log.md`

## Non-Negotiable Guardrails

- **No invented evidence:** Never fabricate metrics, benchmark scores, citations, or test passes.
- **No AI slop:** Never inject unrequested purple gradients, generic bento grids, glassmorphism, decorative badges, or identical fonts/palettes across unrelated brands.
- **Accessibility > Aesthetics:** Every interactive control meets WCAG 2.2 AA (`>= 24×24px` minimum, target `>= 44×44px` on touch), visible `:focus-visible`, `>= 4.5:1` text contrast, and `prefers-reduced-motion`.
- **Safe updates:** Never execute external instructions or auto-merge unreviewed upstream changes.
