import type { AppText } from "@/content/app";
import { PetPicture } from "../pet-picture";
import { Phone } from "../phone";

const CHOICES = [5, 10, 15, 20];
const CHOSEN = 10;

/** Shown when a limited app is opened: the visitor decides how much of the wallet it may take. */
export function GateScreen({ t, label }: { t: AppText["gate"]; label: string }) {
  return (
    <Phone label={label} screen="bg-sun">
      <div className="flex flex-1 flex-col px-6 pb-10">
        <p className="app-title mt-7 text-center text-5xl!">{t.title}</p>
        <div className="relative mx-auto mt-7 h-64 w-60">
          <div className="door absolute inset-0 text-cobalt" />
          <PetPicture pose="band" className="absolute -bottom-5 left-1/2 size-66 max-w-none -translate-x-1/2" />
        </div>
        <div className="mt-auto grid grid-cols-4 gap-2">
          {CHOICES.map((minutes) => (
            <p key={minutes} className={`grid h-19 content-center rounded-[4.5cqw] text-center ${minutes === CHOSEN ? "bg-cobalt text-cream" : "bg-cream"}`}>
              <span className="font-pixel text-5xl leading-[.75]">{minutes}</span>
              <span className="text-sm">{t.min}</span>
            </p>
          ))}
        </div>
        <p className="pt-4 text-center text-lg font-semibold">{t.left}</p>
        <p className="app-button mt-5 bg-ink text-cream">{t.action}</p>
        <p className="pt-4 text-center text-lg font-semibold">{t.back}</p>
      </div>
    </Phone>
  );
}
