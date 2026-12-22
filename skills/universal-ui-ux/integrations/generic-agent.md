# Integration Guide — Any Generic AI Coding Agent

For agents that do not support the Agent Skills specification natively (e.g., Windsurf, Aider, custom LLM pipelines, CI review bots):

1. Clone `abouelnasr-skills` locally or pin it as a read-only Git submodule.
2. Provide [`../AGENTS.md`](../AGENTS.md) and the project's `.agents/design-context.md` as system/workspace context.
3. Instruct the agent to read **only** the 2–5 relevant files from `references/`, `frameworks/`, `profiles/`, `workflows/`, and `checklists/` rather than stuffing the entire directory into context.
4. Run the project's lint, build, and Playwright verification suite against `tests/visual-regression/viewport-matrix.json`.
