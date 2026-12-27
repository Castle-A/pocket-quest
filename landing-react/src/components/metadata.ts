import type { Metadata } from "next";
import { content, LANGS, pathOf, SITE_URL, type Lang } from "@/content";

export function metadataFor(lang: Lang): Metadata {
  const { title, description } = content[lang].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: pathOf(lang),
      languages: { ...Object.fromEntries(LANGS.map((other) => [other, pathOf(other)])), "x-default": "/" },
    },
    openGraph: { title, description, url: pathOf(lang), locale: lang, type: "website", siteName: "QuestPocket", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  };
}
