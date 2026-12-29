import type { Metadata, Route } from "next";
import { siteConfig } from "@/config/site";

/** `src/app/opengraph-image.jpg`. Pages without this helper get it from Next.js. */
const defaultImage = {
  url: "/opengraph-image.jpg",
  alt: "Cypen: See your product with attacker mindset.",
};

type PageMetadataOptions = {
  /** Omit on the home page to use the default site title. */
  title?: string;
  description?: string;
  path: Route;
  /** Social share image, 1200x630. Defaults to the one for the whole site. */
  image?: { url: string; alt: string };
  noIndex?: boolean;
};

/**
 * Builds consistent title, canonical, Open Graph and Twitter tags for a page.
 *
 * `openGraph` and `twitter` are replaced (not merged) by child segments, which
 * is why every page should go through this helper.
 */
export function createPageMetadata({
  title,
  description = siteConfig.description,
  path,
  image = defaultImage,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const socialTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title;
  const images = [{ ...image, width: 1200, height: 630 }];

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: socialTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images,
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}
