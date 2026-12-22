# Integration Guide — Cursor

## Setup
Clone the single-source skills repository locally:
```bash
git clone https://github.com/MagdyAbouelnasr/ai-skills.git ~/Work/Personal/ai-skills/abouelnasr-skills
```

Add a lightweight rule file at `.cursor/rules/universal-ui-ux.mdc` in your project:
```markdown
---
description: Apply Universal UI/UX Design Engineering standards to frontend/UI tasks
globs: ["**/*.{tsx,jsx,html,css,scss,vue,svelte,ts}"]
alwaysApply: false
---
1. Read `.agents/design-context.md` if present in this repository.
2. Follow `~/Work/Personal/ai-skills/abouelnasr-skills/skills/universal-ui-ux/SKILL.md`.
3. Load only the specific `references/`, `frameworks/`, `profiles/`, and `checklists/` files needed for the current change.
```

## Update
```bash
cd ~/Work/Personal/ai-skills/abouelnasr-skills && git pull --ff-only
```
