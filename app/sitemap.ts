import type { MetadataRoute } from "next";
import { pageMeta, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pageMeta).map(({ path }) => ({
    url: new URL(path, site.origin).href,
  }));
}
