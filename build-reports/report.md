# Sample test report (`/report`)

**Status:** done with open items. Desktop (1440) and mobile (393) are built from design, tablet is derived.

## Decisions

- Headings follow the token sheet: the page title and "Explore a sample report." use the heading font, where the frame draws Geist. "Explore a sample report." is 42px instead of 48px.
- Figma has only the Executive Summary page in the final dark style. The other eight pages exist in an older light draft ("Web Explo"). Their words are kept and set in the dark style, then exported as images.
- The text beside those eight pages is not in the design. Descriptions are each page's own opening line, lists are its headings, and the audience labels come from an early draft.
- The Executive Summary list differs between the desktop and mobile frames. Both use the desktop list, which matches the numbers on the page.
- Any tab change is a single 0.4s slide, however far apart the pages are.
- The icon of the chosen tab lifts with a small spring and its dots light up from left to right, in about 0.7s. Not in the design.
- The hero button scrolls to the form in the viewer. Its label shrinks on phones narrower than 393px, so it fits the card.
- The demo section is now shared with About (`src/components/sections/demo-section.tsx`).

## Open items

- No report PDF was supplied. The form sends the request to `DEMO_WEBHOOK_URL`; it does not deliver a file.
- The text for the eight other tabs needs a review.
- Kept from the source pages: OWASP A10 shows 3 while the category table shows 1, and the Executive Summary footer says "Page 5 of 31" while the others use 2 and 4 to 10.
- Colour contrast: the 40% white text falls below the accessibility minimum, as designed.
- Inter Tight stands in for TWK Lausanne.

## Checked

Chromium and WebKit at 1440 and 393px; Chromium at 320 to 1920px; tabs, arrows, keyboard, hero button, form error, reduced motion, no JavaScript, sideways overflow, console errors, build, lint, types. The demo section on About still works the same.
Lighthouse mobile: performance 96, accessibility 97, best practices 96, SEO 100. Desktop: 100/100/96/100. The best practices points are for decorative images behind the page preview, stretched to match the design.

## Not verified

- A real iPhone or Safari.
- A real form submission reaching the webhook.
