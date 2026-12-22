# Product Profile — Marketing & Product Landing Page

- **Primary Users:** First-time visitors evaluating value, credibility, pricing, and whether to sign up or book a demo.
- **Core Goal:** Clear value comprehension in `< 5 seconds`, authentic social/product proof, crisp visual identity, and fast `LCP <= 2.5s`.
- **Must-Have Patterns:**
  - Clear visual hierarchy: sharp benefit headline (`text-wrap: balance`), concrete subheadline, 1 primary CTA + optional low-friction secondary CTA, authentic product screenshot/demo above or near the fold.
  - Brand-authentic visual craft (custom palette, typography, real product UI) instead of generic AI gradient/bento clichés.
  - Transparent pricing section (clear comparison, `tabular-nums`, honest defaults without dark patterns) and scannable FAQ using semantic `<details>`/accordions.
  - Fast static/pre-rendered delivery with eager hero LCP image (`fetchpriority="high"`) and lazy below-the-fold media.
- **Avoid:** Auto-playing noisy videos, 5MB unoptimized hero assets, popup modal walls 2 seconds after landing, vague buzzword headlines without concrete product proof.
