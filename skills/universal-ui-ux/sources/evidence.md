# Research Evidence, Mobbin Evaluation & AI Design Skills Comparison

**Research Date:** `2026-12-22`  
**Methodology:** Measured repository statistics were queried live via GitHub API (`gh api`) on `2026-12-22`. Qualitative evaluations distinguish measured adoption from practitioner opinion and explicitly flag paid/paywalled platforms and unverified repositories.

---

## 1. Mobbin & Pattern Library Evaluation

### Why Study Flows Instead of Single Screens
Single-screen galleries (Dribbble, Awwwards) optimize for static visual novelty and frequently omit error states, empty states, loading latency, form validation, and mobile keyboard collisions. Production UI engineering requires studying **complete multi-step flows** (onboarding, checkout, search/filter, permission prompts, destructive confirmation, recovery).

### Comparative Matrix

| Platform | Primary Strength | Access Model | Best Use Case | Caution / Limitation |
| :--- | :--- | :--- | :--- | :--- |
| **Mobbin** (`mobbin.com`) | Largest indexed library of real iOS, Android, and Web production flows; supports flow trees, component filtering, Figma export, and MCP integration | Freemium (free tier limited; paid Pro required for full flows/search) | Benchmarking mobile booking, marketplace, SaaS onboarding, checkout, and bottom-sheet patterns | Paid subscription needed for serious flow exploration; do not copy consumer-app chrome into B2B/portfolio contexts |
| **Refero** (`refero.design`) | Strong web SaaS & marketing-site pattern indexing by UX pattern (pricing, empty states, settings) | Freemium / Paid (historically offered one-time/annual tiers) | Rapid web SaaS & landing-page structural benchmarking | Smaller mobile flow depth than Mobbin |
| **Page Flows** (`pageflows.com`) | Annotated **video recordings** of real user journeys | Paid subscription | Studying transitions, loading states, and micro-interaction pacing | Paywalled; slower to skim than static flow trees |
| **UI Sources** (`uisources.com`) | Mobile micro-interaction video clips | Paid / Limited free | Micro-interaction and gesture reference | Narrower web/enterprise coverage |
| **Awwwards / Godly / Land-book / Lapa Ninja** | Visual art direction, typography, landing-page editorial craft | Free browsing | Brand moodboarding and typography/layout rhythm for marketing & portfolios | **High bias toward visual showpieces** — frequently fail WCAG AA, mobile touch ergonomics, and Core Web Vitals (`INP`/`LCP`) |

### Verdict on Mobbin for This System & Future Products
- **For the Personal Portfolio (`portfolio`):** **Low ROI — do not pay for Mobbin just for a portfolio.** Senior engineering portfolios win on clarity, typographic hierarchy, fast proof of work, and mobile ergonomics — not consumer-app flow patterns. Free web references + Playwright/accessibility verification are superior.
- **For Future Products (Kunuz, Rinzo, Mo-Squared, Mo Grid, Marketplaces, Booking Apps):** **High ROI (Recommend adopting Mobbin Free first, upgrade to Pro only during active product discovery sprints).** Mobbin excels when designing multi-step authentication, mobile bottom sheets, filters, checkout, and account settings where real production edge cases matter.

---

## 2. Verified Comparison of Existing AI Design Skills & Repositories

All GitHub metrics below were measured live via `gh api` on **`2026-12-22`**.

| Repository | Measured Stars | Measured Forks | License | Last Push (UTC) | Framework Independence | Accessibility & Perf Depth | Security / Hygiene Notes | Verdict |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| `anthropics/skills` | 210,860 | 24,611 | Custom / Mixed | `2026-12-22` | High (`SKILL.md` standard) | Broad skill showcase including frontend design principles | Official vendor repo; review individual skill licenses before copying | **Adopt pattern** (canonical progressive-disclosure `SKILL.md` format) |
| `nextlevelbuilder/ui-ux-pro-max-skill` | 167,111 | 17,488 | MIT | `2026-12-22` | High (multi-stack CSV/BM25 lookup) | Moderate — strong palette/typography/style presets, shallower WCAG 2.2 / CWV engineering verification | **Contains executable Python CLI (`ui-ux-pro-max-cli`).** Audit scripts before running; style-database lookup can encourage formulaic templates if brand context is missing | **Learn from, do not blindly install** (we use cleaner local project design contexts without external CLI bloat) |
| `abi/screenshot-to-code` | 81,898 | 10,008 | MIT | `2026-11-15` | Multi-output (HTML/Tailwind/React/Vue) | Low — prioritizes visual pixel fidelity over semantic HTML, keyboard navigation, and responsive adaptation | Standalone web app/tool, not a lightweight agent skill | **Reference workflow only** (see `workflows/image-to-code.md` for semantic translation) |
| `emilkowalski/skills` | 67,412 | 4,110 | MIT | `2026-12-17` | Medium-High (CSS + React/Motion bias) | Strong motion craft, easing curves, `prefers-reduced-motion`, interruptibility | Official practitioner repo (`82d613b20ae1`); pure Markdown instructions, zero risky scripts | **High-value reference** for motion engineering (`references/motion.md`) |
| `vercel-labs/agent-skills` | 36,229 | 3,187 | Unspecified SPDX | `2026-12-11` | Medium (strong React/Next.js bias) | Strong web performance & React best practices | Official Vercel repo (`18e8440f8e9e`); verify license before redistributing verbatim | **High-value reference** for React/Next.js & CWV rules |
| `agentskills/agentskills` | 28,356 | 2,128 | Apache-2.0 | `2026-11-04` | 100% Agnostic | Specification standard for cross-agent skill portability | Official open spec (`83021e2be457`) | **Adopted** as our structural foundation |
| `figma/mcp-server-guide` | 2,651 | 253 | Check repo | `2026-12-17` | High (MCP protocol) | Bridges live Figma tokens/frames directly to agents | Official Figma guide; requires authenticated Figma MCP server | **Recommended** when working from Figma source files |
| `vercel-labs/web-interface-guidelines` | 1,515 | 101 | MIT | `2026-10-05` | High (pure web UI checklist) | Very strong micro-details (focus, forms, hit targets, touch, typography, animation) | Concise, high signal-to-noise Markdown checklist | **High-value reference** for audit checklists |
| *"BrandKit" / ad-hoc design-extraction repos* | **Unverified** | **Unverified** | Unknown | Unknown | Varies | No single canonical official GitHub repository identified on `2026-12-22` (`gh search repos` returned no official match) | Never install lookalike repos assuming official provenance | **Do not rely on lookalikes** — built native `workflows/brand-extraction.md` & `design-extraction.md` |

### Key Takeaway: Why Build `universal-ui-ux`?
Existing AI design skills fracture across silos: `emilkowalski/skills` masters motion (with React skew), `vercel-labs` excels on Next.js/React checklists, and `ui-ux-pro-max` focuses on style lookup databases via Python scripts. None combine **Angular + React + Vue + Svelte + Mobile**, **WCAG 2.2 AA**, **RTL/Arabic bidirectional engineering**, **scientific vs heuristic evidence grading**, **brand-preserving `.agents/design-context.md` overrides**, and **automated source monitoring** in one zero-bloat, portable repository.
