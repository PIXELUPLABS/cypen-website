import type { Route } from "next";

/** Text may hold `**bold**` and `[label](address)`, see `RichText`. */
type Text = string;

export type LegalTable = {
  type: "table";
  columns: readonly string[];
  rows: readonly (readonly Text[])[];
  /** Too wide for a phone, where each row becomes a card. */
  isWide?: boolean;
};

export type LegalBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: Text }
  /** A numbered clause, like "2.1". */
  | { type: "clause"; number: string; text: Text }
  /** Items that start with "(a)" keep that as their marker. */
  | { type: "list"; items: readonly Text[] }
  | LegalTable;

export type LegalSection = {
  /** The section's address on the page. */
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalDocument = {
  title: string;
  updated: string;
  path: Route;
  intro: readonly Text[];
  sections: readonly LegalSection[];
};

export type ContentsEntry = Pick<LegalSection, "id" | "title">;
