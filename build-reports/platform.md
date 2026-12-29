# How Cypen Works (`/platform`)

**Status:** done, with open items.
**Breakpoints:** desktop and phone from the design; tablet derived, no design.

## Decisions

- Heading sizes follow the site's design tokens, as on the other pages. On phones the design draws them smaller (24px instead of 28px), so "How continuous pentesting works" takes two lines there.
- Safety & Control: the design's rows end 6px apart on the right. They are lined up here.
- The orange bands use one longer piece of art past 1440px, so no edge shows on wide screens.
- "Need another integration?" links to Get a demo.
- "Visit trust hub" links to `/trust`, which does not exist yet.
- The navbar, footer and home page links to this page, `#safety` and `#integrations` now work.
- The shared email form takes an optional second button. Other pages are unchanged.

## Open items

- Five sections carry the label "PROBLEM" in the design, which looks like a placeholder. Kept as drawn.
- "Visit trust hub" needs a page or a link.
- Colour contrast of some dimmed text is below the accessibility guideline, as drawn (Lighthouse accessibility 96).

## Checked

- Compared with Figma at 1440 and 393. Page height 11426 against 11452 on desktop; the sections above the footer start within 2px.
- Chromium and WebKit at 1440 and 393; layouts from 320 to 2560 with no sideways scroll.
- Steps: 6 seconds each, pause under the pointer, on keyboard focus and off screen, click restarts, reduced motion.
- Risk cards: hover, click, keyboard focus, tap; cards keep their size on desktop.
- Email form, page anchors, sitemap, types, lint, formatting, build.
- Lighthouse: phone 94 / 96 / 100 / 100, desktop 100 / 96 / 100 / 100.

## Not verified

- Real iPhone or Safari.
