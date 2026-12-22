# Product Profile — Senior Engineering / Design Portfolio

- **Primary Users:** Recruiters (6-second scan), hiring managers, staff/principal interviewers, prospective clients.
- **Core Goal:** Communicate role positioning, proof of production impact, and direct contact/resume access within 6 seconds on both mobile and desktop.
- **Must-Have Patterns:**
  - Single-row compact sticky header with instant Resume CTA and accessible mobile drawer (`< lg`).
  - Above-the-fold clarity on `375×812` and `1280×800`: Name, Role/Specialty, concise value proposition, 1 primary + 1 secondary CTA, verified proof metrics (`tabular-nums`).
  - Scannable project showcase linking to structured case studies (Challenge, Context, Architecture, Technical Decisions, Constraints, Verified Outcome).
  - Distinctive personal visual anchor (e.g., bespoke 3D studio render, crisp editorial typography) that loads fast (`LCP <= 2.5s`) without decorative canvas loops.
- **Avoid:** Heavy WebGL/particle backgrounds, fake skill progress bars ("95% Angular"), forced chat-only navigation, complex SaaS chrome (`Cmd+K`, filters) when there are only 4–6 projects, or unverified metrics.
