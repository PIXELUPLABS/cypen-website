# Get a demo (`/demo`)

**Status:** done with open items. Desktop (1440) and mobile (393) are built from design, tablet is derived.

## Decisions

- The page has no footer, as drawn. It uses its own layout, `src/app/(standalone)`.
- All seven fields are required, since the design marks none as optional.
- The title keeps this frame's size (60px desktop, 40px phone), because the token sheet's list of corrections does not name this page.
- The navigation bar stays where it is on every other page. This frame draws it 6px higher.
- Two messages are not in the design: "Enter a valid business email" for a mistyped address, and "Fix the field above to continue." when only one is left.
- On phones the "Couldn't send" message wraps to two lines; in the design it runs past the edge.
- Text does not shift by 1px when a field gets its outline, as it does between the drawn states.
- The list of personal email providers and the sending code are now shared with the email form (`src/lib/email.ts`, `src/lib/demo-webhook.ts`).

## Open items

- `DEMO_WEBHOOK_URL` must be set before requests arrive anywhere. Until then the form shows "Couldn't send".
- The country list has the five countries in the design. Visitors from anywhere else cannot complete the form. Add more in `src/components/forms/request-form/request-form.content.ts`.
- The Privacy Policy link leads to a page that is not built yet.
- Colour contrast: the 40% white field labels fall below the accessibility minimum, as designed.
- Inter Tight stands in for TWK Lausanne.

## Checked

Chromium and WebKit at 1440 and 393px: default, hover, focus, open, filled, errors, sending, sent and couldn't send, with a test webhook. Chromium at 320 to 1920px; keyboard, tab order, short windows, offline and retry, reduced motion, sideways overflow, console errors, build, lint, types. The email forms on the home, About and report pages still send.
Lighthouse: performance 100, accessibility 96, best practices 100, SEO 100 on mobile and desktop.

## Not verified

- A real iPhone or Safari.
- Your real webhook.
- The disabled look of a field. It is styled, but no step of the form uses it.
