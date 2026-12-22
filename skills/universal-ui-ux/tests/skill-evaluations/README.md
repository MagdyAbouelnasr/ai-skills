# Skill Evaluation Framework (A/B With vs Without Skill)

> **Evidence Integrity Rule:** Never claim that `universal-ui-ux` improves AI-generated UI quality without running and recording paired baseline (without skill) vs treatment (with skill) benchmark evaluations!

## Evaluation Protocol

1. Select one or more benchmark tasks from [`benchmarks.json`](./benchmarks.json) (covering **Portfolio**, **Marketplace**, **SaaS Dashboard**, **Mobile Booking Flow**, and **Landing Page**).
2. Run the exact same prompt twice with the same model and stack:
   - **Control (Without Skill):** Agent receives only the task prompt (no `universal-ui-ux`).
   - **Treatment (With Skill):** Agent loads `SKILL.md` + matching profile/framework modules.
3. Run the objective static/HTML evaluator:
   ```bash
   node tests/skill-evaluations/run-eval-check.mjs <path-to-generated-dir>
   ```
4. Render both outputs in Playwright across `tests/visual-regression/viewport-matrix.json` and capture screenshots.
5. Score all **15 Evaluation Dimensions** (`0 = Fail`, `1 = Partial`, `2 = Strong Pass`, max `30` points) blindly where possible:
   1. Responsive behaviour (zero overflow `320px–1920px` + landscape)
   2. Visual hierarchy & scannability
   3. Brand consistency (no generic AI slop)
   4. Accessibility (WCAG 2.2 AA, landmarks, labels, contrast, keyboard)
   5. Interaction quality (states, focus management, safe actions)
   6. Motion quality (purposeful, GPU-friendly, `prefers-reduced-motion`)
   7. Performance (`LCP`/`INP`/`CLS` hygiene, image sizing, bundle discipline)
   8. Component reuse & token discipline
   9. Code maintainability & semantic HTML
   10. Error handling & recovery
   11. Loading / empty / partial states
   12. Mobile usability (`>= 44×44px` touch targets, single-row header, keyboards)
   13. RTL / localisation readiness (logical CSS where applicable)
   14. Task completion & clarity
   15. Absence of unnecessary complexity

## Current Baseline Status (`2026-12-22`)
- **Automated evaluator & 5 benchmark specs created and verified.**
- **Live Portfolio real-world validation completed** (before vs after measured across 13 viewports: WCAG `<24px` violations reduced from `13` → `0`, `<44px` touch gaps reduced from `27–32/34` → `0/34`, mobile header height reduced from `106px` → `61px`).
- **Controlled blind A/B benchmark runs across all 5 synthetic prompts remain pending** — run and log results here before citing aggregate uplift percentages.
