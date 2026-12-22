# Motion Engineering Checklist

- [ ] Every animation serves a clear functional purpose (state change, spatial continuity, hierarchy, or tactile feedback) — zero decorative infinite loops.
- [ ] Durations sit in production ranges: `100–150ms` micro, `150–250ms` UI state, `220–320ms` sheets/drawers; exits are `20–30%` faster than enters.
- [ ] Entering UI uses `ease-out` (never `ease-in`); interruptible mid-flight reversals retarget smoothly without jumping or locking input.
- [ ] Animations touch compositor-friendly properties only (`transform`, `opacity`, `clip-path`) — no hot animations on `width`, `height`, `top`, `left`, or `margin`.
- [ ] Hover animations are gated behind `@media (hover: hover) and (pointer: fine)`.
- [ ] Staggered lists stay tight (`20–40ms` step, capped at `<= 250ms` total).
- [ ] Horizontal directional transitions invert cleanly in `dir="rtl"`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables spatial travel, staggers, and smooth scroll while keeping all UI states functional and legible.
