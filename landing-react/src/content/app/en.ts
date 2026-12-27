/** Words written inside the app screens, with example data. */
export const en = {
  tabs: { today: "Today", focus: "Focus", guild: "Guild", week: "Week", coach: "Coach" },
  today: { title: "Today", streak: "12 days", quests: { walk: "Hike for an hour", read: "Read a chapter", breathe: "Breathe 5 minutes", dinner: "Dinner, no phone", sleep: "Sleep 8 hours" } },
  welcome: { title: "Someone is waiting in this egg", text: "Put your phone down, do one thing for yourself, and it hatches.", action: "Start hatching", login: "I already have a chick" },
  swap: { title: "Photogram can wait", today: "48 min on screen today, goal 1 h", ideas: { read: "Read a chapter", walk: "Go for a walk", breathe: "Breathe 5 minutes" }, action: "Read a chapter", back: "Open it anyway" },
  focus: { quest: "Read a chapter", left: "minutes to go", paused: "3 apps are taking a break", reward: "+20 XP when you finish", action: "Hold to stop" },
  guild: { title: "Guild", challenge: "100,000 steps together", progress: "72,400 so far, 2 days left", friends: ["Lena", "Marc", "Sophie"], days: "days", privacy: "Friends see your chick, never your screen time." },
  week: { title: "Your week", away: "off screen", scrolled: "scrolling", awayTotal: "4 h 40", scrolledTotal: "2 h 50", days: ["M", "T", "W", "T", "F", "S", "S"], streak: "12-day streak", shield: "1 shield ready for a bad day" },
  coach: { title: "Coach", hello: "You open Photogram most on Wednesday afternoons.", question: "What could I do instead?", answer: "Last Wednesday you walked at 5 pm and the app stayed closed all evening. Same again?", card: "Walk, Wednesday 5 pm", add: "Add to Wednesday", other: "Another idea", note: "Habit tips, not medical advice" },
  wardrobe: { title: "Poussiki", level: "Level 7", next: "80 XP to level 8", stages: ["Egg", "Chick", "Sporty", "King"], action: "Wear the crown" },
  settings: { title: "Settings", cap: "Target screen time", capValue: "60 min", health: "Steps and sleep", apps: "Limited apps", appsValue: "3", quiet: "Quiet evenings", dark: "Dark mode", language: "Language", languageValue: "English", export: "Export my data", erase: "Erase everything" },
  watch: { ask: "Shall we go for a walk?", go: "Let’s go", focus: "Reading" },
  plus: { title: "More room for your chick", points: ["Three shields a week instead of one", "Every outfit and every theme", "Full history of your weeks"], price: "The price will be announced at launch.", action: "Tell me at launch", back: "Stay on the free version" },
};

export type AppText = typeof en;
