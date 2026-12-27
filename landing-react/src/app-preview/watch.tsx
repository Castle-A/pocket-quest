import type { AppText } from "@/content/app";
import { Dial } from "./dial";
import { PetPicture } from "./pet-picture";

export const WATCH_SCREENS = ["care", "nudge", "focus"] as const;
export type WatchScreen = (typeof WATCH_SCREENS)[number];

/** A watch laid out on a 200 point wide screen: square like an Apple Watch, or round like most Wear OS watches (see `.watch` in app-preview.css). */
export function Watch({ screen, t, label, className = "" }: { screen: WatchScreen; t: AppText; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`watch ${className}`}>
      <div aria-hidden="true" className="watch-case">
        <div className="watch-screen">
          {screen === "care" && (
            <>
              <Dial done={50 / 80} />
              <PetPicture pose="band" className="size-25 max-w-none" />
              <p className="font-pixel text-3xl leading-[.8]">50 XP</p>
            </>
          )}
          {screen === "focus" && (
            <>
              <Dial done={13 / 40} />
              <PetPicture pose="sleep" className="size-22 max-w-none" />
              <p className="font-pixel text-5xl leading-[.75] text-sun">16:52</p>
              <p className="mt-2 text-sm font-semibold">{t.watch.focus}</p>
            </>
          )}
          {screen === "nudge" && (
            <>
              <PetPicture pose="cheer" className="-mt-2 size-21 max-w-none" />
              <p className="max-w-34 text-lg leading-tight font-extrabold tracking-tight text-balance">{t.watch.ask}</p>
              <p className="mt-2.5 rounded-full bg-sun px-4 py-2 text-base leading-none font-bold text-ink">{t.watch.go}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
