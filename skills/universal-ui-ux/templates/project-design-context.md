# Project Design Context — <Project Name>

> Place this file at `.agents/design-context.md` in the target project repository. It overrides generic aesthetic recommendations from `universal-ui-ux` without weakening WCAG 2.2 AA accessibility, Core Web Vitals, or security standards.

## 1. Identity & Product Profile
- **Product name:** `<Name>`
- **Product type:** `<portfolio | marketplace | ecommerce | saas | enterprise | mobile-app | landing-page>` (match `profiles/*.md`)
- **Target audience:** `<Primary users & key tasks>`
- **Brand tone:** `<3–5 adjectives describing visual & verbal identity>`

## 2. Technology Stack & Component Library
- **Framework:** `<Angular v22 | React 19 | Next.js | Vue 3 | Svelte 5 | Native Web | React Native / Flutter>`
- **Styling:** `<Tailwind CSS v4 | SCSS | CSS Modules>`
- **Existing component library:** `<Angular CDK/Material | Radix | Base UI | shadcn/ui | Custom>`
- **Icons:** `<Lucide | Phosphor | Material Symbols | SF Symbols>`

## 3. Brand Tokens (Source of Truth: `<path/to/tokens>`)
- **Canvas / Surfaces:** `<light/dark hex or oklch tokens>`
- **Typography:** `<Display, Body, Arabic (if RTL), Monospace font families>`
- **Brand Accent & Contrast-Safe Ink:** `<accent hex + verified AA text variant>`
- **Border Radius & Elevation Style:** `<hairline / soft layered shadow / flat>`

## 4. Mandatory Budgets & Localisation
- **Accessibility floor:** `WCAG 2.2 AA` (`>= 44×44px` touch targets, visible `:focus-visible`, `prefers-reduced-motion`)
- **Performance budgets:** `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`, initial compressed JS budget `<e.g., 150 KB>`
- **Supported platforms & viewports:** `320px–1920px` + mobile landscape (`iOS Safari`, `Chrome Android`, desktop evergreen)
- **Localisation:** `<LTR only | Bilingual AR/EN with live RTL/LTR switching>`

## 5. Approved Patterns & Project Exceptions
- **Approved interaction patterns:** `<e.g., bottom sheets, Cmd+K, inline editing, live RTL toggle>`
- **Disallowed patterns:** `<e.g., decorative canvas animations, dark-mode neon gradients, forced registration walls>`
- **Documented exceptions:** `<Link any ADR using templates/design-decision.md>`
