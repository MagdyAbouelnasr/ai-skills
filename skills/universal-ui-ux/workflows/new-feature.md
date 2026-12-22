# Workflow — New Feature Design & Implementation

1. **Clarify user goal & product profile:** Identify the exact user job-to-be-done, permissions, error modes, and matching `profiles/<type>.md`.
2. **Load project design context:** Read `.agents/design-context.md` and inspect sibling features in the codebase to reuse existing components, tokens, and routing conventions.
3. **Design the full flow (not just the happy path):**
   - Entry point & discoverability (Hick's Law, Jakob's Law)
   - All 5 async states (loading, empty, error, success, partial)
   - Mobile + Tablet + Desktop layout adaptation + keyboard & screen-reader behavior
   - Form validation, input preservation, idempotency, and Undo/confirmation safety
4. **Implement cleanly** using `frameworks/<stack>.md` and `references/accessibility.md`.
5. **Verify:** Run unit tests, responsive Playwright checks (including RTL if bilingual), keyboard navigation, and `checklists/release.md`.
