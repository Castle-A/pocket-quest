import { de } from "./de";
import { en, type Content } from "./en";
import { fr } from "./fr";

export type { Content };
export const LANGS = ["en", "fr", "de"] as const;
export type Lang = (typeof LANGS)[number];

export const content: Record<Lang, Content> = { en, fr, de };
export const SITE_URL = "https://questpocket.netlify.app";
export const CODE_URL = "https://github.com/Castle-A/pocket-quest";
export const AUTHOR_URL = "https://www.castle-a.com";

/** English lives at the root, the other languages in their own folder. */
export const pathOf = (lang: Lang): string => (lang === "en" ? "/" : `/${lang}/`);
export const screensPathOf = (lang: Lang): string => `${pathOf(lang)}screens/`;
