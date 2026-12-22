# Integration Guide — Claude Code

## Install (Global Personal Skill)
```bash
git clone https://github.com/MagdyAbouelnasr/ai-skills.git ~/Work/Personal/ai-skills/abouelnasr-skills
mkdir -p ~/.claude/skills
ln -sfn ~/Work/Personal/ai-skills/abouelnasr-skills/skills/universal-ui-ux ~/.claude/skills/universal-ui-ux
```

## Optional Project `CLAUDE.md` Pointer
```markdown
When modifying UI, layouts, or accessibility, load `.agents/design-context.md` and follow `~/.claude/skills/universal-ui-ux/SKILL.md`.
```

## Update
```bash
cd ~/Work/Personal/ai-skills/abouelnasr-skills && git pull --ff-only
```
