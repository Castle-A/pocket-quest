"use client";

import { useEffect, useRef } from "react";
import { useDay } from "@/day/day-context";
import { petLevel } from "@/day/wallet";
import type { PetScene } from "./scene";

const GESTURES = ["pointermove", "pointerdown", "scroll", "keydown"] as const;

/** Resolves at the visitor's first gesture: until then the still pictures look the same, and the page stays light. */
const firstGesture = (signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    for (const type of GESTURES) addEventListener(type, () => resolve(), { once: true, passive: true, signal });
  });

/** Brings the pet to life in 3D at the first gesture. Without WebGL, or when it draws too slowly, the still pictures of `PetStop` take its place. */
export function PetCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<PetScene | null>(null);
  const { day, scrolls } = useDay();
  const level = petLevel(day);
  const firstLevel = useRef(level);

  useEffect(() => {
    let cancelled = false;
    const listening = new AbortController();
    const root = document.documentElement;
    const stop = () => {
      cancelled = true;
      listening.abort();
      scene.current?.dispose();
      scene.current = null;
      root.classList.remove("pet-ready");
    };
    firstGesture(listening.signal)
      .then(() => import("./scene"))
      .then(({ createScene }) => {
        listening.abort();
        if (cancelled || !canvas.current) return;
        scene.current = createScene({
          canvas: canvas.current,
          stops: [...document.querySelectorAll<HTMLElement>("[data-pet-stop]")],
          still: matchMedia("(prefers-reduced-motion: reduce)").matches,
          onReady: () => root.classList.add("pet-ready"),
          onSlow: stop,
        });
        scene.current.setLevel(firstLevel.current);
      })
      .catch(() => root.classList.remove("pet-ready"));
    return stop;
  }, []);

  useEffect(() => {
    firstLevel.current = level;
    scene.current?.setLevel(level);
  }, [level]);

  useEffect(() => {
    if (scrolls > 0) scene.current?.nap();
  }, [scrolls]);

  return <canvas ref={canvas} aria-hidden="true" className="pet-canvas pointer-events-none fixed top-0 left-0 z-20" />;
}
