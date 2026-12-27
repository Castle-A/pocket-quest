import type { AppText } from "@/content/app";
import { Icon } from "../icons";
import { PetPicture } from "../pet-picture";
import { Phone, TabBar } from "../phone";

/** Blocks of 10 minutes, Monday to Sunday: 4 h 40 away from the screen, 2 h 50 scrolling. */
const AWAY = [4, 3, 5, 4, 3, 6, 3];
const SCROLLED = [3, 2, 4, 2, 2, 3, 1];

function Column({ height, color }: { height: number; color: string }) {
  return (
    <span className="grid flex-1 gap-1">
      {Array.from({ length: height }, (_, i) => (
        <span key={i} className={`h-7.5 ${color}`} />
      ))}
    </span>
  );
}

function Total({ value, name, color }: { value: string; name: string; color: string }) {
  return (
    <p className="flex-1">
      <span className="block font-pixel text-5xl leading-[.8] whitespace-nowrap">{value}</span>
      <span className="mt-2 flex items-center gap-2">
        <span className={`size-3 ${color}`} />
        {name}
      </span>
    </p>
  );
}

export function WeekScreen({ t, tabs, label }: { t: AppText["week"]; tabs: AppText["tabs"]; label: string }) {
  return (
    <Phone label={label} screen="bg-cream">
      <div className="flex flex-1 flex-col">
        <div className="px-6 pt-2">
          <p className="app-title">{t.title}</p>
          <div className="mt-7 flex gap-4">
            <Total value={t.awayTotal} name={t.away} color="bg-cobalt" />
            <Total value={t.scrolledTotal} name={t.scrolled} color="bg-coral" />
          </div>
          <div className="mt-7 flex h-52 items-end gap-3 border-b-2 border-ink">
            {AWAY.map((away, i) => (
              <span key={i} className="flex flex-1 items-end gap-1 pb-1">
                <Column height={away} color="bg-cobalt" />
                <Column height={SCROLLED[i]} color="bg-coral" />
              </span>
            ))}
          </div>
          <div className="mt-2 flex gap-3 text-center text-sm font-semibold">
            {t.days.map((day, i) => (
              <span key={i} className="flex-1">{day}</span>
            ))}
          </div>
        </div>
        <div className="relative mt-auto flex h-54 items-center overflow-hidden bg-cobalt pl-6 text-cream">
          <div className="z-10 w-3/5">
            <p className="flex items-center gap-2 text-2xl leading-tight font-extrabold tracking-tight">{t.streak}</p>
            <p className="mt-3 flex items-start gap-2 leading-snug font-medium">
              <Icon name="shield" className="mt-0.5 size-6 text-sun" />
              {t.shield}
            </p>
          </div>
          <PetPicture pose="cheer" className="absolute -right-12 -bottom-3 size-56 max-w-none" />
        </div>
        <TabBar active="week" labels={tabs} />
      </div>
    </Phone>
  );
}
