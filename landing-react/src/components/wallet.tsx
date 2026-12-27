"use client";

import type { Content } from "@/content";
import { useDay } from "@/day/day-context";
import { balance, DAILY_CAP, earned, petLevel } from "@/day/wallet";

const BLOCKS = 12;

export function Wallet({ t }: { t: Content["day"] }) {
  const { day, spend, reset } = useDay();
  const left = balance(day);
  const total = earned(day);
  const perBlock = DAILY_CAP / BLOCKS;
  const message = total > 0 && left === 0 ? t.empty : t.states[petLevel(day)];

  return (
    <div className="contents md:mt-4 md:block">
      <div>
        <p className="font-semibold">{t.wallet}</p>
        <p className="font-pixel text-7xl leading-[.8] tabular-nums md:text-[7rem]">
          {left} <span className="text-2xl md:text-5xl">{t.minutes}</span>
        </p>
      </div>
      <div className="col-span-2">
        <div aria-hidden="true" className="flex gap-1 md:mt-5">
          {Array.from({ length: BLOCKS }, (_, i) => {
            const until = (i + 1) * perBlock;
            const color = until <= left ? "bg-cobalt" : until <= total ? "bg-cobalt/30" : "bg-ink/12";
            return <span key={until} className={`h-5 flex-1 transition-colors ${color}`} />;
          })}
        </div>
        <p className="mt-2 text-ink/70">
          {total} {t.of.replace("{cap}", String(DAILY_CAP))}
        </p>
        <p aria-live="polite" className="mt-4 min-h-14 text-lg leading-snug font-medium text-pretty">{message}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
          <button type="button" onClick={spend} disabled={left === 0} className="button bg-ink text-cream">{t.spend}</button>
          <button type="button" onClick={reset} disabled={total === 0} className="link leading-11 font-semibold disabled:opacity-40">{t.reset}</button>
        </div>
      </div>
    </div>
  );
}
