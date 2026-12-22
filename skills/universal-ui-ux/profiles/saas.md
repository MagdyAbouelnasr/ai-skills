# Product Profile — B2B / B2C SaaS Web Application

- **Primary Users:** Recurring daily/weekly users completing multi-step operational or creative workflows.
- **Core Goal:** Speed, cognitive calm ("Calm Design"), reliable state feedback, and zero-friction power-user velocity.
- **Must-Have Patterns:**
  - Predictable persistent shell (collapsible sidebar on desktop, bottom bar or clean drawer on mobile) + optional `Cmd+K` command palette for 10+ views/actions.
  - Complete **5-state design** on every view (skeleton loading, helpful empty state with CTA, recoverable error state, clear success, resilient partial data).
  - URL-persisted filters/sorts/pagination + saved views where workflows repeat.
  - Inline editing, non-blocking Undo toasts for reversible mutations, explicit confirmation modals for destructive actions, autosaved drafts.
  - Verifiable AI copilot patterns (clear diff/preview before applying AI changes, visible source attribution).
- **Avoid:** Cockpit-style clutter showing 15 widgets at once, modal-on-modal nesting, opaque AI actions without preview/undo.
