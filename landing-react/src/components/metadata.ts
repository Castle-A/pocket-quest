import type { Metadata } from "next";
import { content, LANGS, pathOf, screensPathOf, SITE_URL, type Lang } from "@/content";

function pageMetadata(lang: Lang, title: string, description: string, address: (lang: Lang) => string): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: address(lang),
      languages: { ...Object.fromEntries(LANGS.map((other) => [other, address(other)])), "x-default": address("en") },
    },
    openGraph: { title, description, url: address(lang), locale: lang, type: "website", siteName: "QuestPocket", images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
  };
}

export const metadataFor = (lang: Lang) => pageMetadata(lang, content[lang].meta.title, content[lang].meta.description, pathOf);
export const screensMetadataFor = (lang: Lang) => pageMetadata(lang, `${content[lang].board.title} | QuestPocket`, content[lang].board.text, screensPathOf);
