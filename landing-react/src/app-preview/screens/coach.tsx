import type { AppText } from "@/content/app";
import { Icon } from "../icons";
import { PetPicture } from "../pet-picture";
import { Phone, TabBar } from "../phone";

export function CoachScreen({ t, tabs, label }: { t: AppText["coach"]; tabs: AppText["tabs"]; label: string }) {
  return (
    <Phone label={label} screen="bg-cream">
      <div className="flex flex-1 flex-col">
        <div className="flex items-center gap-3 border-b-2 border-ink/12 px-6 pb-3">
          <span className="grid size-14 place-items-center overflow-hidden rounded-full bg-sun">
            <PetPicture pose="chick" className="size-15 max-w-none" />
          </span>
          <p className="app-title">{t.title}</p>
        </div>
        <div className="grid gap-3 px-6 pt-6 text-lg leading-snug">
          <p className="mr-12 rounded-[5cqw] rounded-bl-none bg-white px-5 py-3.5">{t.hello}</p>
          <p className="ml-12 rounded-[5cqw] rounded-br-none bg-cobalt px-5 py-3.5 text-cream">{t.question}</p>
          <p className="mr-12 rounded-[5cqw] rounded-bl-none bg-white px-5 py-3.5">{t.answer}</p>
        </div>
        <div className="mx-6 mt-5 rounded-[5cqw] bg-sun p-5">
          <p className="flex items-center gap-3 text-lg font-bold">
            <Icon name="walk" className="size-8" />
            <span className="flex-1">{t.card}</span>
            <span className="font-pixel text-3xl leading-none">+30 XP</span>
          </p>
          <p className="app-button mt-4 bg-ink text-cream">{t.add}</p>
          <p className="pt-3 text-center font-semibold">{t.other}</p>
        </div>
        <p className="mt-auto pb-4 text-center text-sm text-ink/70">{t.note}</p>
        <TabBar active="coach" labels={tabs} />
      </div>
    </Phone>
  );
}
