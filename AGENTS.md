# Repository Instructions — `abouelnasr-skills`

## Governance Rules

1. **Single source of truth:** Each skill lives under `skills/<skill-name>/` and adheres to the portable Agent Skills specification (`SKILL.md` frontmatter + progressive-disclosure references).
2. **Progressive loading:** Keep every `SKILL.md` concise (< 220 lines). Route agents to specific reference, framework, profile, workflow, or checklist files based on task scope rather than loading the entire knowledge base into every turn.
3. **Verifiable claims only:** Never invent research citations, GitHub statistics, benchmark results, or test outcomes. Stamp every research update with an ISO date (`YYYY-MM-DD`), distinguish empirical research from heuristics/rules, and explicitly note paywalled or unverified sources.
4. **Security boundary:** Never execute arbitrary scripts fetched from external websites or third-party repositories. Source monitoring scripts perform read-only HTTP metadata checks and generate proposed diffs for human review.
5. **No unreviewed merges to core principles:** Scheduled workflows open pull requests or artifacts for review; never auto-merge changes to `SKILL.md`, `references/`, or decision hierarchies.
6. **Validation gate:** Run `./skills/universal-ui-ux/scripts/validate-skill` before committing any edit.
