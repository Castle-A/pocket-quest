import type { AppText } from "@/content/app";
import { Dial } from "../dial";
import { PetPicture } from "../pet-picture";
import { Phone } from "../phone";

export function FocusScreen({ t, label }: { t: AppText["focus"]; label: string }) {
  return (
    <Phone label={label} tone="light" screen="bg-ink text-cream">
      <div className="flex flex-1 flex-col items-center px-6 pb-11 text-center text-cream">
        <p className="app-title mt-7">{t.quest}</p>
        <p className="mt-2 text-lg text-cream/75">{t.paused}</p>
        <div className="relative mt-9 size-80">
          <Dial done={13 / 40} />
          <PetPicture pose="sleep" className="absolute inset-0 m-auto size-64" />
        </div>
        <p className="mt-7 font-pixel text-8xl leading-[.75] text-sun">16:52</p>
        <p className="mt-3 text-lg">{t.left}</p>
        <p className="mt-auto pb-4 text-lg font-semibold text-sun">{t.reward}</p>
        <p className="app-button w-full border-2 border-cream/35">{t.action}</p>
      </div>
    </Phone>
  );
}
