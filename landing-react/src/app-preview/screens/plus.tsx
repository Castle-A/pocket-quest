import type { AppText } from "@/content/app";
import { Icon } from "../icons";
import { PetPicture } from "../pet-picture";
import { Phone } from "../phone";

export function PlusScreen({ t, label }: { t: AppText["plus"]; label: string }) {
  return (
    <Phone label={label} tone="light" screen="bg-ink text-cream">
      <div className="flex flex-1 flex-col px-6 pb-10 text-cream">
        <PetPicture pose="cheer" className="mx-auto -mt-6 -mb-6 size-56 max-w-none" />
        <p className="text-5xl leading-[.95] font-extrabold tracking-[-.045em] text-balance">{t.title}</p>
        <ul className="mt-5 grid gap-2.5 text-lg leading-snug">
          {t.points.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <Icon name="tick" className="mt-0.5 size-6 text-sun" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-3">
          <p className="rounded-[4.5cqw] bg-cream/12 p-4">
            {t.month}
            <span className="mt-2 block font-pixel text-5xl leading-[.8]">{t.monthPrice}</span>
          </p>
          <p className="rounded-[4.5cqw] bg-sun p-4 text-ink">
            {t.year}
            <span className="mt-2 block font-pixel text-5xl leading-[.8]">{t.yearPrice}</span>
            <span className="mt-2 block text-sm font-semibold">{t.saving}</span>
          </p>
        </div>
        <p className="app-button mt-4 bg-cream text-ink">{t.action}</p>
        <p className="pt-4 text-center font-semibold">{t.back}</p>
      </div>
    </Phone>
  );
}
