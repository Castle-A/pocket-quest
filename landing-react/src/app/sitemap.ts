import type { MetadataRoute } from "next";
import { LANGS, pathOf, SITE_URL } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.map((lang) => ({ url: SITE_URL + pathOf(lang) }));
}
