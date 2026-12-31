import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

/*
 * Each file from the design keeps its real name, instead of the name of its
 * constant. `src/styles/globals.css` uses the same names. The variables there
 * add the fallbacks.
 */

/** Headings. */
export const fontDisplay = localFont({
  variable: "--font-display-face",
  src: "../assets/fonts/twk-lausanne-400.woff2",
  weight: "400",
  declarations: [{ prop: "font-family", value: "'TWK Lausanne'" }],
});

/** The few headings that are heavier. Loads only on pages that have one. */
export const fontDisplayMedium = localFont({
  variable: "--font-display-medium-face",
  src: "../assets/fonts/twk-lausanne-500.woff2",
  weight: "500",
  declarations: [{ prop: "font-family", value: "'TWK Lausanne'" }],
  preload: false,
});

/** Body text. */
export const fontSans = localFont({
  variable: "--font-geist-sans",
  src: "../assets/fonts/geist-variable.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-family", value: "'Geist'" }],
});

/** Labels, buttons and navigation. */
export const fontPaperMono = localFont({
  variable: "--font-paper-mono",
  src: "../assets/fonts/paper-mono-variable.woff2",
  weight: "100 800",
  declarations: [{ prop: "font-family", value: "'Paper Mono'" }],
  // Preloading it would compete with the hero.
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
  fontDisplayMedium.variable,
  fontSans.variable,
  fontPaperMono.variable,
  fontMono.variable,
].join(" ");
