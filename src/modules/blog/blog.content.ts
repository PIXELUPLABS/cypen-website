import type { ArchivedPost, Post, PostWithImage, Topic } from "./blog.types";

export const blogIntro = {
  desktop: {
    title: "Blog",
    text: "Security research, product updates and practical insights to help you reduce your attack surface exposure.",
  },
  mobile: {
    title: "Research, findings and field notes",
    text: "What we’re learning about attack surfaces, exposure and how autonomous adversaries actually operate.",
  },
};

export const topics: readonly Topic[] = [
  "Research",
  "Vulnerabilities",
  "Attack surface",
  "Product",
  "Guides",
];

/** The design uses one placeholder article four times. */
const placeholderPost = {
  slug: "why-good-security-starts-with-better-questions",
  title: "Why good security starts with better questions",
  topic: "Research",
  meta: "12 Nov | 2 min read",
} as const;

export const featuredPost: Post = { ...placeholderPost, accent: "lilac" };

export const latestPosts: readonly PostWithImage[] = [
  {
    ...placeholderPost,
    accent: "lilac",
    image: { src: "/images/blog/post-lilac-pattern", width: 999, height: 999 },
  },
  {
    ...placeholderPost,
    accent: "orange",
    image: { src: "/images/blog/post-orange-pattern", width: 999, height: 598 },
  },
  {
    ...placeholderPost,
    accent: "green",
    image: { src: "/images/blog/post-green-pattern", width: 999, height: 286 },
  },
];

export const archivedPosts: readonly ArchivedPost[] = [
  {
    slug: "credential-stuffing-campaign",
    title: "Inside a credential-stuffing campaign we watched for 30 days",
    topic: "Research",
    accent: "orange",
    date: "2026-07-22",
  },
  {
    slug: "cloud-misconfigurations",
    // The no-break space keeps "every cloud" together, as in the design.
    title: "Five misconfigurations we find in almost every\u00a0cloud estate",
    topic: "Vulnerabilities",
    accent: "orange",
    date: "2026-06-10",
  },
  {
    slug: "mapping-an-attack-surface",
    title: "Mapping an attack surface from a single domain",
    topic: "Attack surface",
    accent: "green",
    date: "2026-05-07",
  },
  {
    slug: "cypens-first-year",
    title: "Cypen’s first year: what we built and why",
    topic: "Product",
    accent: "lilac",
    date: "2026-04-15",
  },
  {
    slug: "how-to-read-a-penetration-test-report",
    title: "How to read a penetration test report",
    topic: "Guides",
    accent: "green",
    date: "2026-03-03",
  },
];
