# Visual Design, Colour, Elevation & Design Tokens

> Visual restraint beats visual volume. Every colour, shadow, border, and spacing step must have a semantic job inside the project's own brand system.

## 1. Colour Systems & Semantic Tokens
- Separate **primitive tokens** (`teal-700`, `stone-100`) from **semantic tokens** (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--text-muted`, `--border-subtle`, `--accent-primary`, `--status-danger`).
- **60 / 30 / 10 Visual Weight:** ~60% neutral canvas, ~30% elevated surfaces/structure, ~10% restrained brand accent & semantic states.
- **Perceptually Uniform Spaces:** Prefer `oklch()` / `hsl` when authoring accessible colour ramps so lightness steps stay consistent across hues.
- **Semantic States:** Distinct, accessible tokens for `info`, `success`, `warning`, and `danger` — always paired with an icon or text label, never colour alone.

## 2. Dark Mode Engineering
- Never blindly invert hex codes. Avoid pure `#000000` backgrounds with `#ffffff` text (halation strain); use deep charcoal surfaces (`#0d1014`–`#161a20`) with soft off-white ink (`#eceff4`) and desaturated accent shades that pass `>= 4.5:1` contrast.
- In dark mode, communicate elevation through **slightly lighter surface tones + subtle 1px hairline borders** (`rgba(255,255,255,0.08–0.12)`) rather than dark drop shadows (shadows disappear on dark canvases).
- Respect `color-scheme: light dark` so native scrollbars, form controls, and browser chrome match cleanly.

## 3. Spacing, Grids, Density & Radii
- **Spacing Scale:** Base-4 / Base-8 rhythm (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px`). Enforce Gestalt proximity: inner spacing strictly smaller than outer group spacing.
- **Grid Systems:** 4-column mobile, 8-column tablet, 12-column desktop with consistent fluid gutters (`16px` mobile → `24–32px` desktop) and max container bounds (`1152–1280px` editorial/SaaS, full fluid width with max panel rules for dense workspaces).
- **Density Modes:** Consumer/editorial sites favor comfortable breathing room; enterprise dashboards/devtools benefit from an optional Compact/Comfortable density toggle without dropping touch targets below accessible thresholds.
- **Border Radius & Continuous Corners:** Maintain **nested corner concentricity**: `outerRadius = innerRadius + padding` (e.g., `16px` card with `8px` padding wraps an `8px` inner badge). Use continuous corners / squircles (`corner-shape: squircle` where supported, with clean `border-radius` fallback) when matching Apple-like hardware surfaces.

## 4. Elevation, Shadows & Icon Consistency
- **Layered Subtle Shadows:** Pair a crisp low-opacity hairline border (`1px solid rgba(0,0,0,0.08)`) with soft multi-stop ambient + contact shadows (`0 1px 2px rgba(...), 0 8px 24px rgba(...)`) instead of heavy muddy single-stop shadows.
- **Icon Consistency:** Pick ONE icon family per product (e.g., Lucide, Phosphor, Heroicons, SF Symbols, Material Symbols) with uniform stroke width (`1.5px` or `1.75px`), optical sizing (`16px` inline, `20px` toolbar, `24px` navigation), and consistent filled vs outline semantics for active states.
- **Token Portability:** Author reusable tokens in W3C Design Tokens Community Group (DTCG) JSON format (`templates/design-tokens.json`) so CSS variables, Tailwind `@theme`, Figma Variables, and native apps share one source of truth.
