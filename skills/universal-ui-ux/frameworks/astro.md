# Astro Implementation Guide

## 1. Output & Client JavaScript
- Prefer static output. Ship no framework runtime unless a component needs one; plain `<script>` modules cover most interaction.
- Import heavy libraries (3D, animation) dynamically, only after the capability and motion checks pass.
- Use the Fonts API and `astro:assets` for self-hosted fonts and sized images.

## 2. Client-Side Navigation (`ClientRouter`)
- Page scripts run once. Mount on `astro:page-load`, dispose on `astro:before-swap`; every initializer returns its cleanup, and late imports check whether they were disposed.
- The router replaces attributes on `<html>`. Re-apply theme and capability classes to the incoming document in `astro:before-swap`, and keep transition state on a `transition:persist` element.
- Wrap `event.loader` in `astro:before-preparation` to run a transition in parallel with loading.
- Ignore same-page hash changes, and support back and forward.

## 3. Styles
- Scoped styles do not reach elements created by scripts or slotted children; use `:global()` narrowly or a global class. Avoid generic class names that can collide.
- The production CSS is minified: do not parse custom properties by assuming the unit you typed.

## 4. Languages & Metadata
- Use i18n routing with one page template per route, `lang`/`dir` on `<html>`, `hreflang` alternates, and all copy in one typed file with both languages side by side.
- Fail the build or a test when a translation is missing.

## 5. Testing
- Run browser tests against the built site. `astro preview` listens on `localhost`; use that name rather than `127.0.0.1`.

## 6. Release on an Edge Host
- For a minute or two during a release, visitors can get new pages with old files missing. Never let a missing file be
  cached for a year: header rules by path also cover 404 answers. Use a short lifetime, or a rule that excludes errors.
- Keep plain settings in the repository's deploy config; values typed only in a dashboard can disappear on deploy.
- "Configured" is not "works": send one real form message in production and see it arrive. Check who runs the domain's
  mail (its MX records) before changing any email setting.
- After releasing, wait until repeated requests all return the new version, then check every route in a browser.
