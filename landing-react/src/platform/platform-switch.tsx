"use client";

import { PLATFORMS, setPlatform, usePlatform } from "./platform";

const NAMES = { ios: "iPhone", android: "Android" } as const;

/** Shows every phone and watch of the page as an iPhone and Apple Watch, or as an Android phone and Wear OS watch. */
export function PlatformSwitch({ label }: { label: string }) {
  const current = usePlatform();
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full bg-ink p-1 text-cream">
      {PLATFORMS.map((platform) => (
        <button key={platform} type="button" aria-pressed={platform === current} onClick={() => setPlatform(platform)} className="min-h-11 rounded-full px-5 font-bold transition-colors aria-pressed:bg-sun aria-pressed:text-ink">
          {NAMES[platform]}
        </button>
      ))}
    </div>
  );
}
