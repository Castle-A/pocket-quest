import type { Content } from "@/content";
import { Hourglass } from "@/hourglass/hourglass";
import { VisitClock } from "@/hourglass/visit-clock";

export function TimeSection({ t }: { t: Content["time"] }) {
  return (
    <section id="time" className="pixel-edge relative bg-sky px-5 py-24 text-ink [--edge:var(--color-sky)] md:px-[6vw] md:py-32">
      <div className="grid items-center gap-x-[6vw] gap-y-14 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="section-title">{t.title}</h2>
          <p className="mt-4 mb-12 max-w-lg text-lg text-pretty md:mb-16 md:text-xl">{t.text}</p>
          <VisitClock label={t.label} pages={t.pages} />
        </div>
        <Hourglass label={t.turn} />
      </div>
    </section>
  );
}
