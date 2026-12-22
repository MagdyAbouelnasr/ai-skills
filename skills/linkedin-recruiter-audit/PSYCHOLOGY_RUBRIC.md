# LinkedIn Recruiter & Hiring-Manager Psychology Rubric

Reference consulted during `linkedin-recruiter-audit` Step 2 (Scoring) and Step 3 (Trim & Rewrite). Grounded in LinkedIn Recruiter search mechanics, eye-tracking studies (TheLadders 6–7.4s scan benchmarks), and technical hiring cognitive biases.

## 1. LinkedIn Recruiter Search Card (2–3 Second Gate)

Recruiters triage compact search result cards before ever opening a profile. Only seven fields appear on the card:
1. Profile photo thumbnail
2. Full name
3. **Headline — truncated around characters 60–70** (front-load target title + top 2–3 hard skills here)
4. Current job title and company (heaviest algorithmic weight alongside Headline)
5. Location
6. **Snippet (~100–120 chars)** from the start of About or matched keyword context
7. Spotlights (`Open to Work`, `More likely to respond`, `Recently active`)

Everything else (banner, rest of About, older roles, full skills) is invisible until the card earns a click.

### Algorithmic Ranking Weights
- **Tier 1 (Highest):** Headline keywords, Current & Past standardized Job Titles, Skills exact-match tags (must use LinkedIn autocomplete taxonomy, top 3 pinned skills prioritized, attached to recent roles), `Open to Work` locations/titles, and profile recency/activity.
- **Tier 2 (Contextual/Semantic):** Experience bullet wording (used by LinkedIn Recruiter AI/semantic JD matching) and About summary.
- **Years of Experience Trap:** LinkedIn calculates career span from the earliest start date on Experience; accurate dates prevent accidental seniority filtering.

## 2. Eye-Tracking & Truncation Folds (6–7 Second Gate)

Recruiters do not read linearly; eye-tracking shows an **F-pattern / E-pattern triage**:
- **80% of initial gaze** lands on: Name → Current Title & Company → Previous Title & Company → Dates/Tenure → Education.
- **Truncation Folds (Design for the stricter mobile limit):**

| Section | Max Limit | Desktop Fold | Mobile Fold (Target This) |
| :--- | :--- | :--- | :--- |
| **Headline** | 220 chars | ~120 chars (card: 60–70) | ~60–70 chars |
| **About** | 2,600 chars | ~265–300 chars (~3 lines) | **~140–200 chars (~2–3 lines)** |
| **Experience** | 2,000 chars | ~210–250 chars (~2 lines) | **~140 chars (~2 lines)** |

- Start About with substance on line 1 (zero greeting, zero blank lines—whitespace counts against mobile lines).
- Put a hard proof metric inside the first 150 characters so value registers without requiring a "See more" click.

## 3. Cognitive Biases in Senior Technical Hiring

### Processing Fluency (Clarity = Competence)
The brain subconsciously equates effortless reading with seniority and truth.
- **High fluency:** Short 1-to-2 line bullets (`<= 160 chars`), one idea per bullet, concrete numbers front-loaded, clean visual whitespace.
- **Low fluency (Abandonment trigger):** 4–6 line mega-bullets, dense prose walls, stacked parentheticals, or repeating the entire Experience section verbatim inside About.

### Halo Effect (First Impression Transfers Downward)
Visual and top-card authority colors how every lower bullet is judged.
- Strong anchors: Crisp personal-brand banner clear of the avatar, verified badge, clear niche specialization, published open-source library or recognizable client scale.
- Inverse halo (Horns effect): Typos in portfolio URLs, dead side-project links, duplicated education/title entries, or mismatched dates.

### Risk Aversion (Senior Hiring = De-Risking)
Hiring managers weigh a bad senior hire ~2× more heavily than missing a strong one.
- **De-risking signals:** Standard titles, clear progression, realistic engineering constraints (migrations, race conditions, bundle cuts, tests, accessibility), and active verifiable proof.
- **Risk triggers:** "Everything-stack" salads (claiming mastery of 15 unrelated frameworks), dead links pitched as active products, or unsubstantiated founder/executive hype on an IC profile.

### Engineering Manager "AI-Slop" Detector
Engineering managers scan Experience first and reject prompted-sounding copy immediately:
- **Red flags:** Breathless hype verbs (*spearheaded, revolutionized, seamless, powerhouse, cutting-edge, testament, delve*), symmetric 4-bullet boilerplate across every role, generic task filler (*"collaborated with cross-functional teams to align best practices"*), and zero mention of real bottlenecks or trade-offs.
- **Authentic senior signal:** Direct, slightly dry, concrete engineering language naming the system, constraint, action, and measurable outcome (Google X-Y-Z shape: *achieved X as measured by Y by doing Z*).

## 4. Target Fluency Budgets

| Section | Target Budget | Rule of Thumb |
| :--- | :--- | :--- |
| **Headline** | `120–170 chars` | First 65 chars = Title + core stack; max 3–4 clean segments |
| **About** | `700–1,150 chars` | Hook + proof in first 150 chars; 3–4 short 1-line highlights; never mirror Experience word-for-word |
| **Current Role** | `4–5 bullets`, `<= 165 chars` each | One distinct theme per bullet; total `<= 950 chars` |
| **Prior Roles** | `2–3 bullets`, `<= 150 chars` each | Keep concrete technical wins; cut generic collaboration filler |
| **Skills** | Top 3–5 pinned + linked | Primary stack in slots #1–#5, attached to current and recent roles |
