# Product Profile — E-Commerce Storefront & Checkout

- **Primary Users:** Shoppers comparing products, checking sizing/shipping/returns, and completing fast mobile checkout.
- **Core Goal:** Minimize friction and anxiety from product discovery through order confirmation (grounded in Baymard Institute research).
- **Must-Have Patterns:**
  - **Product Detail Page (PDP):** Fast gallery with zoom/thumbnails, crystal-clear price + stock + delivery estimate + return policy near the sticky mobile "Add to Cart" bar (`44–48px` tall).
  - **Cart & Checkout (Baymard Benchmarks):**
    - Default **Guest Checkout** prominently — offer 1-click account creation *after* order confirmation.
    - Keep checkout to **6–8 essential fields**: single "Full Name" input, collapse "Address Line 2" / "Company" / "Coupon code" behind expandable links, auto-lookup city/state from ZIP/postal code.
    - Single unified phone/card inputs (never split across boxes); proper `inputmode="numeric"` & `autocomplete` attributes; Apple Pay / Google Pay / regional wallets (e.g., Mada/HyperPay in GCC) early.
    - Persistent order summary with total cost (shipping + tax) visible upfront; Idempotency-Key on payment submission (NEVER optimistic payment success!).
- **Avoid:** Forced registration walls, aggressive coupon boxes that send users off-site, surprise shipping fees at final click, manipulative fake countdown timers.
