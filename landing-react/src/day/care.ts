/** The demo's rules: time away from the screen earns XP, and XP feeds the chick. It never opens an app. */
export const QUESTS = [
  { id: "walk", xp: 30, away: 60 },
  { id: "read", xp: 20, away: 30 },
  { id: "breathe", xp: 10, away: 5 },
  { id: "dinner", xp: 15, away: 45 },
  { id: "sleep", xp: 25, away: 0 },
] as const;

export type QuestId = (typeof QUESTS)[number]["id"];
export type Day = { done: readonly QuestId[]; fed: number };
export type Level = 0 | 1 | 2 | 3;

export const DAILY_GOAL = 80;
export const MEAL = 10;
export const NEW_DAY: Day = { done: [], fed: 0 };

const sumOf = (day: Day, key: "xp" | "away"): number => QUESTS.reduce((sum, quest) => (day.done.includes(quest.id) ? sum + quest[key] : sum), 0);

/** XP earned today. Beyond the daily goal nothing more is counted: no reason to keep the app open. */
export const earned = (day: Day): number => Math.min(sumOf(day, "xp"), DAILY_GOAL);

/** Minutes spent away from the screen. Sleep earns XP but is not counted here. */
export const minutesAway = (day: Day): number => sumOf(day, "away");

/** XP still to give to the chick. */
export const toGive = (day: Day): number => Math.max(0, earned(day) - day.fed);

/** Ticks or unticks a quest. What the chick has eaten never exceeds what is still earned. */
export function toggleQuest(day: Day, id: QuestId): Day {
  const done = day.done.includes(id) ? day.done.filter((other) => other !== id) : [...day.done, id];
  return { done, fed: Math.min(day.fed, earned({ done, fed: 0 })) };
}

/** Gives the chick one meal, or whatever is left. */
export const feed = (day: Day): Day => ({ ...day, fed: day.fed + Math.min(MEAL, toGive(day)) });

/** 0: still in the egg, 1: hatched, 2: growing, 3: daily goal reached. */
export function petLevel(day: Day): Level {
  const xp = earned(day);
  if (xp === 0) return 0;
  if (xp < DAILY_GOAL / 2) return 1;
  return xp < DAILY_GOAL ? 2 : 3;
}

/** 95 with "h" gives "1 h 35", 60 gives "1 h", 35 gives "35 min". */
export function duration(minutes: number, hour: string, minute: string): string {
  const [h, m] = [Math.floor(minutes / 60), minutes % 60];
  if (h === 0) return `${m} ${minute}`;
  return m === 0 ? `${h} ${hour}` : `${h} ${hour} ${String(m).padStart(2, "0")}`;
}
