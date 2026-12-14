import type { MetadataRoute } from "next";
import { navigation } from "./lib/company";
import { siteUrl } from "./lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? navigation.map(({ href }) => ({ url: siteUrl + href })) : [];
}
