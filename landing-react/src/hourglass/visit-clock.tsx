"use client";

import { useEffect, useState } from "react";

const two = (value: number) => String(value).padStart(2, "0");

/** Time spent on this page, and how many pages of a book it equals, at one page a minute. Stops while the tab is hidden; nothing is stored or sent. */
export function VisitClock({ label, pages }: { label: string; pages: { one: string; many: string } }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setSeconds((value) => value + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  const read = Math.max(1, Math.round(seconds / 60));
  return (
    <div>
      <p role="timer" className="font-pixel text-[clamp(6.5rem,17vw,15rem)] leading-[.72] tabular-nums">
        {two(Math.floor(seconds / 60))}:{two(seconds % 60)}
      </p>
      <p className="mt-6 text-xl font-bold md:text-2xl">{label}</p>
      <p className="mt-1 text-lg md:text-xl">{(read === 1 ? pages.one : pages.many).replace("{n}", String(read))}</p>
    </div>
  );
}
