# Arabic Typography, RTL / Bidirectional Layouts & Localisation

> Critical for GCC/MENA products (Saudi Arabia, UAE, Egypt — e.g., Tagdeer, Tahkeem, Kunuz, Rinzo) and global multi-language software. Treat RTL/LTR parity as day-one architecture, never a late CSS patch.

## 1. Document Direction & CSS Logical Properties
- Set `<html lang="ar" dir="rtl">` (or `lang="en" dir="ltr"`) dynamically when switching language; never leave `dir` hardcoded or rely on `direction: rtl` scattered on random divs.
- **Always use CSS Logical Properties** instead of physical `left`/`right`:
  - `margin-inline-start` / `margin-inline-end` (Tailwind: `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `rounded-e-*`, `border-s`, `border-e`).
  - Never hardcode `text-align: left`, `margin-left`, or `padding-right` in bidirectional components.

## 2. Arabic Typography Craft
- **Font Selection:** Choose purpose-built modern Arabic UI typefaces with clear legibility at small UI sizes (e.g., *IBM Plex Sans Arabic*, *Cairo*, *Tajawal*, *Readex Pro*, *Alexandria*, *Noto Sans Arabic*). Avoid cursive display calligraphy for body copy or dense tables.
- **Line Height & Size:** Arabic glyphs carry tall ascenders, deep descenders, and diacritics — increase line-height by `~10–15%` compared to Latin (`1.65–1.8` for Arabic body copy vs `1.5–1.6` Latin) and bump base size by `1–2px` if optical x-height reads smaller.
- **Never apply `letter-spacing` (tracking) to Arabic text!** Arabic is a cursive connected script — positive `letter-spacing` breaks ligatures and disconnects letters (`tracking-normal` / `letter-spacing: 0` mandatory in `dir="rtl"`!).
- **Avoid `text-transform: uppercase` assumptions:** Arabic has no letter case; use weight, colour, or subtle spacing for eyebrow hierarchy instead of relying solely on uppercase styling.

## 3. Bidirectional (BiDi) Content & Icon Mirroring
- **Numbers, Phone Numbers, URLs, Code, Emails:** Keep LTR reading order inside RTL text using `<bdi>` or `dir="ltr"` (`unicode-bidi: isolate`) so `+966 50 123 4567`, `1.91 MB → 265 KB`, or `user@domain.com` never scramble punctuation!
- **Directional Icons (Mirror in RTL):** Back/Forward arrows, chevrons (`>`), steppers, undo/redo, sidebar collapse icons, and horizontal slide animations MUST flip horizontally in RTL (`rtl:rotate-180` or `scaleX(-1)`).
- **Non-Directional Icons (Do NOT Mirror):** Checkmarks (`✓`), clocks, play/media controls, brand logos, search magnifying glass (optional), phone handset, and progress gauges representing clockwise time.
- **Direction-Aware Motion:** Horizontal transitions (`next` / `back`, drawers opening from edge) must invert X-axis polarity in RTL.

## 4. Text Expansion, Dates & Localization Resilience
- **Text Expansion:** German, French, and verbose Arabic translations can expand UI labels by `25–40%` vs English. Never fix pixel widths on buttons, tabs, or badges (`min-width` + flexible wrapping instead of rigid `width: 96px`).
- **Date & Calendar Formatting:** Use `Intl.DateTimeFormat`, `Intl.NumberFormat`, and explicit calendar/locale support (Gregorian + Hijri / `ar-SA` where GCC workflows require it) — never hardcode `MM/DD/YYYY` or English currency placement.
- **Live Switching:** Support instant AR/EN switching without losing in-progress form state or breaking route history; verify every screen in BOTH `dir="ltr"` and `dir="rtl"` in Playwright!
