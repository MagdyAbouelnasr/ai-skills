# Mohamed Abouelnasr — Personal AI Skills Repository

A version-controlled, AI-agnostic repository of reusable engineering and career skills designed to work across **Antigravity**, **Claude Code**, **OpenAI Codex**, **Cursor**, **Gemini CLI**, and any Agent Skills-compatible or Markdown-reading coding agent.

## Included Skills

| Skill | Version | Purpose | Path |
| :--- | :--- | :--- | :--- |
| **Universal UI/UX Design Engineering** | `1.1.0` | Evidence-based UI/UX design engineering, creative web and scroll stories, responsive mobile-first architecture, accessibility (WCAG 2.2 AA), motion engineering, Core Web Vitals, RTL/Arabic localization, and continuous source monitoring. | [`skills/universal-ui-ux/`](skills/universal-ui-ux/SKILL.md) |
| **LinkedIn Recruiter Audit** | `1.0.0` | Recruiter search ranking and 6-second scanning psychology audit for LinkedIn profiles and resumes. | [`skills/linkedin-recruiter-audit/`](skills/linkedin-recruiter-audit/SKILL.md) |

## Quick Installation Across AI Agents

### 1. Antigravity (Global Skills)
```bash
git clone https://github.com/MagdyAbouelnasr/ai-skills.git ~/Work/Personal/ai-skills/abouelnasr-skills
mkdir -p ~/.gemini/config/skills
ln -sfn ~/Work/Personal/ai-skills/abouelnasr-skills/skills/universal-ui-ux ~/.gemini/config/skills/universal-ui-ux
ln -sfn ~/Work/Personal/ai-skills/abouelnasr-skills/skills/linkedin-recruiter-audit ~/.gemini/config/skills/linkedin-recruiter-audit
```

### 2. Claude Code
```bash
mkdir -p ~/.claude/skills
ln -sfn ~/Work/Personal/ai-skills/abouelnasr-skills/skills/universal-ui-ux ~/.claude/skills/universal-ui-ux
ln -sfn ~/Work/Personal/ai-skills/abouelnasr-skills/skills/linkedin-recruiter-audit ~/.claude/skills/linkedin-recruiter-audit
```

### 3. OpenAI Codex
```bash
mkdir -p ~/.codex/skills
ln -sfn ~/Work/Personal/ai-skills/abouelnasr-skills/skills/universal-ui-ux ~/.codex/skills/universal-ui-ux
```

### 4. Cursor
Add a thin rule in `.cursor/rules/universal-ui-ux.mdc` pointing to your local clone of `skills/universal-ui-ux/SKILL.md` and the project's `.agents/design-context.md`. See [`skills/universal-ui-ux/integrations/cursor.md`](skills/universal-ui-ux/integrations/cursor.md).

### 5. Gemini CLI / Any Generic Agent
Reference `skills/universal-ui-ux/AGENTS.md` directly in your workspace instructions or see [`skills/universal-ui-ux/integrations/`](skills/universal-ui-ux/integrations/).

## Single Source of Truth + Project Overrides

1. Keep core skills here (`abouelnasr-skills`) as the single source of truth.
2. In each software project (e.g., Portfolio, Mo-Squared, Mo Grid, Kunuz, Rinzo), add `.agents/design-context.md` created from [`skills/universal-ui-ux/templates/project-design-context.md`](skills/universal-ui-ux/templates/project-design-context.md).
3. Project design contexts override aesthetic choices (palette, typography, component library) without weakening accessibility or security baselines.

## Validation & Maintenance

```bash
# Validate skill integrity, links, metadata, and automated tests
./skills/universal-ui-ux/scripts/validate-skill

# Check registered upstream sources politely (conditional/HEAD requests & GitHub releases)
./skills/universal-ui-ux/scripts/check-sources

# Generate a consolidated status & research report
./skills/universal-ui-ux/scripts/generate-report
```

## License

MIT — see [LICENSE](LICENSE).
