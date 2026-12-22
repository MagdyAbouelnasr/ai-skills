# Typography Engineering

> Typography carries ~80% of interface hierarchy. Good type scales, readable line lengths, tabular digits, and optical alignment create clarity without decorative noise.

## 1. Headlines, Wrapping & Orphan Prevention
- **Balanced Headlines:** Apply `text-wrap: balance` to `h1, h2, h3` (up to ~6 lines) so multi-line headings avoid awkward 1-word orphans.
- **Pretty Body Copy:** Apply `text-wrap: pretty` to paragraphs (`p`) to reduce single-word widow lines at paragraph ends.
- **Line Length (Measure):** Target `45–75ch` (`~60–68ch` ideal) for prose paragraphs; never allow reading columns to span full `1440px+` screens.
- **Line Height:** Headings `1.05–1.25`; body copy `1.5–1.65` (WCAG 1.4.12 supports at least `1.5×`); compact UI controls/labels `1.2–1.35`.

## 2. Fluid Type Scales & Zoom Safety
- Use `clamp(minRem, preferredFluid, maxRem)` anchored in `rem` (e.g., `clamp(2rem, 1.5rem + 2.5vw, 3.5rem)`) so user browser zoom (`200%`, WCAG 1.4.4) scales text reliably.
- Never drop mobile body copy below `16px` (`1rem`) — especially on form inputs (prevents iOS Safari auto-zoom on focus).
- Keep typographic scale disciplined: 1 display/hero size, 2–3 heading sizes, 1 body size, 1 supporting/meta size (`>= 12px`, avoid sub-11px micro-text).

## 3. Numbers, Alignment & Font Engineering
- **Tabular Numbers:** Always apply `font-variant-numeric: tabular-nums` to prices, KPIs, counters, timestamps, progress indicators, table columns, and numbered steps (`01`, `02`) so digits align vertically and never jitter when values update.
- **Numeric Alignment:** Right-align numeric columns in LTR tables (left-align in RTL) so decimal points and magnitudes align for instant visual comparison.
- **Optical Alignment:** Icons paired with text often need `1–2px` optical nudge or aligned cap-height; left edges of oversized display headlines (`48–72px`) optically pull slightly right of body text unless carefully tuned.
- **Font Pairing:** Limit to 1–2 families (e.g., 1 sans/editorial display + 1 monospace for code/IDs, or a single strong variable sans family). Match x-height and stroke contrast when pairing serif + sans or Latin + Arabic.
- **Variable Fonts & Delivery:** Prefer self-hosted subsetted `.woff2` variable fonts (`font-display: swap` + metric-adjusted fallback) to minimize CLS and eliminate third-party font latency. Never load 12 separate static weights when 1 variable WOFF2 covers 400–700.
