"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { feed, NEW_DAY, toggleQuest, type Day, type QuestId } from "./care";

type DayValue = {
  day: Day;
  /** Goes up at each meal, so that the pet can react to it. */
  meals: number;
  toggle: (id: QuestId) => void;
  feed: () => void;
  reset: () => void;
};

const DayContext = createContext<DayValue | null>(null);

/** The visitor's demo day, shared by the quest list, the meals and the pet. Nothing is stored or sent. */
export function DayProvider({ children }: { children: ReactNode }) {
  const [day, setDay] = useState<Day>(NEW_DAY);
  const [meals, setMeals] = useState(0);
  const value: DayValue = {
    day,
    meals,
    toggle: (id) => setDay((current) => toggleQuest(current, id)),
    feed: () => {
      setDay(feed);
      setMeals((count) => count + 1);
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
