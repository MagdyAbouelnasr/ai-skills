# Creative Web: 3D, Scroll Stories & Playful Interaction

For marketing, brand and portfolio pages that need a memorable idea. Not for dashboards, checkout or forms.

## 1. One idea, carried through
- Find one motif in the brand's own material (a mark, a product, a craft) and let it do the work on every page: open the page, explain each section, end the page. Many unrelated effects read as a template.
- **Every shape must mean something in that section.** If a drawing cannot be explained in one sentence to a customer, it is clutter.
- Check what a shape *looks like* to someone new: two twisted strands read as DNA, a loose tangle reads as mess. Show it to a person before building it everywhere.
- Let the same object travel between pages, so page changes feel like one place. Match the transition to its meaning, and keep the special one for the special pages.
- Never animate, redraw or distort an approved logo. Build a separate drawing in the same language.

## 2. Scroll without taking control
- Use native `position: sticky` for pinned scenes. Never capture the wheel or block scrolling. Every scene must play backwards correctly.
- Derive the whole picture from one progress value. Measure positions from marked elements, not stored coordinates, so copy and language can change.
- Require a minimum height as well as a width before pinning (about `40rem`); zoomed laptops are short.
- Keep moving artwork clear of text, and test it: sample the path and compare it with text rectangles on every route.

## 3. Two versions from one geometry
- Describe shapes as plain points. Draw them with WebGL on capable wide screens and with SVG or 2D canvas elsewhere.
- Decide **before first paint** (small inline script, class on `<html>`), so page height never changes later. Conditions: width and height, reduced motion, Save-Data, device memory, WebGL2.
- Remember a failure for the rest of the visit. Handle `webglcontextlost` as well as failed start-up.
- Phones should never download the 3D code. Verify it in the network log.
- Rebuilding large SVGs every frame is slow on phones; use a 2D canvas for shaded drawings and SVG for single lines.
- Cut a page-long SVG line into short pieces, so scrolling repaints only its tip. What has been drawn stays drawn.
- The light version must feel alive too: a picture that moves on desktop and is frozen on phones looks broken.

## 4. Rest when nothing moves
- Stop the render loop once every eased value has settled. Restart on scroll, resize and interaction.
- List **every** eased value in that check. A forgotten one freezes a change halfway.
- Continuous motion needs a visible pause control. Off-screen and hidden tabs always rest.

## 5. Play is optional, and works for everyone
- Every drag has a button that does the same. State changes are announced in text.
- People may never press a control. Let the key message show itself: a headline that types through its variants and
  brings the matching artwork forward. Pause stops it, a choice ends it, reduced motion never starts it, the layout
  never moves, and the accessible name stays one sentence.
- Mark what plays by itself differently from what the visitor chose (`aria-pressed` is only for a choice).
- Celebrate only what happened: a success animation starts after the server accepts, over a confirmation that is already
  readable.
- After a remount (resize, preference change), read the state back from the controls instead of resetting it.
- Reduced motion shows the finished picture. No JavaScript shows content and links, with no empty boxes.

## 6. Right-to-left
- Compute left to right and mirror the finished drawing. **Never mirror words, numerals or brand names**: exclude them and check the Arabic page by eye.

## 7. Page transitions
- Load the next page in parallel with the movement. Keep it under about `900ms` and usually near `350ms`.
- Measure positions where things **come to rest**. During an entrance animation `getBoundingClientRect` includes its
  transform, and artwork drawn from it stays misplaced.
- Always add a safety timer that gives the page back when navigation stalls. Reduced motion swaps instantly.

## 8. Budget & proof
- No meaningful loss against the previous version on LCP, CLS and TBT, measured on the same server with the same compression.
- Reach every page by **clicking a link** as well as by its address; some layout bugs exist only after a transition.
- Test the **built** site, not only development: minifiers rewrite values (`700ms` becomes `.7s`), so parse CSS time tokens with their unit.
- Check both languages, both themes, `320`–`1920px`, a `600px`-tall phone, and a second browser engine.
