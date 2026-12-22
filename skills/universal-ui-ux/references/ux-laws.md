# UX Laws, Heuristics & Engineering Principles

> **Epistemic Hygiene Rule:** Never present every named UX principle as a scientifically proven natural law. Every entry below is explicitly graded into one of four evidence tiers:
> 1. **Empirical Law** — Replicated quantitative human-factors / psychophysics model.
> 2. **Empirical Psychology Effect** — Replicated behavioural / memory effect with contextual bounds.
> 3. **Usability Heuristic** — Practitioner-validated evaluation guideline (not a mathematical law).
> 4. **Engineering / Design Rule** — Pragmatic systems principle or aphorism.

---

## 1. Fitts's Law — `[Empirical Law]`
- **Definition:** Movement time to acquire a target increases logarithmically with distance and decreases with target width: `MT = a + b * log2(2D / W)`.
- **Evidence & References:** Paul Fitts (1954), *Journal of Experimental Psychology*; MacKenzie (1992) HCI adaptation; Apple HIG (`44pt`), Material 3 (`48dp`), WCAG 2.2 SC 2.5.8 (`24px` min) / SC 2.5.5 (`44px`).
- **When to use:** Sizing primary CTAs, touch targets, navigation bars, edge-pinned controls, and mobile bottom actions.
- **When NOT to use:** Making destructive actions ("Delete account") huge or directly adjacent to safe confirm buttons — accidental activation risk increases.
- **Practical examples:** `44×44px` minimum mobile buttons; full-width stacked primary CTA on `320px` screens; placing menu close button near thumb reach.
- **Common mistakes:** `16px` bare inline icon links; packing tiny pagination numbers 2px apart; ignoring hit-slop padding.
- **Mobile considerations:** Thumb reach arcs favor bottom-center and lower corners; avoid critical frequent controls in top-left corner on large phones.
- **Accessibility considerations:** Essential for motor impairments, tremor, and switch/pointer users (WCAG 2.2 SC 2.5.8 & 2.5.5).
- **Implementation guidance:** Use `min-h-11 min-w-11` (`44px`) or invisible expanded hit regions (`::after` pseudo-element) while preserving compact visual rhythm.
- **Validation methods:** Automated Playwright bounding-box assertions across interactive elements (`w >= 44 && h >= 44` for touch, `>= 24` strict floor).

## 2. Hick's Law (Hick–Hyman Law) — `[Empirical Law]`
- **Definition:** Reaction time increases logarithmically with the number and complexity of equiprobable choices (`RT = a + b * log2(n + 1)`).
- **Evidence & References:** William Edmund Hick (1952); Ray Hyman (1953); NN/g navigation research.
- **When to use:** Onboarding flows, primary navigation menus, pricing tiers, form step scoping, action toolbars.
- **When NOT to use:** Familiar browsable catalogs (country pickers, alphabetical directories, e-commerce categories) where users scan by recognition rather than choosing blindly — over-nesting into deep submenus hurts more than a scannable flat list.
- **Practical examples:** 4–6 top-level nav links; 1 primary + 1 secondary CTA in hero sections; progressive disclosure for advanced filters.
- **Common mistakes:** Hiding core actions inside 3 nested hamburger menus just to hit an arbitrary "max 3 items" myth.
- **Mobile considerations:** Limit bottom tab bars to 3–5 destinations; move secondary actions into overflow sheets.
- **Accessibility considerations:** Fewer simultaneous focus stops reduce keyboard tabbing fatigue and cognitive load for neurodivergent users.
- **Implementation guidance:** Visually highlight the recommended default action; group secondary actions behind clear disclosure toggles.
- **Validation methods:** Time-to-first-click tests, tree testing, and funnel drop-off analytics.

## 3. Jakob's Law — `[Usability Heuristic]`
- **Definition:** Users spend most of their time on other products, so they prefer interfaces that work the same way as familiar conventions.
- **Evidence & References:** Jakob Nielsen (2000), Nielsen Norman Group; mental-model transfer studies.
- **When to use:** Navigation placement, shopping carts, search bars, command palettes (`Cmd/Ctrl+K`), form controls, modal close (`Escape`, top-right `X`).
- **When NOT to use:** When an existing convention is genuinely broken for a specialized domain (e.g., spatial CAD canvas or novel creative tool) and the learning payoff justifies onboarding.
- **Practical examples:** Logo top-left returns Home; Escape closes modals/drawers; underlined/distinguishable links; standard date/currency inputs.
- **Common mistakes:** Inventing custom scroll hijacking, non-standard swipe physics, or mystery-meat icons without labels.
- **Mobile considerations:** Respect native iOS/Android platform expectations (pull-to-refresh, swipe-to-dismiss sheets, system share sheet).
- **Accessibility considerations:** Standard HTML semantics (`<button>`, `<a href>`, `<dialog>`) match screen reader users' established keyboard mental models.
- **Implementation guidance:** Use native elements and WAI-ARIA Authoring Practices keyboard bindings before inventing custom gestures.
- **Validation methods:** First-click usability tests and unmoderated task completion with first-time users.

## 4. Miller's Law (Working Memory Chunking) — `[Empirical Psychology Effect — Commonly Misquoted]`
- **Definition:** Human working memory holds roughly `7 ± 2` chunks (more recent cognitive research by Cowan 2001 narrows pure short-term capacity to ~`4 ± 1` chunks).
- **Evidence & References:** George A. Miller (1956), *Psychological Review*; Nelson Cowan (2001), *Behavioral and Brain Sciences*.
- **When to use:** Chunking phone/card numbers, grouping settings into labeled sections, breaking long forms into logical steps, limiting dashboard KPI cards per row.
- **When NOT to use:** Treating "7" as a rigid limit for menus or lists — visible UI is *external memory* (recognition), not pure recall.
- **Practical examples:** Formatting `4111 1111 1111 1111`; grouping 12 settings into 3 named cards of 4; 3–4 hero proof metrics.
- **Common mistakes:** Using Miller's Law to justify hiding valid navigation options behind vague "More" dropdowns.
- **Mobile considerations:** Vertical screens show fewer chunks simultaneously — keep card headers scannable and self-contained.
- **Accessibility considerations:** Clear headings (`h2`/`h3`), landmarks, and `<fieldset><legend>` chunk content for screen reader navigation.
- **Implementation guidance:** Group related items with consistent spacing and clear labels (`gap`, `<section>`, `<dl>`).
- **Validation methods:** 5-second comprehension tests and card sorting.

## 5. Doherty Threshold — `[Empirical Productivity Benchmark]`
- **Definition:** Productivity and engagement stay high when system feedback occurs within `<= 400ms`; `<= 100ms` feels instantaneous.
- **Evidence & References:** Walter J. Doherty & Ahrvind J. Thadani (1982, IBM Systems Journal); Jakob Nielsen response-time limits (`0.1s`, `1.0s`, `10s`); Core Web Vitals `INP <= 200ms`.
- **When to use:** Every click, tap, filter change, search keystroke, route transition, and form submission.
- **When NOT to use:** Faking instant success for irreversible financial/destructive mutations before server confirmation (use clear pending states instead).
- **Practical examples:** Immediate press feedback (`<50ms`), skeleton loaders after `150–300ms` delay, optimistic bookmark toggles with rollback, prefetching routes on hover/intent.
- **Common mistakes:** Zero visual response on button click while awaiting a 1.5s API call (causes rage-clicking and duplicate submissions).
- **Mobile considerations:** Mobile networks have higher RTT; combine local optimistic feedback, request deduplication, and `touch-action: manipulation` (eliminating tap delay).
- **Accessibility considerations:** Announce async state transitions via `aria-live="polite"` and `aria-busy="true"` so screen reader users perceive progress.
- **Implementation guidance:** Measure real `INP` (target `<= 200ms`); yield long main-thread tasks; debounce search without blocking input echo.
- **Validation methods:** Web Vitals RUM (`INP`), Chrome DevTools Performance traces, throttled 4G Playwright runs.

## 6. Gestalt Grouping Principles — `[Empirical Perception Principles]`
Covers **Law of Proximity**, **Law of Similarity**, **Law of Common Region**, **Law of Uniform Connectedness**, and **Law of Prägnanz (Simplicity)**.
- **Definition:** Human visual perception automatically groups elements that are close (Proximity), share visual traits (Similarity), sit inside a shared boundary (Common Region), are visually linked (Uniform Connectedness), and prefers the simplest coherent interpretation (Prägnanz).
- **Evidence & References:** Max Wertheimer (1923), Kurt Koffka, Wolfgang Köhler; Palmer & Rock (1994) on Common Region & Uniform Connectedness.
- **When to use:** Replacing cluttered card borders with deliberate whitespace (Proximity), styling primary vs secondary actions consistently (Similarity), scoping form sections/cards (Common Region), stepper/timeline connectors (Uniform Connectedness).
- **When NOT to use:** Wrapping every single element in nested bordered boxes ("card-inside-card-inside-card" noise) or using colour *alone* for Similarity (fails colour-blind users).
- **Practical examples:** Spacing between form label and its input (`6–8px`) strictly smaller than spacing between separate fields (`16–24px`); connecting multi-step checkout stages with a horizontal track.
- **Common mistakes:** Equal margins above and below headings (destroys proximity pairing between heading and its paragraph).
- **Mobile considerations:** Tight mobile viewports reduce available whitespace — rely on subtle dividers (`1px` hairline) or Common Region backgrounds instead of heavy shadows.
- **Accessibility considerations:** Visual grouping must match DOM and ARIA structure (`<label for>`, `<fieldset>`, `aria-labelledby`) so assistive tech perceives the same hierarchy.
- **Implementation guidance:** Enforce a disciplined spacing ratio (`inner-gap < outer-gap`, e.g., `8px` vs `24px`); never rely on colour alone to express similarity.
- **Validation methods:** Squint test (blurring screenshot to inspect visual grouping), accessibility tree inspection.

## 7. Tesler's Law (Conservation of Complexity) — `[Engineering / Design Rule]`
- **Definition:** Every application has an irreducible amount of complexity; the design choice is whether the **system/engineer** absorbs it or the **user** suffers it.
- **Evidence & References:** Larry Tesler (1980s, Xerox PARC / Apple).
- **When to use:** Smart defaults, auto-formatting inputs (phone/card), ZIP-to-city autofill, single "Full Name" field, automatic timezone detection.
- **When NOT to use:** Over-abstracting expert power tools (e.g., removing explicit SQL/filter controls in enterprise analytics when experts require deterministic control).
- **Practical examples:** Auto-detecting credit card network from PAN prefix instead of asking users to pick Visa/Mastercard; forgiving date parsing.
- **Common mistakes:** Pushing backend schema constraints directly onto users ("Enter phone without spaces or dashes").
- **Mobile considerations:** Typing on glass keyboards is error-prone — absorb formatting, autofill (`autocomplete`), and smart defaults aggressively.
- **Accessibility considerations:** Smart defaults reduce cognitive and motor effort for everyone, provided defaults are clearly visible and editable.
- **Implementation guidance:** Normalize inputs in code; infer locale, currency, and timezone transparently with an obvious override.
- **Validation methods:** Form completion time, validation error rate telemetry.

## 8. Postel's Law (Robustness Principle) — `[Engineering Rule]`
- **Definition:** Be conservative in what you send (emit clean, strict output), be liberal in what you accept (tolerate varied human input).
- **Evidence & References:** Jon Postel (1980, RFC 761 / TCP specification), adapted to UX forms & responsive design.
- **When to use:** Form inputs (accept spaces/hyphens in phone/IBAN/card numbers, trim whitespace, case-insensitive emails), search queries (typo tolerance), unknown viewport widths.
- **When NOT to use:** Security boundaries, authentication tokens, SQL/HTML injection sanitization, or financial amount validation — always validate strictly at security boundaries!
- **Practical examples:** Stripping spaces/dashes from credit card inputs before validation; accepting `+20 100 421 5967` or `01004215967`.
- **Common mistakes:** Rejecting valid international names (apostrophes, hyphens, Arabic diacritics) or valid `+tag` email addresses with brittle regexes.
- **Mobile considerations:** Mobile autofill frequently inserts trailing spaces — always `.trim()` before validation.
- **Accessibility considerations:** Never silently mutate user input mid-typing in a way that jumps the caret or confuses screen readers; format cleanly on blur or preserve caret position.
- **Implementation guidance:** Sanitize/normalize on blur and submit; keep server API payloads strict and schema-validated.
- **Validation methods:** Unit tests with international names, pasted formatted numbers, trailing spaces, and RTL strings.

## 9. Occam's Razor & Parkinson's Law — `[Design / Behavioural Heuristics]`
- **Occam's Razor `[Heuristic]`:** Among competing solutions that solve the user's task equally well, choose the one with the fewest moving parts, fewest visual styles, and clearest mental model.
  - *When to use:* Stripping redundant hero animations, duplicate CTAs, decorative badges, and needless state layers.
  - *When NOT to use:* Removing essential feedback, safety confirmations, or accessibility labels in pursuit of "minimalism."
- **Parkinson's Law `[Informal Behavioural Observation]`:** A task expands to fill the time and space allotted to it (Cyril Northcote Parkinson, 1955).
  - *When to use:* Streamlining checkout/forms, setting smart presets, constraining modal/editor widths (`60–75ch`) so users complete tasks briskly.
  - *When NOT to use:* Artificial countdown timers ("Offer expires in 02:59!") — that is a manipulative dark pattern, not good UX.

## 10. Nielsen's 10 Usability Heuristics — `[Usability Heuristic Framework]`
- **Definition:** Jakob Nielsen's (1994, updated 2020) 10 principles for interaction design:
  1. Visibility of system status
  2. Match between system and the real world
  3. User control and freedom (undo, cancel, back)
  4. Consistency and standards
  5. Error prevention (prevent before messaging)
  6. Recognition rather than recall
  7. Flexibility and efficiency of use (accelerators, shortcuts)
  8. Aesthetic and minimalist design (signal-to-noise ratio)
  9. Help users recognize, diagnose, and recover from errors
  10. Help and documentation (contextual, searchable)
- **Evidence & References:** Jakob Nielsen (1994, 2020), NN/g.
- **When to use:** Every UI design audit, PR review, and pre-release QA pass.
- **When NOT to use:** As a substitute for testing with real target users on domain-specific workflows.
- **Practical examples:** Undo toast on delete (#3), inline validation explaining how to fix (#9), active nav indicator (#1), `Cmd+K` for power users (#7).
- **Common mistakes:** Treating #8 ("minimalist") as hiding labels or reducing contrast.
- **Mobile & Accessibility considerations:** Combine with WCAG 2.2 AA; #1 requires `aria-live`, #3 requires accessible Escape/Back closure, #9 requires `aria-describedby` error links.
- **Validation methods:** Structured heuristic walkthrough (score severity 0–4 per defect) + 5-user usability testing.

## 11. Minimising Target Distance & Menu Pointer-Intent (Safe Triangle) — `[Interaction Engineering Pattern]`
- **Definition:** Placing contextual actions close to the user's cursor/thumb and using a geometric triangle ("safe triangle") or intent delay between pointer position and an open submenu so diagonal cursor movement doesn't accidentally close the submenu.
- **Evidence & References:** Ben Kamens (2013, Amazon mega-menu analysis); Radix UI / Floating UI `safePolygon` implementations; Fitts's Law corollary.
- **When to use:** Nested hover/flyout desktop menus, contextual popovers, inline row edit actions, floating selection toolbars.
- **When NOT to use:** Touch devices (no hover pointer) or primary mobile navigation — use click/tap-triggered disclosures or drill-down sheets instead.
- **Practical examples:** `Floating UI` `safePolygon()`, Radix `NavigationMenu` / `DropdownMenu` submenu grace zone, inline edit controls appearing next to the selected table row.
- **Common mistakes:** Pure CSS `:hover` submenus with zero delay or grace corridor (submenu vanishes the instant the user moves diagonally).
- **Mobile considerations:** Never hide functionality behind hover; trigger all menus via tap and provide explicit back/close controls.
- **Accessibility considerations:** Must work identically with keyboard (`ArrowRight`/`Enter`/`Escape`) without requiring pointer movement.
- **Implementation guidance:** Use proven primitives (`@floating-ui/dom` `safePolygon`, Radix, Base UI, Angular CDK Overlay) rather than hand-rolling brittle hover timers.
- **Validation methods:** Diagonal mouse-movement testing on desktop + full keyboard navigation + touch tap verification.
