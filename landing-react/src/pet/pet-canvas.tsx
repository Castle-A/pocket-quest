"use client";

import { useEffect, useRef } from "react";
import { useDay } from "@/day/day-context";
import { petLevel } from "@/day/wallet";
import type { PetScene } from "./scene";

/** Resolves once the page has loaded and the browser has nothing more urgent to do. */
const pageSettled = () =>
  new Promise<void>((resolve) => {
    const whenIdle = () => ("requestIdleCallback" in window ? requestIdleCallback(() => resolve(), { timeout: 1500 }) : setTimeout(resolve, 200));
    if (document.readyState === "complete") whenIdle();
    else addEventListener("load", whenIdle, { once: true });
  });

/** Loads the 3D pet once the page is readable. Without WebGL, or when it draws too slowly, the flat drawings of `PetStop` take its place. */
export function PetCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<PetScene | null>(null);
  const { day, scrolls } = useDay();
  const level = petLevel(day);
  const firstLevel = useRef(level);

  useEffect(() => {
    let cancelled = false;
    const root = document.documentElement;
    const stop = () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
      root.classList.remove("pet-ready");
    };
    pageSettled()
      .then(() => import("./scene"))
      .then(({ createScene }) => {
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

  return <canvas ref={canvas} aria-hidden="true" className="pet-canvas pointer-events-none fixed inset-0 z-20 h-full w-full" />;
}
