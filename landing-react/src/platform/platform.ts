"use client";

import { useSyncExternalStore } from "react";
import { KEY } from "./script";

export const PLATFORMS = ["ios", "android"] as const;
export type Platform = (typeof PLATFORMS)[number];

const CHANGED = "platformchange";

export function setPlatform(platform: Platform) {
  document.documentElement.dataset.platform = platform;
  try {
    sessionStorage.setItem(KEY, platform);
  } catch {
    // private browsing: the choice simply lasts until the next page
  }
  dispatchEvent(new Event(CHANGED));
}

const subscribe = (changed: () => void) => {
  addEventListener(CHANGED, changed);
  return () => removeEventListener(CHANGED, changed);
};

/** The look itself follows `data-platform` in CSS: only the switch needs the value. */
export const usePlatform = (): Platform =>
  useSyncExternalStore(subscribe, () => (document.documentElement.dataset.platform === "android" ? "android" : "ios"), () => "ios");
