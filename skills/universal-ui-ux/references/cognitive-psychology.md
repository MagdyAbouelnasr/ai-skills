# Cognitive Psychology & Behavioural Design Principles

> Every principle below follows the 10-point structure and explicitly marks its evidence tier (**Empirical Psychology Effect** vs **Usability Heuristic** vs **Design Principle**).

---

## 1. Cognitive Load (Intrinsic, Extraneous, Germane) — `[Empirical Psychology Framework]`
- **Definition:** Total working-memory effort required to use an interface: *Intrinsic* (inherent task complexity), *Extraneous* (poor layout, jargon, clutter), *Germane* (learning the domain model). Good UX minimizes **extraneous** load.
- **Evidence & References:** John Sweller (1988, *Cognitive Science*); NN/g cognitive load studies.
- **When to use:** Information architecture, onboarding, forms, dense enterprise dashboards, checkout.
- **When NOT to use:** Over-simplifying expert interfaces until critical decision data is hidden (creates split-attention load).
- **Practical examples:** Replacing 14 form fields with 6–8 essential fields (Baymard); removing competing hero animations; clear typographic hierarchy.
- **Common mistakes:** Showing every secondary filter, tooltip, and KPI simultaneously on first load.
- **Mobile considerations:** Small viewports amplify extraneous load; show one primary task per screen.
- **Accessibility considerations:** Reduces friction for users with ADHD, dyslexia, fatigue, and screen-magnifier users.
- **Implementation guidance:** Audit every element on screen — if it does not aid the active user goal, remove or progressively disclose it.
- **Validation methods:** Task completion time, error rates, NASA-TLX or SEQ (Single Ease Question) post-task scores.

## 2. Progressive Disclosure — `[Usability Heuristic / IA Pattern]`
- **Definition:** Defer secondary, advanced, or rarely used options to secondary screens, accordions, drawers, or popovers so initial screens stay focused.
- **Evidence & References:** IBM / NN/g longitudinal usability studies (1995–2026).
- **When to use:** Advanced search filters, optional address line 2 / company name fields, power-user settings, case-study deep dives.
- **When NOT to use:** Hiding mandatory fields, critical pricing/fees, or core primary actions behind collapsed accordions.
- **Practical examples:** "Add Address Line 2 (optional)" link in checkout; summary project cards linking to full architecture case studies; Linear-style contextual toolbars.
- **Common mistakes:** Nesting disclosures 3+ levels deep ("Russian doll UI"). Limit to 1–2 disclosure layers.
- **Mobile considerations:** Pair with native `<details>/<summary>`, accordions, and bottom sheets.
- **Accessibility considerations:** Use `aria-expanded` and `aria-controls` on disclosure triggers; never hide content purely via `opacity: 0` while leaving it focusable.
- **Implementation guidance:** Keep the 80% common path visible at level 0; expose the 20% edge path cleanly at level 1.
- **Validation methods:** Click depth telemetry and findability testing.

## 3. Recognition Rather Than Recall — `[Empirical Memory Principle / Heuristic]`
- **Definition:** Recognizing a familiar option or cue in context requires far less mental effort than retrieving commands or codes from memory.
- **Evidence & References:** Tulving & Watkins memory studies; Nielsen Heuristic #6.
- **When to use:** Search history / recent items, visible field labels (never placeholder-only!), inline syntax hints, saved filters, contextual shortcut badges.
- **When NOT to use:** High-security confirmation prompts where deliberate recall prevents accidental destruction (e.g., typing repository name to delete a production database).
- **Practical examples:** Command palettes showing recent pages & shortcut hints; persistent labels above inputs; showing formatted currency & applied filters as visible chips.
- **Common mistakes:** Using `placeholder` text as the only label (disappears the second the user starts typing!).
- **Mobile considerations:** Show visible persistent `<label>` elements and recent search chips to minimize mobile typing.
- **Accessibility considerations:** Persistent `<label for>` elements are mandatory for WCAG 3.3.2 and screen reader clarity.
- **Implementation guidance:** Persist active filter chips, last-visited items, and explicit labels everywhere.
- **Validation methods:** Form error rate & abandonment tracking; accessibility audits for missing labels.

## 4. Mental Models — `[Cognitive Science Concept]`
- **Definition:** A user's internal belief about how a system works, formed from prior experience with similar tools and the physical world.
- **Evidence & References:** Kenneth Craik (1943); Don Norman (*The Design of Everyday Things*, 1988/2013).
- **When to use:** Naming navigation categories, designing undo/draft saving, permissions, shopping carts, and multi-step approval workflows.
- **When NOT to use:** Assuming engineering/database schema terminology matches end-user mental models (e.g., exposing "Entity UUID" instead of "Order #1042").
- **Practical examples:** Showing explicit "Draft saved" vs "Published" status; mapping arbitration/order stages to the real-world steps users know.
- **Common mistakes:** Designing UI around backend microservice boundaries instead of user tasks (Conway's Law leaking into UX).
- **Mobile considerations:** Align gestures with OS mental models (bottom sheet drags down to dismiss).
- **Accessibility considerations:** Consistent landmarks and real-world labels help assistive-tech users build an accurate spatial map.
- **Implementation guidance:** Run terminology checks with domain users; align copy and navigation with user tasks, not database tables.
- **Validation methods:** Open/closed card sorting, think-aloud usability sessions.

## 5. Choice Architecture & Visual Hierarchy — `[Behavioural Economics / Design Principle]`
- **Definition:** *Choice architecture* shapes decisions through defaults, framing, and option ordering; *Visual hierarchy* uses size, weight, contrast, spacing, and position to direct eye scanning order.
- **Evidence & References:** Thaler & Sunstein (2008); eye-tracking F-pattern & layer-cake scanning research (NN/g).
- **When to use:** Pricing plans, onboarding defaults, hero sections, dashboards, email/notification preferences.
- **When NOT to use:** Deceptive dark patterns (pre-checked upsells, hidden unsubscribe links, confirmshaming) — strictly forbidden under Decision Hierarchy #1 (User Safety).
- **Practical examples:** Clear visual distinction between 1 primary button (filled), 1 secondary button (bordered), and tertiary links; highlighting "Recommended" tier honestly.
- **Common mistakes:** Five equally loud solid buttons on one screen ("if everything is bold, nothing is bold").
- **Mobile considerations:** Above-the-fold hierarchy on `375×812` must show value proposition + primary CTA without pushing buttons below fold.
- **Accessibility considerations:** Visual heading sizes must align with semantic `<h1>`–`<h6>` order; never skip heading levels randomly.
- **Implementation guidance:** Establish a 3-tier visual emphasis scale (Primary / Secondary / Muted) and verify with the squint test.
- **Validation methods:** 5-second visual hierarchy recall test; conversion & task-start tracking.

## 6. Von Restorff Effect (Isolation Effect) — `[Empirical Psychology Effect]`
- **Definition:** When multiple similar objects are presented, the one that differs visually is most likely to be remembered and noticed first.
- **Evidence & References:** Hedwig von Restorff (1933), *Psychologische Forschung*.
- **When to use:** Distinguishing the single primary CTA, highlighting active nav states, surfacing critical alerts, flagging the recommended plan.
- **When NOT to use:** Styling multiple competing banners/badges with high-contrast colours simultaneously (destroys isolation and induces banner blindness).
- **Practical examples:** Neutral warm architectural palette (`#f6f5f1` / `#141518`) with one restrained teal accent (`#0f766e`) reserved for key status and interactive focus.
- **Common mistakes:** Decorating every card with rainbow badges, glowing borders, and pulsing dots.
- **Mobile considerations:** Ensure the isolated primary CTA fits comfortably in thumb reach and maintains `>= 4.5:1` contrast.
- **Accessibility considerations:** Never rely on hue alone for isolation — pair colour with shape, weight, border, or text badge ("Current", "Recommended").
- **Implementation guidance:** Reserve your brand accent token strictly for primary actions, active states, and key semantic emphasis.
- **Validation methods:** First-click heatmaps and contrast verification.

## 7. Serial Position Effect (Primacy & Recency) — `[Empirical Psychology Effect]`
- **Definition:** Users best remember the **first** (primacy) and **last** (recency) items in a sequence, and least remember the middle.
- **Evidence & References:** Hermann Ebbinghaus (1885); Murdock (1962).
- **When to use:** Ordering navigation bars, mobile bottom tab bars, bullet lists, and case-study highlights.
- **When NOT to use:** Reordering chronological timelines, alphabetical lists, or numerical tables where logical order matters more.
- **Practical examples:** Putting Home/Work first and Contact/Profile last in nav bars; placing the strongest proof metric first in resume/portfolio bullets.
- **Common mistakes:** Burying the primary conversion destination (Contact / Checkout / Search) in the middle of a 7-item bar.
- **Mobile considerations:** Place core destinations at the far-left and far-right of mobile bottom tabs.
- **Accessibility considerations:** Tab order must follow the same logical visual sequence (`DOM order = visual order`).
- **Implementation guidance:** Place high-priority anchors at positions `0` and `n-1`.
- **Validation methods:** Recall tests and navigation click distribution analytics.

## 8. Peak-End Rule — `[Empirical Psychology Effect]`
- **Definition:** People judge an experience primarily by how they felt at its most intense point (**peak**, positive or negative) and at its **end**, rather than the mathematical average of every moment.
- **Evidence & References:** Daniel Kahneman et al. (1993, *Psychological Science*).
- **When to use:** Checkout confirmation screens, onboarding completion, error recovery flows, empty-to-first-success moments.
- **When NOT to use:** Excusing broken mid-flow usability with celebratory confetti at the end — a severe mid-flow error becomes a *negative peak* that dominates memory!
- **Practical examples:** Clear order receipt with instant next steps & guest-to-account upgrade (Baymard); graceful error recovery that preserves typed form data instead of wiping the form.
- **Common mistakes:** Wiping a 10-field form on validation failure (massive negative peak); dead-end "Success" toast with no next action.
- **Mobile considerations:** Preserve input state across accidental reloads/backgrounding; confirm completion clearly without blocking navigation.
- **Accessibility considerations:** Announce completion via `aria-live` and move focus cleanly to confirmation heading (`tabindex="-1"`).
- **Implementation guidance:** Audit both highest-friction points (negative peaks) and completion screens (ends) in every flow.
- **Validation methods:** Post-task CSAT/CES surveys and rage-click/drop-off funnel telemetry.

## 9. Zeigarnik Effect & Goal-Gradient Effect — `[Empirical Psychology Effects]`
- **Zeigarnik Effect:** People remember incomplete or interrupted tasks better than completed ones (Bluma Zeigarnik, 1927).
- **Goal-Gradient Effect:** Effort and motivation accelerate as users perceive they are getting closer to a goal (Clark Hull, 1932; Kivetz et al., 2006).
- **When to use:** Multi-step onboarding checklists, profile completeness indicators, checkout steppers ("Step 2 of 3"), draft resume prompts.
- **When NOT to use:** Nagging users with artificial red notification badges for marketing tasks they never opted into (dark pattern).
- **Practical examples:** Showing "Step 2 of 3: Payment" with step 1 already checked off; LinkedIn/account setup checklists pre-seeded with completed account creation.
- **Common mistakes:** Showing 12 daunting ungrouped steps up front or using dishonest progress bars that stall at 99%.
- **Mobile considerations:** Compact top stepper (`Step 2 of 3`) rather than wide multi-label horizontal tracks that wrap on `320px`.
- **Accessibility considerations:** Use semantic `<ol>` with `aria-current="step"` and native `<progress>` or `role="progressbar"` with `aria-valuenow`.
- **Implementation guidance:** Reflect *real* remaining work accurately; preserve partial progress automatically.
- **Validation methods:** Step-by-step funnel completion rates.

## 10. Aesthetic-Usability Effect — `[Empirical UX Finding]`
- **Definition:** Users perceive aesthetically coherent, refined interfaces as easier to use and more trustworthy, and are mildly more tolerant of minor friction — **up to a point** (severe usability failure breaks trust immediately).
- **Evidence & References:** Kurosu & Kashimura (1995); Tractinsky (1997); NN/g verification (2017).
- **When to use:** Polishing typographic rhythm, alignment, spacing consistency, and brand cohesion *after* functional correctness and accessibility are solid.
- **When NOT to use:** Masking broken flows, slow performance, or low contrast behind flashy visuals (Decision Hierarchy puts Accessibility & Usability strictly above Aesthetics).
- **Practical examples:** Crisp optical alignment, consistent border radii, clean editorial whitespace, zero clipped text at `320px`–`1920px`.
- **Common mistakes:** Mistaking visual ornament (glassmorphism, neon blobs) for aesthetic quality — clarity and proportion outperform ornament.
- **Mobile & Accessibility considerations:** Visual polish must survive `200%` text zoom, dark/high-contrast modes, and narrow viewports.
- **Validation methods:** First-impression credibility tests combined with objective usability task completion.

## 11. Selective Attention & Change Blindness — `[Empirical Perception Effects]`
- **Definition:** Users focus intensely on the region relevant to their active goal (*selective attention*) and frequently miss changes occurring outside their focus or during page reloads (*change blindness*).
- **Evidence & References:** Simons & Chabris (1999); Rensink et al. (1997); NN/g banner-blindness & inline-feedback studies.
- **When to use:** Placing validation messages directly next to the offending field, showing confirmation feedback near the clicked control, animating state transitions smoothly in context rather than teleporting elements.
- **When NOT to use:** Flashing or aggressively animating peripheral elements to "grab attention" (causes annoyance and violates WCAG 2.3.1 / reduced motion).
- **Practical examples:** Inline "Copied!" morph inside the Copy button itself rather than a distant top-right toast; inline field errors directly below the input.
- **Common mistakes:** Putting a global form error banner at the top of a long mobile page while the user is scrolled to the Submit button at the bottom.
- **Mobile considerations:** On small viewports, distant toasts or top banners are completely off-screen — anchor feedback near the trigger or bottom safe area.
- **Accessibility considerations:** Pair visual proximity with `aria-live="polite"` / `role="alert"` and programmatic focus movement on form submission errors.
- **Implementation guidance:** Place feedback where the user's eye already is; scroll/focus to the first error on failed submit.
- **Validation methods:** Eye-tracking or session-replay inspection of whether users notice feedback on first try.
