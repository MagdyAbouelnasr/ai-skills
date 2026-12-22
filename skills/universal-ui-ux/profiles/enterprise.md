# Product Profile — Enterprise Platform & Admin Dashboard

- **Primary Users:** Operations staff, analysts, legal/arbitration officers, government/corporate portal administrators (high frequency, high stakes).
- **Core Goal:** Accuracy, auditability, dense data scannability, permission clarity, and WCAG AA compliance.
- **Must-Have Patterns:**
  - High-contrast scannable data tables (`tabular-nums`, sticky headers, clear sort/filter chips, horizontal scroll with sticky first column on tablet/mobile or responsive row summary cards).
  - Multi-selection + contextual bulk action bar + CSV/PDF export with honest async progress status.
  - Role-based permission clarity (hide out-of-scope modules or explain disabled state cleanly rather than failing with `403` after form entry).
  - Audit trails, clear status badges (icon + text + colour, never colour alone), bilingual RTL/LTR & Hijri/Gregorian date support for GCC public/enterprise portals.
  - Reliable session-timeout warnings that preserve unsaved form state.
- **Avoid:** Low-contrast pastel status pills, heavy decorative animations that slow down 8-hour daily workflows, wiping complex multi-step forms on server validation errors.
