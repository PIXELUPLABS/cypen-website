# Partners (`/partners`)

**Status:** done with open items. Desktop (1440) and mobile (393) are built from design, tablet is derived.

## Decisions

- The reseller card says "Resell Cypen to your customers…", as in the mobile frame. The desktop frame says "Reseller Cypen", which looks like a typo.
- Section headings use the token sheet: 28px on phones, where this frame draws 24px, and -3% letter spacing.
- "Become a partner" scrolls to the form on the page.
- "Reseller" is chosen to begin with, as drawn. The choice is sent with the request as `partnerType`.
- No form states are drawn for this page, so it uses those of the Get a demo page. The sent message ends "to talk about partnering", which is not in the design.
- The handshake follows the motion note in Figma: scattered letters fade between 16% and 40% white, 2.4 to 3.6 seconds a fade. It rests off screen, and shows the drawn artwork with reduced motion.
- The glow on the code beside the form is baked into its image. The effect Figma uses does not run in browsers yet.
- On screens wider than the design the handshake's sleeves carry on and the green art stays at the screen edges. The purple bands stay beside the card as drawn and carry on outwards, in the same beads and marks, so the edges Figma hides behind the card never show.
- Between 768 and 1279px the four reasons are two by two.

## Open items

- `DEMO_WEBHOOK_URL` must be set before requests arrive anywhere. They carry the source "partners".
- The country list has the five countries from the Get a demo design.
- Colour contrast: the faint form labels fall below the accessibility minimum, as designed.
- Inter Tight stands in for TWK Lausanne.

## Checked

Chromium and WebKit at 1440 and 393px, Chromium at 320 to 2560px. Every form state here, on Get a demo and on the attack surface assessment, with a test webhook. Keyboard use, reduced motion, console errors, sideways overflow, build, lint, types. Lighthouse, phone and desktop: 100 performance, 96 accessibility, 100 best practices, 100 SEO. The accessibility points are the colour contrast noted above.

## Not verified

- A real iPhone or Safari.
- Your real webhook.
