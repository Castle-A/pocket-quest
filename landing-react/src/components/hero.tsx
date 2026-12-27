import { content, type Content, type Lang } from "@/content";
import { AppScreen } from "@/app-preview/app-screen";
import { appText } from "@/content/app";
import { PetStop } from "@/pet/pet-stop";
import { BigTitle } from "./big-title";

export function Hero({ lang, t }: { lang: Lang; t: Content["hero"] }) {
  const { board, day } = content[lang];
  return (
    <section id="top" data-section className="hero relative grid gap-x-8 overflow-clip bg-cobalt px-5 pt-24 text-cream md:h-svh md:max-h-240 md:grid-cols-[1.25fr_1fr] md:items-center md:px-[6vw]">
      <div className="hero-text">
        <p className="rise font-pixel text-2xl text-sun md:text-3xl">{t.status}</p>
        <BigTitle as="h1" lines={t.title} className="mt-3" />
        <p className="rise mt-5 max-w-md text-lg leading-relaxed text-pretty [animation-delay:.35s] md:text-xl">{t.text}</p>
        <div className="hero-actions rise mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 [animation-delay:.45s]">
          <a href="#day" className="button bg-sun text-ink">{t.cta}</a>
          <a href="#launch" className="link leading-11 font-semibold">{t.launch}</a>
        </div>
      </div>
      <div className="hero-phone">
        <PetStop className="hero-pet" />
        <AppScreen name="today" t={appText[lang]} labels={day} label={`${board.screens.today.title}: ${board.screens.today.text}`} eager />
      </div>
    </section>
  );
}
