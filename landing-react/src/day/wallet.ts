/** The demo's rules: healthy habits earn minutes, a daily ceiling keeps it honest, scrolling spends them. */
export const QUESTS = [
  { id: "walk", minutes: 15 },
  { id: "read", minutes: 20 },
  { id: "breathe", minutes: 10 },
  { id: "dinner", minutes: 15 },
  { id: "sleep", minutes: 25 },
] as const;

export type QuestId = (typeof QUESTS)[number]["id"];
export type Day = { done: readonly QuestId[]; spent: number };
export type Level = 0 | 1 | 2 | 3;

export const DAILY_CAP = 60;
export const SCROLL_STEP = 10;
export const NEW_DAY: Day = { done: [], spent: 0 };

/** Minutes earned today, never above the daily ceiling. */
export function earned(day: Day): number {
  const total = QUESTS.reduce((sum, quest) => (day.done.includes(quest.id) ? sum + quest.minutes : sum), 0);
  return Math.min(total, DAILY_CAP);
}

/** Minutes left to scroll. */
export const balance = (day: Day): number => Math.max(0, earned(day) - day.spent);

/** Ticks or unticks a quest. Minutes already spent never exceed what is still earned. */
export function toggleQuest(day: Day, id: QuestId): Day {
  const done = day.done.includes(id) ? day.done.filter((other) => other !== id) : [...day.done, id];
  return { done, spent: Math.min(day.spent, earned({ done, spent: 0 })) };
}

/** Spends one block of scrolling, or whatever is left. */
export const scroll = (day: Day): Day => ({ ...day, spent: day.spent + Math.min(SCROLL_STEP, balance(day)) });

/** 0: still in the egg, 1: hatched, 2: growing, 3: daily ceiling reached. */
export function petLevel(day: Day): Level {
  const minutes = earned(day);
  if (minutes === 0) return 0;
  if (minutes < DAILY_CAP / 2) return 1;
  return minutes < DAILY_CAP ? 2 : 3;
}
