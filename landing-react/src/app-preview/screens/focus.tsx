import type { AppText } from "@/content/app";
import { PetPicture } from "../pet-picture";
import { Phone } from "../phone";

const MARKS = 40;
const DONE = 13;

/** Dial made of pixels: one square per slice of the session. */
function Dial() {
  return (
    <svg viewBox="-50 -50 100 100" className="absolute inset-0 size-full">
      {Array.from({ length: MARKS }, (_, i) => {
        const angle = (i / MARKS) * Math.PI * 2 - Math.PI / 2;
        const [x, y] = [Math.cos(angle) * 45, Math.sin(angle) * 45].map((value) => Math.round(value * 10) / 10);
        return <rect key={i} x={x - 2.2} y={y - 2.2} width="4.4" height="4.4" className={i < DONE ? "fill-sun" : "fill-cream/20"} />;
      })}
    </svg>
  );
}

export function FocusScreen({ t, label }: { t: AppText["focus"]; label: string }) {
  return (
    <Phone label={label} tone="light" screen="bg-ink text-cream">
      <div className="flex flex-1 flex-col items-center px-6 pb-11 text-center text-cream">
        <p className="app-title mt-7">{t.quest}</p>
        <p className="mt-2 text-lg text-cream/75">{t.paused}</p>
        <div className="relative mt-9 size-80">
          <Dial />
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
