import type { Content } from "@/content";
import { PetStop } from "@/pet/pet-stop";

export function Faq({ t }: { t: Content["faq"] }) {
  return (
    <section id="faq" data-section className="pixel-edge relative bg-cream px-5 py-24 text-ink [--edge:var(--color-cream)] md:grid md:grid-cols-[1.35fr_1fr] md:gap-[6vw] md:px-[6vw] md:py-36">
      <div>
        <h2 className="section-title">{t.title}</h2>
        <div className="mt-10 border-t-2 border-ink">
          {t.items.map((item, i) => (
            <details key={item.q} open={i === 0} className="border-b-2 border-ink">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-xl font-bold tracking-tight md:text-2xl">{item.q}</summary>
              <p className="max-w-xl pb-6 text-lg leading-relaxed text-ink/80 text-pretty">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <PetStop className="mx-auto mt-12 aspect-square w-[44vw] max-w-52 self-center md:mt-0 md:w-[min(24vw,42svh)] md:max-w-none" />
    </section>
  );
}
