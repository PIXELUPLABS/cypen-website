# Attack surface assessment (`/attack-surface-assessment`)

**Status:** done with open items. Desktop (1440) and mobile (393) are built from design, tablet is derived.

## Decisions

- The page title uses the token sheet's font (TWK Lausanne) instead of the Geist drawn in the frame, as the sheet asks for this page.
- On phones the title is centred and the line under it is left-aligned, as drawn.
- "Public information only" uses the same text style as the other list items. The frame draws it slightly larger, which moves the lines after it by 3px.
- On phones the empty phone field reads "Phone" (the frame says "Phone no.") and the domains field matches the size of the other fields.
- The form has the states, checks and messages of the Get a demo page. Both now use `src/components/forms/request-form`. All eight fields are required.
- Two texts are not in the design: "Enter at least one domain", and "to set up your assessment" at the end of the sent message.
- Between 768 and 1279px the asset window sits under its text instead of beside it.
- The illustrations are still. Nothing in Figma describes motion for them.

## Open items

- `DEMO_WEBHOOK_URL` must be set before requests arrive anywhere. They carry the source "attack-surface-assessment" and the domains.
- The country list has the five countries from the Get a demo design.
- Colour contrast: the faint form labels and small labels in the asset window fall below the accessibility minimum, as designed.
- Inter Tight stands in for TWK Lausanne.

## Checked

Chromium and WebKit at 1440 and 393px, Chromium at 320 to 1920px. Every form state on this page and on Get a demo, with a test webhook. Console errors, sideways overflow, build, lint, types. Lighthouse: phone 95 performance, 97 accessibility, 100 best practices, 100 SEO; desktop 100, 97, 100, 100. The accessibility points are the colour contrast noted above.

## Not verified

- A real iPhone or Safari.
- Your real webhook.
