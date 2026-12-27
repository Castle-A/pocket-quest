import type { AppText } from "@/content/app";
import { PetPicture } from "../pet-picture";
import { Phone } from "../phone";

export function WelcomeScreen({ t, label }: { t: AppText["welcome"]; label: string }) {
  return (
    <Phone label={label} tone="light" screen="bg-cobalt text-cream">
      <div className="relative flex flex-1 flex-col text-cream">
        <p className="px-7 pt-6 text-5xl leading-[.95] font-extrabold tracking-[-.045em] text-balance">{t.title}</p>
        <div className="relative mt-auto h-86">
          <div className="ground absolute inset-x-0 -bottom-px h-20 text-sun" />
          <PetPicture pose="egg" className="absolute bottom-0 left-1/2 size-92 max-w-none -translate-x-1/2" />
        </div>
        <div className="bg-sun px-6 pt-2 pb-10 text-center text-ink">
          <p className="text-lg text-balance">{t.text}</p>
          <p className="app-button mt-5 bg-ink text-cream">{t.action}</p>
          <p className="pt-4 font-semibold">{t.login}</p>
        </div>
      </div>
    </Phone>
  );
}
