import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

// The site is one page. The date is that of the build.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, lastModified: new Date() }];
}
