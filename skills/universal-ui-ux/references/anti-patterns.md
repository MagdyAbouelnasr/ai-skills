# UI/UX & AI-Generated Design Anti-Patterns

Avoid these high-frequency failure modes in both human-built and AI-generated interfaces:

## 1. Generic "AI Slop" Visual Anti-Patterns
- **Default dark-purple/indigo neon glow gradients** imposed on projects whose brand is light, editorial, clinical, or warm.
- **Unnecessary floating glassmorphism cards** with heavy `backdrop-filter: blur(24px)` over noisy meshes that ruin contrast and mobile frame rates.
- **Repetitive bento-grid templates** with arbitrary decorative icons, sparkle emojis (`✨`), and meaningless status pills on every card.
- **Identical typography/palette copy-paste** (same Inter/Geist + violet CTA) across completely unrelated products.
- **Decorative infinite background animations** (particles, pulsing blobs, floating orbs) that distract reading, drain laptop/phone batteries, and hurt `INP`.

## 2. Mobile & Responsive Anti-Patterns
- **Shrinking desktop layouts** instead of adapting navigation, grids, and media aspect ratios.
- **Double-row sticky mobile headers** eating 20–30% of landscape viewports or wrapping nav items vertically into 2–3 lines.
- **Sub-24px or sub-44px inline touch targets** (bare `12px` links stacked tightly in footers, headers, and cards).
- **Missing `viewport-fit=cover` and `env(safe-area-inset-*)`** causing notched phones to clip content.
- **Disabling pinch-zoom** (`maximum-scale=1, user-scalable=no`).
- **Hover-only menus or hover-only row actions** unreachable on touch devices.

## 3. Forms, UX & Accessibility Anti-Patterns
- **Placeholder-only inputs** without persistent `<label>` elements.
- **Splitting single entities** (phone numbers, ZIP+4) across multiple inputs that break mobile keyboards and paste.
- **Blocking paste** on password, card, or OTP inputs.
- **Wiping form inputs on validation error** or showing generic `"Something went wrong"` without recovery steps.
- **Fake progress bars or optimistic success on irreversible payments/deletes.**
- **Removing `:focus-visible` outlines** (`outline: none`) without a clear high-contrast focus indicator.
- **Using colour alone** for error states, required indicators, or chart series.
- **Dark patterns** (forced account creation, hidden fees, confirmshaming, fake urgency countdowns, pre-checked upsells).
