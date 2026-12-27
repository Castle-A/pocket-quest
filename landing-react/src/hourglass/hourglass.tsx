"use client";

import { useEffect, useRef } from "react";
import { CANVAS_HEIGHT, CANVAS_WIDTH, drawHourglass } from "./draw";
import { fall, fullGlass, grainsAbove, GRAINS_PER_SECOND, turnOver } from "./sand";

const STEP_MS = 32;
const TURN_MS = 700;

/** One minute of sand. It turns by itself once empty, or when it is pressed. Runs only while it is on screen. */
export function Hourglass({ label }: { label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const turn = useRef(() => {});

  useEffect(() => {
    const element = canvas.current!;
    const context = element.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sand = fullGlass();
    let frame = 0;
    let last = 0;
    let due = 0;
    let turning: Animation | null = null;

    const land = () => {
      turning = null;
      sand = turnOver(sand);
      due = 0;
      drawHourglass(context, sand);
    };
    turn.current = () => {
      if (turning) return;
      if (still) return land();
      turning = element.animate([{ rotate: "0deg" }, { rotate: "180deg" }], { duration: TURN_MS, easing: "cubic-bezier(.6,0,.2,1)" });
      turning.onfinish = land;
    };

    const run = (now: number) => {
      frame = requestAnimationFrame(run);
      if (now - last < STEP_MS || turning) return;
      const seconds = Math.min(now - last, 100) / 1000;
      last = now;
      due += seconds * GRAINS_PER_SECOND;
      due -= fall(sand, Math.floor(due));
      drawHourglass(context, sand);
      if (grainsAbove(sand) === 0 && due > GRAINS_PER_SECOND) turn.current();
    };
    drawHourglass(context, sand);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(run);
    });
    watcher.observe(element);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
      turning?.cancel();
    };
  }, []);

  return (
    <button type="button" onClick={() => turn.current()} aria-label={label} className="hourglass">
      <canvas ref={canvas} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
    </button>
  );
}
