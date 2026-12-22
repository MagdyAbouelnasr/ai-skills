# Brand Identity, Extraction & Component Consistency

> **Prime Directive:** Every product MUST preserve its own brand identity. Never impose the same fonts, colours, corner radii, or layouts across unrelated products (e.g., a personal portfolio vs Kunuz vs Rinzo vs an enterprise arbitration platform).

## 1. Preserving Brand Without Sacrificing Usability
- Brand lives in **voice, typography pairing, restrained accent palette, surface warmth/coolness, photography/3D craft, and proportion** — NOT in breaking scroll physics, shrinking contrast below `4.5:1`, or inventing unrecognizable buttons.
- When a brand colour fails WCAG AA text contrast (common with bright yellows, mint greens, or light teals), keep the pure brand hue for large graphic fills/accents and derive a **contrast-safe darker/lighter semantic text token** (e.g., `#0f766e` text on `#f6f5f1` achieves `> 5:1`).

## 2. Project-Specific Design Context (`.agents/design-context.md`)
Before modifying any existing repository, check for `.agents/design-context.md`. If missing, inspect existing CSS variables, Tailwind config, component primitives, and fonts to draft one using `templates/project-design-context.md`. This ensures every AI agent aligns with the project's established identity.

## 3. Design System & Brand Extraction Principles
- Extract **semantic intent**, not raw hardcoded hex codes scattered across DOM nodes.
- Audit in order: (1) Palette & surface elevation ladder, (2) Typography roles & scale, (3) Spacing & container bounds, (4) Radius & border language, (5) Interactive states (`hover`, `active`, `focus-visible`, `disabled`), (6) Component reuse inventory.
- See `workflows/brand-extraction.md` and `workflows/design-extraction.md` for step-by-step execution.

## 4. Image-to-Code Translation Guardrails
- Treat screenshots and mockups as **visual targets, not literal pixel blueprints for one viewport**.
- Always translate static pixels into: semantic landmarks (`header`, `nav`, `main`, `article`, `footer`), fluid responsive grids (`320px`–`1920px`), real accessible text (never baking text into raster images), explicit `focus-visible` states, `>= 44×44px` touch targets, and missing interactive states (loading, empty, error, hover, disabled) that static mockups omit. See `workflows/image-to-code.md`.

## 5. Component Consistency
- Reuse existing button, card, dialog, input, and badge primitives before creating a one-off variant.
- Limit variants to purposeful semantic roles (`primary`, `secondary`, `ghost`, `danger`) rather than accumulating ad-hoc styles per page.
