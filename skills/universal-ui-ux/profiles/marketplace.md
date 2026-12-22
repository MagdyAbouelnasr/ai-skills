# Product Profile — Marketplace (Two-Sided Discovery & Trust)

- **Primary Users:** Buyers/seekers browsing supply quickly on mobile; sellers/providers managing listings.
- **Core Goal:** Fast discovery, transparent trust signals, low-friction inquiry/booking/checkout, and clear listing comparison.
- **Must-Have Patterns:**
  - Prominent search bar + scannable horizontal filter chips + mobile **bottom-sheet filter modal** showing live result count ("Show 42 results") and clear "Reset filters" control.
  - Consistent listing cards with 16:10 or 4:3 image aspect ratio (explicit dimensions, `CLS = 0`), scannable price (`tabular-nums`), location/rating/verification badge, and save/favorite toggle with optimistic rollback.
  - URL-synced search/filter state so users can share or go back without losing scroll/filters.
  - Clear seller trust signals (verified identity, reviews, response time, transparent fees upfront).
  - Full RTL/Arabic parity if serving MENA/GCC markets (e.g., Kunuz, Rinzo).
- **Avoid:** Forced login wall before browsing listings, hidden service fees revealed only at final payment step, infinite scroll that breaks browser Back button scroll restoration.
