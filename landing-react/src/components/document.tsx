import { Bricolage_Grotesque, Jersey_10 } from "next/font/google";
import type { ReactNode } from "react";
import type { Lang } from "@/content";
import { PLATFORM_SCRIPT } from "@/platform/script";
import "@/app/globals.css";

const text = Bricolage_Grotesque({ subsets: ["latin", "latin-ext"], variable: "--font-text" });
const pixel = Jersey_10({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-pixelify" });

export function Document({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${text.variable} ${pixel.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PLATFORM_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
