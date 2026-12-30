export type ReportSection = {
  title: string;
  /** The page of the report shown for this tab. */
  image: string;
  /** Drawn for the small size, where the design has one. */
  phoneImage?: string;
  audience: string;
  text?: string;
  /** What the page covers. The numbers match the markers on the page. */
  contents: readonly string[];
};
