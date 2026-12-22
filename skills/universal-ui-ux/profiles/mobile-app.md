# Product Profile — Mobile App & Mobile Booking Flow

- **Primary Users:** On-the-go thumb-first users operating one-handed in varied lighting and unstable cellular networks.
- **Core Goal:** Effortless one-handed completion, instant tactile responsiveness, clear pricing/dates, and resilient offline/retry behavior.
- **Must-Have Patterns:**
  - Bottom tab bar (3–5 labeled destinations) + thumb-zone primary action bar anchored above `env(safe-area-inset-bottom)`.
  - Gesture-dismissible bottom sheets for filters, date pickers, guest/option selectors, and quick actions — always paired with a visible Close button.
  - Booking-specific clarity: clear date/time availability, upfront total price breakdown (`tabular-nums`), instant step progress (`Step 2 of 3`), saved passenger/contact details (`autocomplete`, WCAG 3.3.7 no redundant entry), SMS OTP autofill (`one-time-code`), and idempotent booking confirmation with calendar/share export.
  - Instant skeleton + SWR caching for recently viewed items; graceful offline banner.
- **Avoid:** Tiny `<44px` close/date cells, desktop multi-column calendars crammed into 320px, losing booking selections on network hiccup, hijacking OS edge-back swipes.
