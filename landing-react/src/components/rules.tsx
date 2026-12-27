import type { Content } from "@/content";
import { PetStop } from "@/pet/pet-stop";

export function Rules({ t }: { t: Content["rules"] }) {
  return (
    <section id="rules" data-section className="pixel-edge relative bg-ink px-5 py-24 text-cream [--edge:var(--color-ink)] md:grid md:grid-cols-[1fr_1.35fr] md:gap-[6vw] md:px-[6vw] md:py-36">
      <div className="mb-14 flex items-center justify-between gap-4 md:sticky md:top-28 md:mb-0 md:block md:self-start">
        <h2 className="section-title">{t.title}</h2>
        <PetStop className="aspect-square w-[32vw] max-w-40 shrink-0 md:mt-12 md:w-[min(26vw,44svh)] md:max-w-none" />
      </div>
      <ol className="grid gap-16 md:gap-[22svh] md:py-[8svh]">
        {t.items.map((rule, i) => (
          <li key={rule.title}>
            <span aria-hidden="true" className="font-pixel text-5xl text-sun md:text-7xl">{i + 1}</span>
            <h3 className="mt-3 text-4xl leading-none font-extrabold tracking-[-.035em] text-balance md:text-6xl">{rule.title}</h3>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/80 text-pretty md:text-xl">{rule.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
