# AGENTS.md — Universal UI/UX Design Engineering Fallback

If your AI coding agent does not natively load Agent Skills (`SKILL.md`), treat [`SKILL.md`](./SKILL.md) as your authoritative operating guide.

## Minimal Boot Sequence

1. Read [`SKILL.md`](./SKILL.md) for the Decision Hierarchy, 15-step workflow, and progressive module router.
2. Check if the target repository contains `.agents/design-context.md` and read it before making visual or structural decisions.
3. Load only the 2–5 files under `references/`, `frameworks/`, `profiles/`, `workflows/`, and `checklists/` needed for the active task.
4. Run the project's lint, build, accessibility, and responsive Playwright checks before finishing.
