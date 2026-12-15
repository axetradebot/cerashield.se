import type { MetadataRoute } from "next";
import { pages } from "@/content";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(pages).map((k) => ({ url: `${site.url}/${k}` }));
}
