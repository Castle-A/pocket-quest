"use client";

import { TodayScreen } from "@/app-preview/screens/today";
import type { Content, Lang } from "@/content";
import { appText } from "@/content/app";
import { useDay } from "@/day/day-context";
import { balance, earned, petLevel } from "@/day/wallet";
import { PetStop } from "@/pet/pet-stop";

/** The playable day: the phone is the real screen, the big chick beside it reacts. */
export function DaySection({ lang, t }: { lang: Lang; t: Content["day"] }) {
  const { day, toggle, spend, reset } = useDay();
  const total = earned(day);
  const message = total > 0 && balance(day) === 0 ? t.empty : t.states[petLevel(day)];
  return (
    <section id="day" data-section className="pixel-edge relative bg-cream px-5 py-24 text-ink [--edge:var(--color-cream)] md:px-[6vw] md:py-32">
      <div className="grid items-center gap-x-[7vw] gap-y-10 md:grid-cols-[1.1fr_minmax(0,24rem)]">
        <div>
          <h2 className="section-title">{t.title}</h2>
          <p className="mt-4 text-lg md:text-xl">{t.text}</p>
          <div className="mt-8 flex items-center gap-5 md:mt-12 md:gap-8">
            <PetStop className="aspect-square w-[32vw] max-w-44 shrink-0 md:w-[min(22vw,40svh)] md:max-w-none" />
            <div>
              <p aria-live="polite" className="max-w-sm text-xl leading-snug font-bold text-pretty md:text-3xl md:tracking-tight">{message}</p>
              <button type="button" onClick={reset} disabled={total === 0} className="link mt-2 leading-11 font-semibold disabled:opacity-40">{t.reset}</button>
            </div>
          </div>
        </div>
        <TodayScreen t={appText[lang]} labels={t} day={day} live={{ toggle, spend }} className="mx-auto max-w-96" />
      </div>
    </section>
  );
}
