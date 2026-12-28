export type ReportSection = {
  title: string;
  /** The page of the report shown for this tab. */
  image: string;
  audience: string;
  text?: string;
  /** What the page covers. The numbers match the markers on the page. */
  contents: readonly string[];
};
