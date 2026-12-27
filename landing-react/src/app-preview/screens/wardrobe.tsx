import type { AppText } from "@/content/app";
import { Blocks } from "../blocks";
import { PetPicture, type Pose } from "../pet-picture";
import { Phone } from "../phone";

const STAGES: Pose[] = ["egg", "chick", "band", "crown"];

export function WardrobeScreen({ t, label }: { t: AppText["wardrobe"]; label: string }) {
  return (
    <Phone label={label} screen="bg-sky">
      <div className="flex flex-1 flex-col">
        <div className="flex items-end justify-between px-6 pt-2">
          <p className="app-title">{t.title}</p>
          <p className="text-lg font-semibold">{t.level}</p>
        </div>
        <div className="relative mt-auto h-90">
          <div className="ground absolute inset-x-0 -bottom-px h-16 text-cream" />
          <PetPicture pose="crown" className="absolute bottom-3 left-1/2 size-92 max-w-none -translate-x-1/2" />
        </div>
        <div className="bg-cream px-6 pt-5 pb-10">
          <Blocks count={16} filled={11} />
          <p className="mt-2 text-ink/75">{t.next}</p>
          <div className="mt-5 grid grid-cols-4 gap-2">
            {STAGES.map((pose, i) => (
              <div key={pose} className={`grid justify-items-center rounded-[4.5cqw] pb-2 text-sm font-semibold ${pose === "crown" ? "bg-cobalt text-cream" : "bg-ink/8"}`}>
                <PetPicture pose={pose} className="size-19 max-w-none" />
                {t.stages[i]}
              </div>
            ))}
          </div>
          <p className="app-button mt-5 bg-ink text-cream">{t.action}</p>
        </div>
      </div>
    </Phone>
  );
}
