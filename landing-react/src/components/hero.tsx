import type { Content } from "@/content";
import { PetStop } from "@/pet/pet-stop";
import { BigTitle } from "./big-title";

export function Hero({ t }: { t: Content["hero"] }) {
  return (
    <section id="top" data-section className="hero relative grid min-h-svh content-end gap-x-8 bg-cobalt px-5 pt-20 pb-12 text-cream md:grid-cols-[1.15fr_1fr] md:content-center md:px-[6vw] md:pt-24 md:pb-14">
      <div>
        <p className="rise font-pixel text-2xl text-sun md:text-3xl">{t.status}</p>
        <BigTitle as="h1" lines={t.title} className="mt-3" />
        <p className="rise mt-5 max-w-md text-lg leading-relaxed text-pretty [animation-delay:.35s] md:text-xl">{t.text}</p>
        <div className="hero-actions rise mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 [animation-delay:.45s]">
          <a href="#day" className="button bg-sun text-ink">{t.cta}</a>
          <a href="#launch" className="link leading-11 font-semibold">{t.launch}</a>
        </div>
      </div>
      <PetStop className="order-first mx-auto aspect-square w-[min(52vw,27svh)] self-center md:order-none md:w-[min(40vw,70svh)]" />
    </section>
  );
}
