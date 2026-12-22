# Mobile Applications Guide (iOS, Android, React Native, Flutter, Capacitor/PWA)

## 1. Platform Conventions & Ergonomics
- **Touch Targets:** `>= 44×44pt` on iOS (Apple HIG), `>= 48×48dp` on Android (Material 3); minimum `8dp/pt` spacing between interactive controls.
- **Safe Areas:** Always respect top status bar / Dynamic Island / notch, bottom home indicator bar, and landscape side insets (`SafeAreaView` / `useSafeAreaInsets` / `MediaQuery.padding` / CSS `env(safe-area-inset-*)`).
- **Navigation Ergonomics:** Place primary app destinations in a bottom tab bar (3–5 labeled items) and secondary filters/actions in gesture-dismissible **bottom sheets** rather than top-corner hamburger drawers.
- **Back Navigation:** Respect iOS left-edge swipe-back and Android predictive back gesture (`PredictiveBackGesture`); never block system edge gestures with horizontal carousels at `x = 0`.

## 2. Native Capabilities, Performance & Resilience
- **Keyboards & Autofill:** Use `KeyboardAvoidingView` / `adjustResize` so active inputs and primary submit CTAs stay visible above the software keyboard; enable SMS OTP autofill (`textContentType="oneTimeCode"` on iOS, SMS Retriever on Android) and biometric/passkey auth.
- **Motion & Haptics:** Run animations on the UI/native thread (60/120fps via Reanimated / native springs / Impeller) with velocity-inherited gestures and subtle tactile haptics on meaningful state commits; respect OS Reduce Motion setting (`AccessibilityInfo.isReduceMotionEnabled`).
- **Offline & Poor Networks:** Design mobile apps assuming intermittent 3G/tunnel dropouts — cache read views (SWR), preserve form drafts locally, attach idempotency keys to bookings/payments, and render crisp offline/retry banners.
- **Dynamic Type & RTL:** Support iOS Dynamic Type / Android Font Scaling (`allowFontScaling`, avoid fixed-height single-line containers that clip enlarged text) and full RTL layout mirroring (`I18nManager` / `Directionality`) for Arabic locales.
