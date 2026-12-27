import { content, type Lang } from "@/content";
import { DayProvider } from "@/day/day-context";
import { PetCanvas } from "@/pet/pet-canvas";
import { DaySection } from "./day-section";
import { Faq } from "./faq";
import { Header } from "./header";
import { Hero } from "./hero";
import { Launch } from "./launch";
import { Rules } from "./rules";
import { Showcase } from "./showcase";
import { TimeSection } from "./time-section";

export function Home({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <DayProvider>
      <Header lang={lang} t={t.nav} />
      <main id="main">
        <Hero lang={lang} t={t.hero} />
        <DaySection lang={lang} t={t.day} />
        <Showcase lang={lang} t={t.showcase} />
        <TimeSection t={t.time} />
        <Rules t={t.rules} />
        <Faq t={t.faq} />
      </main>
      <Launch lang={lang} t={t.launch} />
      <PetCanvas />
    </DayProvider>
  );
}
