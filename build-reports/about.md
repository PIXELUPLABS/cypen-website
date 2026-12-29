# About (`/about`)

**Status:** done with open items. Desktop (1440) and mobile (393) are built from design, tablet is derived.

## Decisions

- Headings follow the token sheet: the page title and "Backed by experienced investors." use the heading font, where the frame draws Geist.
- The story follows the note in Figma: the card stays in place while the text moves inside it, lines sharpen, and highlights fill from left to right. It runs in reverse when scrolling back.
- The desktop frame shows only the start of the story. The rest of the text comes from the mobile frame.
- On phones the whole story is readable at once and only the highlights animate. With reduced motion or no JavaScript, desktop shows it all too.
- Figma draws the portrait and artwork with live shader effects. They are exported as images, because those effects need browser features that are not widely supported.
- Moving the mouse over the founder card lights up small lilac marks on the portrait, which fade behind it. Not in the design. Off on touch screens and with reduced motion.
- The portrait is served without resizing or compression, which would blur its dots.
- The mission card and founder card share the same left edge. They are about 3px apart in the frame.
- The planet behind the demo form is now shared with the homepage FAQ (`src/components/ui/ascii-planet.tsx`).

## Open items

- Colour contrast: the lilac line, the small stat labels and the 40% white text fall below the accessibility minimum, as designed.
- Paper grain on the dark cards is slightly fainter than in Figma.
- Inter Tight stands in for TWK Lausanne.

## Checked

Chromium and WebKit at 1440 and 393px; Chromium at 320 to 1920px; story scroll forward and back, reduced motion, no JavaScript, sideways overflow, console errors, build, lint, types.
Lighthouse mobile: performance 91, accessibility 97, best practices 100, SEO 100. Desktop: 98/97/100/100.

## Not verified

- The text blur in Safari. The WebKit test browser does not draw background blur; there the lines only fade.
- A real iPhone.
