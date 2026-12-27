import type { AppText } from "@/content/app";
import { Blocks } from "../blocks";
import { Icon } from "../icons";
import { PetPicture, type Pose } from "../pet-picture";
import { Phone, TabBar } from "../phone";

const FRIENDS: { pose: Pose; days: number; tint: string }[] = [
  { pose: "crown", days: 23, tint: "bg-sun" },
  { pose: "band", days: 12, tint: "bg-cobalt/25" },
  { pose: "chick", days: 5, tint: "bg-coral/35" },
];

export function GuildScreen({ t, tabs, label }: { t: AppText["guild"]; tabs: AppText["tabs"]; label: string }) {
  return (
    <Phone label={label} screen="bg-cream">
      <div className="flex flex-1 flex-col">
        <p className="app-title px-6 pt-2">{t.title}</p>
        <div className="mt-5 bg-cobalt pt-5 text-cream">
          <div className="px-6">
            <p className="text-2xl leading-tight font-extrabold tracking-tight">{t.challenge}</p>
            <p className="mt-1 mb-3">{t.progress}</p>
            <Blocks count={18} filled={13} on="bg-sun" off="bg-cream/20" />
          </div>
          <div className="relative mt-3 h-36">
            <div className="ground absolute inset-x-0 -bottom-px h-8 text-sun" />
            <PetPicture pose="crown" className="absolute bottom-0 left-2 size-34 max-w-none" />
            <PetPicture pose="cheer" className="absolute bottom-0 left-1/2 size-38 max-w-none -translate-x-1/2" />
            <PetPicture pose="chick" className="absolute right-2 bottom-0 size-34 max-w-none" />
          </div>
        </div>
        <ul className="px-6 pt-2">
          {FRIENDS.map(({ pose, days, tint }, i) => (
            <li key={pose} className="flex items-center gap-4 border-b border-ink/15 py-3 last:border-0">
              <span className={`grid size-14 place-items-center overflow-hidden rounded-[4cqw] ${tint}`}>
                <PetPicture pose={pose} className="size-15 max-w-none" />
              </span>
              <span className="flex-1 text-lg font-bold">{t.friends[i]}</span>
              <span className="flex items-center gap-1.5">
                <Icon name="flame" className="size-5 text-coral" />
                <span className="font-pixel text-3xl leading-none">{days}</span> {t.days}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-auto flex items-center gap-3 px-6 pb-4 text-sm text-ink/75">
          <Icon name="lock" className="size-5 text-cobalt" />
          {t.privacy}
        </p>
        <TabBar active="guild" labels={tabs} />
      </div>
    </Phone>
  );
}
