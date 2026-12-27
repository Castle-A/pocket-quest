"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { NEW_DAY, scroll, toggleQuest, type Day, type QuestId } from "./wallet";

type DayValue = {
  day: Day;
  /** Goes up at each block of scrolling, so that the pet can react to it. */
  scrolls: number;
  toggle: (id: QuestId) => void;
  spend: () => void;
  reset: () => void;
};

const DayContext = createContext<DayValue | null>(null);

/** The visitor's demo day, shared by the quest list, the wallet and the pet. Nothing is stored or sent. */
export function DayProvider({ children }: { children: ReactNode }) {
  const [day, setDay] = useState<Day>(NEW_DAY);
  const [scrolls, setScrolls] = useState(0);
  const value: DayValue = {
    day,
    scrolls,
    toggle: (id) => setDay((current) => toggleQuest(current, id)),
    spend: () => {
      setDay(scroll);
      setScrolls((count) => count + 1);
    },
    reset: () => setDay(NEW_DAY),
  };
  return <DayContext.Provider value={value}>{children}</DayContext.Provider>;
}

export function useDay(): DayValue {
  const value = useContext(DayContext);
  if (!value) throw new Error("useDay must be used inside DayProvider");
  return value;
}
