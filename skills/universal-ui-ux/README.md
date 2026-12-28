# Universal UI/UX Design Engineering (`v1.0.0`)

A standalone, AI-agnostic, framework-independent UI/UX design engineering knowledge base, workflow router, token baseline, automated source monitor, and evaluation suite.

## Why This Skill Exists

AI coding agents routinely produce interfaces with broken mobile responsiveness, tiny touch targets, poor keyboard accessibility, generic "AI slop" styling, and decorative motion that slows users down. This skill encodes:

- A **9-level Decision Hierarchy** prioritizing accessibility, user safety, brand integrity, and Core Web Vitals over aesthetic trends.
- **Evidence-graded UX principles** separating empirical scientific laws from heuristics, engineering rules, and informal guidance.
- **Progressive disclosure** so agents load only the 2–5 modules relevant to the active task.
- **Framework-specific guides** (Angular, React, Next.js, Vue, Svelte, Astro, Native Web, Mobile) and **8 product profiles**.
- **Automated source monitoring** (`scripts/check-sources`) and **skill validation** (`scripts/validate-skill`) with human-reviewed pull requests.

## Directory Layout

- `SKILL.md` / `AGENTS.md` — Entrypoints for Agent Skills-compatible and Markdown-fallback agents
- `sources/` — Machine-readable source registry (`registry.yaml`), Mobbin & AI skills evidence (`evidence.md`), and dated research log
- `references/` — 15 modular domain references (UX laws, psychology, typography, visual design, motion, responsive, mobile UX, a11y, performance, interaction patterns, design systems, brand identity, RTL/Arabic, 2026 trends, anti-patterns)
- `frameworks/` — 8 stack implementation guides (Angular, React, Next.js, Vue, Svelte, Astro, Native Web, Mobile)
- `profiles/` — 8 product archetypes (Portfolio, Marketplace, E-commerce, SaaS, Enterprise, Mobile App, Landing Page, Client Services)
- `workflows/` — 8 repeatable engineering workflows
- `checklists/` — 6 verification checklists
- `templates/` — Project design context, W3C DTCG design/motion tokens, audit report, and design decision record
- `integrations/` — Setup guides for Codex, Claude Code, Cursor, Gemini CLI, Antigravity, and generic agents
- `scripts/` — `validate-skill`, `check-sources`, `research-updates`, `generate-report`
- `tests/` — Skill evaluations (5 benchmarks + objective evaluator), accessibility token tests, and viewport matrix

## Quick Validation

```bash
./scripts/validate-skill
./scripts/generate-report
```
