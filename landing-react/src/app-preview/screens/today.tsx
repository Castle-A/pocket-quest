import type { AppText } from "@/content/app";
import { DAILY_GOAL, duration, earned, minutesAway, petLevel, QUESTS, toGive, type Day, type QuestId } from "@/day/care";
import { Blocks } from "../blocks";
import { Icon } from "../icons";
import { PetPicture, poseOf } from "../pet-picture";
import { Phone, TabBar } from "../phone";

type Labels = { xp: string; away: string; hour: string; minute: string; feed: string };
/** Given on the playable phone only: elsewhere the screen is a picture. */
type Live = { toggle: (id: QuestId) => void; feed: () => void };
type Props = { t: AppText; labels: Labels; day: Day; label?: string; live?: Live; eager?: boolean; className?: string };

export function TodayScreen({ t, labels, day, label, live, eager, className }: Props) {
  const left = toGive(day);
  const total = earned(day);
  return (
    <Phone label={label} tone="light" screen="bg-cobalt" className={className}>
      <div className="flex items-center justify-between px-6 text-cream">
        <p className="app-title">{t.today.title}</p>
        <p className="flex items-center gap-1.5 rounded-full bg-cream/15 px-3 py-1.5 text-sm font-semibold">
          <Icon name="flame" className="size-4 text-sun" />
          {t.today.streak}
        </p>
      </div>
      <div className="relative h-46 shrink-0">
        <div className="ground absolute inset-x-0 -bottom-px h-10 text-sun" />
        <PetPicture key={petLevel(day)} pose={poseOf(petLevel(day))} eager={eager} className="pet-pop absolute bottom-0.5 left-1/2 size-50 max-w-none -translate-x-1/2" />
      </div>
      <div className="flex flex-1 flex-col bg-cream">
        <div className="px-6 pt-3">
          <div className="flex items-end justify-between">
            <p className="font-pixel text-8xl leading-[.72] tabular-nums">
              {left}<span className="ml-2 text-3xl">XP</span>
            </p>
            <p className="text-right text-sm leading-tight font-semibold">
              {labels.xp}
              <span className="block font-normal text-ink/70">
                {labels.away.replace("{time}", duration(minutesAway(day), labels.hour, labels.minute))}
              </span>
            </p>
          </div>
          <div className="mt-3">
            <Blocks count={DAILY_GOAL / 5} filled={left / 5} used={total / 5} className="h-3" />
          </div>
        </div>
        <ul className="mt-1 px-6">
          {QUESTS.map(({ id, xp }) => {
            const done = day.done.includes(id);
            return (
              <li key={id} className="border-b border-ink/15 last:border-0">
                <label className={`flex h-13 items-center gap-3 ${live ? "cursor-pointer" : ""}`}>
                  <input type="checkbox" checked={done} readOnly={!live} onChange={live ? () => live.toggle(id) : undefined} className="tick" />
                  <Icon name={id} className="size-5 text-cobalt" />
                  <span className="flex-1 font-semibold">{t.today.quests[id]}</span>
                  <span className={`font-pixel text-2xl leading-none ${done ? "text-cobalt" : "text-ink/60"}`}>+{xp}</span>
                </label>
              </li>
            );
          })}
        </ul>
        <button type="button" disabled={live ? left === 0 : undefined} onClick={live?.feed} className="app-button mx-6 mt-auto mb-3 bg-ink text-cream">
          {labels.feed}
        </button>
        <TabBar active="today" labels={t.tabs} />
      </div>
    </Phone>
  );
}
