import type { MetadataRoute } from "next";
import { LANGS, pathOf, screensPathOf, SITE_URL } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.flatMap((lang) => [{ url: SITE_URL + pathOf(lang) }, { url: SITE_URL + screensPathOf(lang) }]);
}
