# Workflow — Design System Extraction

Use when onboarding onto an existing codebase or converting an undocumented live app into maintainable tokens and components.

1. **Inventory stylesheets & primitives:** Inspect CSS custom properties, Tailwind config/theme, SCSS variables, font imports, icon libraries, and component folders.
2. **Consolidate semantic tokens:** Map raw colours, spacing, radii, shadows, typography scales, and motion durations into a clean W3C DTCG JSON file (`templates/design-tokens.json`) — flag near-duplicate hex codes (e.g., 5 slightly different greys) for consolidation.
3. **Audit contrast & scale gaps:** Verify every text/surface token pair passes WCAG AA (`>= 4.5:1` text, `>= 3:1` UI controls) and record any required contrast-safe adjustments.
4. **Catalog core components:** Document existing Button, Input, Card, Dialog/Drawer, Badge, Table, and Navigation primitives and their interactive states (`default`, `hover`, `active`, `focus-visible`, `disabled`, `loading`, `error`).
5. **Write `.agents/design-context.md`** using `templates/project-design-context.md` so future AI sessions preserve the extracted system automatically.
