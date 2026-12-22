# Mobile-First UX & Touch Interaction Design

> **Golden Rule:** Never assume mobile users have hover or a physical keyboard, and never assume desktop users only use a mouse. Detect capabilities via `@media (hover: hover)` and `@media (pointer: coarse)` — never sniff user-agent strings to guess touch support.

---

## 1. Thumb Zones, Touch Targets & Hit Slop
- **Target Sizes:**
  - **WCAG 2.2 AA Floor (SC 2.5.8):** `>= 24×24 CSS px` (or sufficient spacing).
  - **Production Touch Target (Apple HIG / WCAG AAA 2.5.5 / Material 3):** `>= 44×44 CSS px` (iOS) to `48×48 CSS px` (Android/Material).
- **Spacing:** Maintain at least `8px` between adjacent touch targets to prevent fat-finger mis-taps, especially between Confirm and Cancel/Delete actions.
- **Hit Slop (Target Expansion):** For compact visual links or icon buttons, expand the clickable padding (`min-h-11 min-w-11` or `::after` hit area) without bloating visual chrome.
- **Thumb Reach:** Place primary navigation, floating actions, and primary sheet confirmations in the natural lower-third thumb zone; keep destructive actions away from accidental edge taps.
- **Tap Responsiveness:** Apply `touch-action: manipulation` on buttons/links to remove legacy double-tap-to-zoom delay.

## 2. Mobile Keyboards, Inputs & Autofill (Baymard & Platform Standards)
- **Correct `inputmode` & `type`:**
  - Email: `type="email" autocomplete="email" autocapitalize="none" spellcheck="false"`
  - Phone: `type="tel" autocomplete="tel"` (single unified field — **never split phone numbers into 3 boxes!**)
  - Numeric/PIN/ZIP: `inputmode="numeric"` (avoid `type="number"` for non-quantities like ZIP/card/OTP because spinners and leading-zero stripping break them!)
  - Decimal currency: `inputmode="decimal"`
  - Search: `type="search" enterkeyhint="search"`
- **One-Time-Code (OTP) Autofill:** Use `autocomplete="one-time-code" inputmode="numeric"` on a single input (or properly coordinated segmented OTP input that supports paste + SMS autofill).
- **Password Manager & Passkey Compatibility:** Always use real `<form>`, semantic `autocomplete="username"`, `autocomplete="current-password"`, `autocomplete="new-password"`, `autocomplete="webauthn"`; never block paste on password or OTP fields!
- **Prevent iOS Auto-Zoom:** Keep form `<input>`, `<select>`, and `<textarea>` font sizes `>= 16px` (`1rem`) on mobile!
- **Keyboard Viewport Overlap:** Use `dvh` / `interactive-widget=resizes-content` awareness and ensure sticky submit buttons remain reachable when the software keyboard consumes 45–55% of viewport height.

## 3. Mobile Navigation, Sheets & Gestures
- **Bottom Navigation Bar (Apps & Multi-Section Mobile Products):** 3–5 top-level destinations with icon + concise visible label (never icon-only ambiguous tabs), `min-h-14` + `env(safe-area-inset-bottom)`.
- **Bottom Sheets:** Ideal for mobile filters, action menus, and secondary forms (closer to thumb than centered modals). Support drag-to-dismiss with rubber-band resistance, dimmed backdrop tap, `Escape` key, focus trap, and explicit Close button.
- **Swipe Gestures:** Always pair swipe actions (swipe-to-delete, swipe-to-archive) with an equivalent tap/menu control so motor-impaired and screen-reader users aren't locked out. Avoid hijacking iOS/Android left/right screen-edge back-swipe corridors!
- **Pull-to-Refresh:** Respect native browser pull-to-refresh (`overscroll-behavior-y`) rather than building laggy JS clones unless inside a dedicated app shell.
- **Native Sharing (`navigator.share`):** Offer Web Share API on mobile with graceful clipboard copy fallback (`navigator.clipboard.writeText` + inline confirmation) on desktop.
- **Haptic Feedback:** Subtle vibration (`navigator.vibrate` where supported on Android; native haptics in iOS/React Native/Capacitor) strictly for meaningful confirmations (toggle, pull-threshold, error), never spam.

## 4. Mobile Accessibility & Orientation
- Never lock orientation to portrait (`WCAG 1.3.4 Orientation`); test both portrait (`375×812`) and landscape (`667×375`, `844×390`).
- Never set `user-scalable=no` or `maximum-scale=1` in `<meta name="viewport">` (violates `WCAG 1.4.4 Resize Text`).
- Test VoiceOver (iOS) / TalkBack (Android) focus order, drawer focus trapping, and focus return when closing sheets/menus.
