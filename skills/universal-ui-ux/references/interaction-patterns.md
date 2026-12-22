# Productivity & Advanced Interaction Patterns

> Apply these patterns selectively by product profile (`profiles/`). A portfolio or landing page should NEVER copy SaaS command palettes, bulk checkboxes, or dashboard chrome unless user tasks genuinely demand them.

## 1. Navigation, Search & Power-User Acceleration
1. **Command palettes (`Cmd/Ctrl+K`):** Fast fuzzy search across navigation, actions, and recent entities; show keyboard shortcut hints on the right, group by category, support `ArrowUp/Down` + `Enter` + `Escape`. Best for SaaS, devtools, and enterprise workbenches.
2. **Command menus:** Scoped action menus triggered via `/` in editors or context triggers; show icon + label + optional shortcut.
3. **Global search:** Immediate input echo, debounced server query with `AbortController`/`switchMap`, recent searches (recognition > recall), clear "No results" recovery suggestions, keyboard navigation.
4. **Keyboard shortcuts:** Provide single-key or chord shortcuts (`?` opens cheat sheet) strictly as accelerators — never the sole way to trigger a feature. Disable single-letter shortcuts while typing inside inputs/contenteditable!
5. **Shortcut hints:** Display subtle `<kbd>` hints inside tooltips and command menus; detect macOS (`⌘`) vs Windows/Linux (`Ctrl`) cleanly.
6. **Breadcrumbs:** Essential for deep hierarchies (e-commerce categories, enterprise folders, multi-level docs) using `<nav aria-label="Breadcrumb"><ol>` with `aria-current="page"`. Truncate middle crumbs cleanly on mobile.
7. **Recent actions / jump-back:** Surface the last 3–5 visited records or searches to cut repeat navigation clicks.

## 2. Editing, Selection & Data Manipulation
8. **Context menus:** Right-click (desktop) / long-press or explicit `⋮` button (mobile — mandatory for discoverability and accessibility!).
9. **Inline editing:** Edit titles/cells in place with `Enter` to commit, `Escape` to revert, and clear hover/focus affordance; avoid accidental edit triggers on simple text selection.
10. **Drag-and-drop (DnD):** Always provide visible drag handle, clear drop-zone indicator, keyboard reorder alternative (`Space` to lift, `Arrow` to move, `Space` to drop — WCAG 2.5.7!), and screen-reader `aria-live` move announcements.
11. **Multi-selection:** Support click checkbox, `Shift+Click` range select, and "Select all on page / Select all N matching filter" clarity.
12. **Bulk actions:** Reveal a contextual floating/sticky action bar when `selectedCount > 0` showing exact count (`3 selected`), clear primary batch actions, and one-click `Clear selection`.
13. **Saved filters & views:** Persist active filters in URL query params (shareable, reload-safe!) and allow saving named presets in data-heavy workspaces.
14. **Undo & redo:** Provide non-blocking Undo toasts (`5–8s`) for reversible deletes/moves and `Cmd+Z` / `Cmd+Shift+Z` in authoring canvases.

## 3. Forms, Safety & Permissions
15. **Focus management:** Move focus predictably on modal open/close, route navigation, wizard step change, and first invalid field on submit.
16. **Accessible tooltips:** Trigger on **both hover AND keyboard focus**, dismiss on `Escape`, stay hoverable if pointer enters tooltip (WCAG 1.4.13), and NEVER put essential instructions or interactive buttons inside tooltips (use popovers instead).
17. **Contextual actions:** Reveal row/item actions near the target on hover/focus (desktop) or keep an always-visible `⋮` menu button (`44×44px`) on touch devices.
18. **Smart defaults:** Pre-select the safest, most common option (country from locale, current date, sensible sort order) with easy override.
19. **Form validation:** Validate inline **after blur** (not aggressively on first keystroke — "reward early, punish late"), re-validate live once a field has an error so the error clears immediately as the user fixes it, and summarize errors on submit with focus jump.
20. **Progressive forms:** Break long flows into logical steps with clear step indicator, hide optional fields behind disclosures, and avoid splitting single entities (phone/name).
21. **Draft recovery:** Auto-save non-sensitive drafts locally or server-side and offer a clear "Restore unsaved draft" banner on return.
22. **Destructive action confirmation:** Use **Undo toast** for easily reversible deletes; use an explicit **confirmation dialog** (with action-specific button label like `"Delete project"`, never generic `"OK"`, and typed confirmation for irreversible high-blast-radius deletes).
23. **Permission-aware interfaces:** Prefer hiding inaccessible admin sections cleanly or showing disabled controls with a clear plain-language reason ("Requires Admin role") rather than letting users fill a whole form only to hit `403 Forbidden`.

## 4. Data Visualisation & Dashboards
24. **Data visualisation:** Choose legible chart types (bars/lines over 3D pies), label axes & units directly, use colour-blind-safe palettes + patterns/direct labels, provide tabular data toggle or screen-reader summary, and format numbers with `tabular-nums`.
25. **Dashboard usability:** Lead with 3–5 actionable KPIs + trend context ("Calm Design" — avoid 15 competing charts); keep global date-range/filter controls sticky at top; isolate per-widget loading and error states so one slow query never blanks the whole dashboard.
