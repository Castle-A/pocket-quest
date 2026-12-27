import type { AppText } from "@/content/app";
import { QUESTS } from "@/day/care";
import { Icon } from "../icons";
import { PetPicture } from "../pet-picture";
import { Phone } from "../phone";

const IDEAS = ["read", "walk", "breathe"] as const;
const CHOSEN = "read";

/** Shown when a limited app is opened: what to do instead comes first, opening it anyway stays possible. */
export function SwapScreen({ t, label }: { t: AppText["swap"]; label: string }) {
  return (
    <Phone label={label} screen="bg-sun">
      <div className="flex flex-1 flex-col px-6 pb-10">
        <p className="app-title mt-6 text-center text-5xl!">{t.title}</p>
        <p className="mt-4 text-center text-lg font-medium">{t.today}</p>
        <div className="relative mx-auto mt-auto h-52 w-60">
          <div className="door absolute inset-0 text-cobalt" />
          <PetPicture pose="band" className="absolute -bottom-4 left-1/2 size-54 max-w-none -translate-x-1/2" />
        </div>
        <ul className="mt-6 grid gap-2">
          {IDEAS.map((id) => (
            <li key={id} className={`flex h-13 items-center gap-3 rounded-[4.5cqw] px-4 text-lg font-semibold ${id === CHOSEN ? "bg-cobalt text-cream" : "bg-cream"}`}>
              <Icon name={id} className="size-6" />
              <span className="flex-1">{t.ideas[id]}</span>
              <span className="font-pixel text-2xl leading-none">+{QUESTS.find((quest) => quest.id === id)!.xp} XP</span>
            </li>
          ))}
        </ul>
        <p className="app-button mt-4 bg-ink text-cream">{t.action}</p>
        <p className="pt-4 text-center text-lg font-semibold">{t.back}</p>
      </div>
    </Phone>
  );
}
