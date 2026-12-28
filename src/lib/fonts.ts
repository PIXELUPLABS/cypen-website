import { Geist, Geist_Mono, Inter_Tight } from "next/font/google";
import localFont from "next/font/local";

/**
 * Headings. The design uses TWK Lausanne (400), a paid font that is not in the
 * repository. Inter Tight stands in until the file is added. To switch, load it
 * here with `localFont` under the same variable, then reset the two `--display-*`
 * values in `src/styles/globals.css`.
 */
export const fontDisplay = Inter_Tight({
  variable: "--font-display-face",
  subsets: ["latin"],
});

/** Body text. */
export const fontSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** Labels, buttons and navigation. Bold stands in for the design's SemiBold. */
export const fontPaperMono = localFont({
  variable: "--font-paper-mono",
  src: [
    { path: "../assets/fonts/paper-mono-regular.woff2", weight: "400" },
    { path: "../assets/fonts/paper-mono-medium.woff2", weight: "500" },
    { path: "../assets/fonts/paper-mono-bold.woff2", weight: "600" },
  ],
  // Three files: preloading them all would compete with the hero.
  preload: false,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});

/** Code-like details inside the finding card. */
export const fontMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const fontVariables = [
  fontDisplay.variable,
  fontSans.variable,
  fontPaperMono.variable,
  fontMono.variable,
].join(" ");
