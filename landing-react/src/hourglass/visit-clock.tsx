"use client";

import { useEffect, useState } from "react";

const two = (value: number) => String(value).padStart(2, "0");

/** Time spent on this page, and what it would cost in the app. Stops while the tab is hidden; nothing is stored or sent. */
export function VisitClock({ label, cost }: { label: string; cost: string }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setSeconds((value) => value + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <p role="timer" className="font-pixel text-[clamp(6.5rem,17vw,15rem)] leading-[.72] tabular-nums">
        {two(Math.floor(seconds / 60))}:{two(seconds % 60)}
      </p>
      <p className="mt-6 text-xl font-bold md:text-2xl">{label}</p>
      <p className="mt-1 text-lg md:text-xl">{cost.replace("{n}", String(Math.max(1, Math.ceil(seconds / 60))))}</p>
    </div>
  );
}
