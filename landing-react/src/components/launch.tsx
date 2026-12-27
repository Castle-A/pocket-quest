import { AUTHOR_URL, CODE_URL, type Content, type Lang } from "@/content";
import { PetStop } from "@/pet/pet-stop";
import { BigTitle } from "./big-title";
import { LaunchForm } from "./launch-form";

export function Launch({ lang, t }: { lang: Lang; t: Content["launch"] }) {
  return (
    <footer id="launch" data-section className="pixel-edge relative grid min-h-svh content-between gap-12 bg-cobalt px-5 pt-24 pb-6 text-cream [--edge:var(--color-cobalt)] md:px-[6vw] md:pt-32">
      <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
        <div>
          <BigTitle as="h2" lines={t.title} />
          <p className="mt-6 text-lg md:text-xl">{t.text}</p>
          <LaunchForm lang={lang} t={t} />
        </div>
        <PetStop className="order-first mx-auto aspect-square w-[min(48vw,28svh)] md:order-none md:w-[min(30vw,52svh)]" />
      </div>
      <div className="flex flex-wrap justify-between gap-x-8 border-t-2 border-cream/40 pt-3">
        <p className="leading-11">
          {t.by} <a href={AUTHOR_URL} className="link font-semibold">Castle-A</a>
        </p>
        <a href="#day" className="link leading-11 font-semibold">{t.again}</a>
        <a href={CODE_URL} className="link leading-11 font-semibold">{t.code}</a>
      </div>
    </footer>
  );
}
