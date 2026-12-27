"use client";

import type { Content } from "@/content";
import { useDay } from "@/day/day-context";
import { QUESTS } from "@/day/wallet";
import { PetStop } from "@/pet/pet-stop";
import { Wallet } from "./wallet";

export function DaySection({ t }: { t: Content["day"] }) {
  const { day, toggle } = useDay();
  return (
    <section id="day" data-section className="pixel-edge relative bg-cream px-5 py-24 text-ink [--edge:var(--color-cream)] md:px-[6vw] md:py-32">
      <div className="grid gap-x-[6vw] gap-y-10 md:grid-cols-[1.15fr_1fr]">
        <div>
          <h2 className="section-title">{t.title}</h2>
          <p className="mt-4 text-lg md:text-xl">{t.text}</p>
        </div>
        <ul className="order-last border-t-2 border-ink md:order-none md:col-start-1">
          {QUESTS.map(({ id, minutes }) => {
            const done = day.done.includes(id);
            return (
              <li key={id} className="border-b-2 border-ink">
                <label className="group flex cursor-pointer items-center gap-4 py-4 md:py-5">
                  <input type="checkbox" checked={done} onChange={() => toggle(id)} className="tick" />
                  <span className="flex-1">
                    <span className="block text-xl font-bold tracking-tight md:text-2xl">{t.quests[id].title}</span>
                    <span className="text-ink/70">{t.quests[id].note}</span>
                  </span>
                  <span className={`font-pixel text-2xl whitespace-nowrap md:text-3xl ${done ? "text-cobalt" : "text-ink/60"}`}>+{minutes}</span>
                </label>
              </li>
            );
          })}
        </ul>
        <div className="grid grid-cols-[auto_1fr] items-center gap-5 md:sticky md:top-24 md:col-start-2 md:row-span-2 md:row-start-1 md:block md:self-start">
          <PetStop className="aspect-square w-[34vw] max-w-44 md:mx-auto md:w-[min(24vw,34svh)] md:max-w-none" />
          <Wallet t={t} />
        </div>
      </div>
    </section>
  );
}
