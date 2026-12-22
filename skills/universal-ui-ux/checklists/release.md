# Pre-Release UI/UX Sign-Off Checklist

- [ ] Project `.agents/design-context.md` respected (brand identity intact, no generic AI templates or unrequested dependencies).
- [ ] `checklists/mobile.md`, `desktop.md`, `accessibility.md`, `performance.md`, and `motion.md` verified for changed routes.
- [ ] Before-and-after screenshots visually inspected across mobile (`320`, `375`), landscape (`667×375`), tablet (`768`), and desktop (`1280`).
- [ ] Automated lint, typecheck, production build, unit tests, and Playwright responsive/accessibility tests pass with 0 failures.
- [ ] Bilingual / RTL routes verified in BOTH `dir="ltr"` and `dir="rtl"` (if applicable).
- [ ] Significant design trade-offs or Decision Hierarchy exceptions recorded via `templates/design-decision.md`.
- [ ] No invented claims, unverified metrics, or unapproved external/paid changes included.
