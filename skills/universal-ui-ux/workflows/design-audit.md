# Workflow — Full Design & UX Audit

1. **Read context:** Inspect `.agents/design-context.md`, `package.json`, tokens/CSS, routing, and key pages. Load the matching `profiles/<type>.md` and `frameworks/<stack>.md`.
2. **Capture baseline evidence:** Run the app locally and inspect key routes across mobile (`320`, `375`, `430`), landscape (`667×375`), tablet (`768`, `1024`), and desktop (`1280`, `1440`, `1920`). Capture screenshots and automated DOM/a11y metrics before touching code.
3. **Evaluate along 6 axes:**
   - Accessibility (`checklists/accessibility.md`) — WCAG 2.2 AA, touch targets, focus, contrast, landmarks.
   - Responsiveness (`checklists/mobile.md`, `checklists/desktop.md`) — overflow, header ergonomics, aspect ratios, safe areas.
   - Usability & UX Laws (`references/ux-laws.md`, `cognitive-psychology.md`) — clarity, hierarchy, forms, error recovery, 5 async states.
   - Brand & Visual Craft (`references/visual-design.md`, `typography.md`, `brand-identity.md`).
   - Motion (`checklists/motion.md`) — purpose, timing, GPU properties, reduced motion.
   - Performance (`checklists/performance.md`) — LCP, INP, CLS, bundle/media hygiene.
4. **Rank defects by Decision Hierarchy (P0–P3)** using `templates/audit-report.md`.
5. **Implement prioritized fixes** (or seek approval if scope affects paid services, breaking changes, or external publishing), then re-capture screenshots and automated tests to verify zero regressions.
