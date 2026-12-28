# Cypen

Next.js (App Router), TypeScript, Tailwind CSS.

Set `DEMO_WEBHOOK_URL` to the address that should receive the email and demo forms. Until it is set, they show an error.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Command          | What it does                          |
| ---------------- | ------------------------------------- |
| `npm run dev`    | Development server                    |
| `npm run build`  | Production build                      |
| `npm start`      | Serve the production build            |
| `npm run check`  | Type check, lint and formatting check |
| `npm run format` | Format all files                      |

## Structure

```text
src/
├── app/              Routes only: pages, layouts, metadata files
│   ├── (marketing)/  Public pages sharing the header and footer
│   └── (standalone)/ Public pages without the footer
├── modules/          One folder per feature or page
│   └── home/
│       ├── components/      Sections used only by this module
│       ├── home-page.tsx    Puts the sections together
│       ├── home.content.ts  Copy and data
│       └── index.ts         The only file others may import
├── components/       Shared by several modules
│   ├── ui/           Button, Container...
│   ├── layout/       Header, footer, skip link
│   ├── forms/        Email form and its Server Action
│   └── seo/          JSON-LD
├── assets/           Font files
├── config/           Site details, routes, navigation, environment variables
├── lib/              Shared logic: metadata, fonts, helpers
├── styles/           Global CSS and design tokens
└── types/            Shared types
```

Imports go one way: `app → modules → components → lib / config`. ESLint enforces it.

### Design tokens

Every page uses the values in `src/styles/globals.css`. They come from the
Figma section "Dev handoff · design specs (28 Dec)", node `2247:1930`. When a
frame and that sheet disagree, its "If two frames disagree" table wins.

| Design name                                | In code                                                                |
| ------------------------------------------ | ---------------------------------------------------------------------- |
| bg-page, bg-section, bg-section-alt        | `ink`, `panel`, `panel-raised`                                         |
| bg-navbar, bg-field, bg-field-hover        | `hero`, `control`, `control-hover`                                     |
| bg-hover, bg-light                         | `violet-surface`, `paper`                                              |
| purple, lavender, -light, -text            | `violet`, `lilac`, `lilac-bright`, `lilac-text`                        |
| orange, orange-light, orange-dark          | `amber`, `orange-light`, `rust`                                        |
| green, green-line, error                   | `green`, `green-line`, `red`                                           |
| line-dashed, line-soft                     | `white/25` with `dash-x-fit` or `dash-y-fit` (6 on, 2 off), `white/10` |
| line-nav, line-field, line-button          | `line-nav`, `field`, `control-border`                                  |
| h1 (home page), h1 (other pages)           | `type-display`, `type-page-title`                                      |
| h2, h3                                     | `type-heading`, `type-title`                                           |
| body-lg, body, eyebrow and nav labels, tag | `type-body-lg`, `type-body`, `type-label`, `type-tag`                  |

## Where logic goes

Keep components about markup and put logic beside them, adding files only when needed:

| File in the module  | Contents                                      |
| ------------------- | --------------------------------------------- |
| `hooks/use-*.ts`    | Client state and effects                      |
| `<name>.actions.ts` | Server Actions (`"use server"`)               |
| `<name>.queries.ts` | Data fetching (`"use cache"` where it can be) |
| `<name>.utils.ts`   | Pure functions                                |
| `<name>.types.ts`   | Types                                         |

Hooks shared by several modules go in `src/hooks/`.

## Adding a page

1. Create `src/modules/about/` with `about-page.tsx` and an `index.ts` that exports it.
2. Create `src/app/(marketing)/about/page.tsx`:

   ```tsx
   import { createPageMetadata } from "@/lib/metadata";
   import { AboutPage } from "@/modules/about";

   export const metadata = createPageMetadata({
     title: "About",
     description: "A unique description for this page.",
     path: "/about",
   });

   export default function Page() {
     return <AboutPage />;
   }
   ```

3. Add `/about` to `src/app/sitemap.ts` and, if needed, `src/config/navigation.ts`.

## Responsive rules

- Phone and desktop follow the Figma frames (393px and 1440px). The desktop layout starts at `lg` (1024px).
- Tablets have no design. They use the phone layout with 32px gutters, and pair items side by side where they fit.
- Content stops at 1440px. Backgrounds reach the screen edges.
- Rows that don't fit become swipeable. Nothing is hidden except decoration.

## Fonts

Headings are designed in TWK Lausanne, which needs a licence. Inter Tight stands in, adjusted to match. To swap it, see `src/lib/fonts.ts`.

## Keeping Lighthouse scores high

- Stay on Server Components. Put `"use client"` on the smallest interactive piece.
- Use `next/image` with `alt` and `sizes`, and `preload` only on the main above-the-fold image.
- Use one `h1` per page and don't skip heading levels.
- Load third-party scripts with `next/script`, and add their origins to the CSP in `next.config.ts`.
- Measure `npm run build && npm start`, never `npm run dev`.
