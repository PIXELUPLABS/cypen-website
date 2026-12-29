# Blog (`/blog`)

**Status:** done with open items. Desktop and mobile are built from design, tablet is derived.

**Design tokens:** Figma node `2247:1930`, mapped in the README under "Design tokens".

## Decisions

- The page title uses the display font and the featured title uses 42/110%, as the token sheet's "If two frames disagree" table says. The frame draws Geist and 42/120%.
- Everything below the featured title on phones sits about 5px higher than the frame because of that line height.
- "Partners" stays in the navbar for consistency; the blog frame leaves it out.
- The topic buttons filter the articles. Figma shows the buttons but no filtered state.
- Archive row hover: one highlight opens from the left, then slides from row to row in 0.4s. The motion is not in the design.
- Archive covers for the lilac and green rows are crops of existing art. Figma draws only the orange one.
- The archive cover shows from 1280px up; below that there is no room beside the title.
- Planned page URLs in `src/config/routes.ts` now follow the token sheet.

## Open items

- Article pages (`/blog/...`) and the full archive are not built, so those links show the 404 page.
- The featured post and three cards share one placeholder article, as in Figma.
- Inter Tight stands in for TWK Lausanne.
- Colour contrast: the design's 40% white text and orange chips fall below the accessibility minimum.

## Checked

Chromium and WebKit at 320 to 1920px, filters, hover, keyboard focus, reduced motion, no JavaScript, build, lint, types.
Lighthouse mobile: 94 to 100 on warm runs (83 on the first), accessibility 96, best practices 100, SEO 100. Desktop: 100/96/100/100.

## Not verified

A real iPhone.
