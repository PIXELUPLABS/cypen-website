# Homepage build report

**Status:** done, with open items. Nothing is committed.

## Match against Figma

| Breakpoint   | Source             | Page height (built / Figma) | Measured elements                                      |
| ------------ | ------------------ | --------------------------- | ------------------------------------------------------ |
| Desktop 1440 | Figma design       | 9427 / 9427                 | Vertical position within 2px                           |
| Mobile 393   | Figma design       | Sections within 2px         | Vertical position within 2px                           |
| Tablet       | Derived, no design | –                           | See `home/320.webp`, `home/768.webp`, `home/1024.webp` |

Horizontal text positions differ by up to 6px on desktop because the heading font is a stand-in and some Figma frames sit 3–6px off the page's 32px margin.

## Checks

- Type check, lint, formatting and production build pass.
- No console errors in Chromium or WebKit.
- No sideways scroll at 320, 393, 768, 1024, 1440 or 1920.
- Menus, forms, Solution steps and FAQ work. The header menus follow Figma 2219:7600: they open on hover (click or Enter for touch and keyboard), and the first tile is highlighted until another is pointed at. A menu opens downwards. Moving to another menu glides the same box there, and the highlight glides between tiles.
- Lighthouse, production build (performance / accessibility / best practices / SEO): desktop 100 / 96 / 100 / 100, mobile 94 / 96 / 100 / 100.

## Decisions

- Inter Tight replaces TWK Lausanne, with weight and spacing tuned to match. Paper Mono Bold replaces SemiBold.
- The dithered artwork is static WebP, not live shaders. All images come from 3x PNG exports and are served as WebP at quality 90.
- The dithered originals in Figma are at most 1500px wide and the design enlarges them, so close up they show the same pixel edges as Figma.
- Solution starts on step 01 and advances on scroll, as the Figma note says. The still frame shows step 02.
- Problem opens with the storyboard "Are we exposed" (Figma 2193:34554). Scrolling tells it, forwards and backwards, while the section stays pinned for 2.2 screens (`use-scroll-moments.ts`). The heading keeps the homepage type sizes; the storyboard draws the text larger.
- After that scene, the attack surface card takes its place and plays the storyboard "Problem Section Illustration" (Figma 2193:37217): seven frames, about 25 seconds. It plays by itself, and starts over if the visitor scrolls back to the scene and returns. The map is one drawing seen by four cameras (`attack-surface-map.tsx`); the scanner report is HTML (`scanner-report.tsx`). Timing is in `attack-surface-card.steps.ts`. On phones the report leaves out the host names, and two map labels that fall outside the crop are hidden.
- How it works opens one item at a time: on click or tap only, not on scroll. The screenshot is the same for every item for now.
- The desktop layout starts at 1024px. Below that the phone layout is used.

## Open items

- TWK Lausanne font file.
- Copy for five FAQ answers, for Solution steps 03 and 04, and for How it works items 01, 03, 04 and 05, currently "Copy to come."
- "ONE LINER" in Solution step 02 is placeholder text from the design.
- `DEMO_WEBHOOK_URL`. Until it is set, the email forms show an error.
- The pages the menus and buttons link to are not built, so they lead to the 404 page.
- Blog posts and the first testimonial are the design's placeholders. The other two testimonials are demo copy and must be replaced before launch. Only the text changes, every 7 seconds; it waits under the pointer, and the bars below the card work too.
- "Click ⌥+C" in the footer has no behaviour in the design.
- The design's low-contrast greys fail WCAG contrast and hold accessibility at 96.
- Menu says "Safety & Control", footer says "Guardrails & Safety", as designed.

## Not verified

- Real iPhone and real Safari. WebKit was used instead.

## Footer jump game

Clicking the strip above the footer links starts it (`footer-game.tsx`, `jump-game.ts`). Space, arrow up or a click jumps. A crash freezes the strip and turns the label and block red; another press starts again. Escape or scrolling away restores the design. The score and high score sit at the top right, with Chrome's scoring, and the high score is kept in the browser. The speed grows from 400 to 870px a second over about half a minute. It runs from 1024px up: the phone design has no label or room for it.

## Eyebrow motion

Every section label uses the movement from cypen.ai with the same timings: it walks in from the left, its text decodes, then it idles, blinking and shifting its feet. The two top dots of the Figma pattern act as the eyes, in violet on the light section. It stays still with reduced motion. See `eyebrow.module.css`.
