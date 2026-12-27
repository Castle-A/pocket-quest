import type { Lang } from "@/content";
import { de } from "./de";
import { en, type AppText } from "./en";
import { fr } from "./fr";

export type { AppText };
export const appText: Record<Lang, AppText> = { en, fr, de };
