# Integration Guide — OpenAI Codex

## Install (Symlink Single Source of Truth)
```bash
git clone https://github.com/MagdyAbouelnasr/ai-skills.git ~/Work/Personal/ai-skills/abouelnasr-skills
mkdir -p ~/.codex/skills
ln -sfn ~/Work/Personal/ai-skills/abouelnasr-skills/skills/universal-ui-ux ~/.codex/skills/universal-ui-ux
```

## Update
```bash
cd ~/Work/Personal/ai-skills/abouelnasr-skills && git pull --ff-only
```

## Per-Project Usage
- Add `.agents/design-context.md` in each project repo using `templates/project-design-context.md`.
- Invoke in Codex by mentioning `universal-ui-ux` or asking for a responsive/UI/UX audit; Codex loads `SKILL.md` first and reads only the relevant modules.
