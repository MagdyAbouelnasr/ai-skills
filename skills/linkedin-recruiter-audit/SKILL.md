---
name: linkedin-recruiter-audit
description: Audit, trim, and rewrite LinkedIn profiles for recruiter search ranking and 6-second scanning psychology. Use when reviewing a LinkedIn profile, cutting verbosity, optimizing Headline/About/Experience above the fold, or testing recruiter and engineering-manager conversion.
---

Review and rewrite LinkedIn profiles by simulating the two real readers who control interview conversion: the **Tech Recruiter** running LinkedIn Recruiter search triage (2–3s card scan + 6s profile scan) and the **Hiring Manager** checking technical authenticity and risk.

Consult [`PSYCHOLOGY_RUBRIC.md`](PSYCHOLOGY_RUBRIC.md) before scoring a profile for exact character folds, cognitive-bias mechanics, and LinkedIn Recruiter ranking weights.

## Workflow

Execute these four steps in order. Complete every check in each step before advancing.

### 1. Capture the Full Live Profile
Read the complete profile text and metadata (via browser/DevTools, PDF export, or pasted copy): Top card (Headline, Location, Open to Work settings, Verification, Banner), Contact info URLs, About, Featured, every Experience entry (title, dates, work mode, bullets, attached media), Education, Certifications, Projects, and Skills order + role attachments.
- **Done when:** Every section is recorded verbatim, with exact character counts for Headline, About, and each Experience description, plus any dead links, stale tech, or duplicated entries flagged.

### 2. Score Against the Four Psychological Gates
Grade every section against [`PSYCHOLOGY_RUBRIC.md`](PSYCHOLOGY_RUBRIC.md) using four lenses:
- **Search Card & Ranking:** First 65 chars of Headline, standard job titles, top-3 pinned Skills attached to recent roles, Open to Work target locations/titles, and semantic keyword placement.
- **Fold & F-Pattern Fluency:** First 140–200 chars of About (mobile fold) and first 140–210 chars of the current Experience role carry the hook and hard proof without blank leading lines.
- **Cognitive Load & Anti-Verbosity:** Every bullet does **one job** in <= 160 chars (1–2 lines). Flag mega-bullets (> 200 chars), About/Experience duplication, filler verbs, and "everything-stack" keyword salads.
- **Hiring-Manager De-Risking:** Authentic engineering voice (concrete scope, metrics, constraints), consistent dates across resume and LinkedIn, working Featured/Contact links, and zero dead side projects presented as active.
- **Done when:** Every failing section has a concrete diagnosis citing the exact gate and character/structure defect.

### 3. Trim & Rewrite to Hard Fluency Budgets
Rewrite each failing section using verified facts only (never invent metrics, titles, or skills):
- **Headline (`<= 170 chars`):** `[Target Senior Title] | [Core Stack in first 65 chars] | [1–2 Proof/Niche Anchors] | [Remote/Region]` — crisp, scannable, max 3–4 pipe segments.
- **About (`700–1,150 chars`):**
  - Lines 1–2 (`<= 160 chars`): Role + core stack + sharpest single proof metric (survives mobile fold cleanly).
  - 3–4 short single-line highlight bullets (each `<= 135 chars`, highlighting trajectory/themes rather than copy-pasting Experience verbatim).
  - 1 concise stack line + 1 concise availability/contact line.
- **Experience:**
  - Current role: 4–5 single-idea bullets, each `<= 165 chars` (total `<= 950 chars`). Lead each bullet with concrete scope or outcome, followed by tech/metric.
  - Previous roles: 2–3 tight bullets, each `<= 150 chars`. Cut generic collaboration/code-review filler.
  - Use plain text bullets (`•`); omit raw Markdown syntax (`**`, `` ` ``) that renders literally on LinkedIn.
- **Skills & Projects:** Pin top 3–5 core hard skills to positions #1–#5 and attach them to the most recent relevant roles. Put live, verifiable flagship proof ahead of archived experiments.
- **Done when:** Every rewritten section fits inside its character budget, passes the 140-char mobile fold test, contains zero duplicated mega-paragraphs, and introduces zero unverified claims.

### 4. Apply, Verify Live, and Report
When editing directly in the browser, save each section with **Notify network = Off**, then reload the live profile and verify rendered titles, truncation folds, links, and top skills (plus a visual check if banner/photo changed).
- **Done when:** Live DOM matches the rewritten copy with zero concatenation bugs, zero broken links, and every optional/destructive cleanup (e.g., removing an old side project or aligning date discrepancies) explicitly surfaced to the user.
