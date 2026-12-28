import type { MetadataRoute, Route } from "next";
import { siteConfig } from "@/config/site";

/** Add every public, indexable page here. */
const routes: Route[] = ["/", "/about", "/blog", "/demo", "/report"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }));
}
