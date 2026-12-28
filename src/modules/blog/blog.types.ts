export type Accent = "lilac" | "orange" | "green";

export type Topic =
  "Research" | "Vulnerabilities" | "Attack surface" | "Product" | "Guides";

type Article = {
  slug: string;
  title: string;
  topic: Topic;
  accent: Accent;
};

export type Post = Article & {
  /** Date and reading time, e.g. "12 Nov | 2 min read". */
  meta: string;
};

export type PostWithImage = Post & {
  image: { src: string; width: number; height: number };
};

export type ArchivedPost = Article & {
  /** ISO date, e.g. "2026-07-22". */
  date: string;
};
