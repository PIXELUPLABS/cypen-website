import type { Route } from "next";

export type FindingRow = {
  label: string;
  tone: "neutral" | "alert" | "fixed";
};

export type SolutionIllustrationName =
  "visibility" | "depth" | "remediate" | "continuous";

export type SolutionStep = {
  name: string;
  /** Small label above the description. */
  label: string;
  description: string;
  href: Route;
  illustration: SolutionIllustrationName;
};

export type HowItWorksItem = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  category: string;
  meta: string;
  title: string;
  href: Route;
  accent: "lilac" | "orange" | "green";
  image: { src: string; width: number; height: number };
  /** The 308×286 crop shown below `lg`. */
  mobileImage: string;
};
