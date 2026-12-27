/** Words written inside the app screens, with example data. */
export const en = {
  tabs: { today: "Today", focus: "Focus", guild: "Guild", week: "Week", coach: "Coach" },
  today: { title: "Today", streak: "12 days", quests: { walk: "Walk 30 minutes", read: "Read a chapter", breathe: "Breathe 5 minutes", dinner: "Dinner, no phone", sleep: "Sleep 8 hours" } },
  welcome: { title: "Someone is waiting in this egg", text: "Do something good for yourself today and it hatches.", action: "Start hatching", login: "I already have a chick" },
  gate: { app: "Photogram", title: "Scroll for how long?", left: "25 min left afterwards", action: "Open Photogram", back: "Never mind", min: "min" },
  focus: { quest: "Read a chapter", left: "minutes to go", paused: "3 apps are taking a break", reward: "+20 min when you finish", action: "Hold to stop" },
  guild: { title: "Guild", challenge: "100,000 steps together", progress: "72,400 so far, 2 days left", friends: ["Lena", "Marc", "Sophie"], days: "days", privacy: "Friends see your chick, never your screen time." },
  week: { title: "Your week", earned: "earned", scrolled: "scrolled", earnedTotal: "4 h 40", scrolledTotal: "2 h 50", days: ["M", "T", "W", "T", "F", "S", "S"], streak: "12-day streak", shield: "1 shield ready for a bad day" },
  coach: { title: "Coach", hello: "You scroll most on Wednesday afternoons.", question: "What could I do instead?", answer: "Last Wednesday you walked at 5 pm and barely scrolled all evening. Same again?", card: "Walk, Wednesday 5 pm", add: "Add to Wednesday", other: "Another idea", note: "Habit tips, not medical advice" },
  wardrobe: { title: "Poussiki", level: "Level 7", next: "80 min to level 8", stages: ["Egg", "Chick", "Sporty", "King"], action: "Wear the crown" },
  settings: { title: "Settings", cap: "Daily ceiling", capValue: "60 min", health: "Steps and sleep", healthValue: "Connected", apps: "Limited apps", appsValue: "3", quiet: "Quiet evenings", dark: "Dark mode", language: "Language", languageValue: "English", export: "Export my data", erase: "Erase everything" },
  plus: { title: "More room for your chick", points: ["Three shields a week instead of one", "Every outfit and every theme", "Full history of your weeks"], month: "Monthly", monthPrice: "€2.99", year: "Yearly", yearPrice: "€19.99", saving: "€1.67 a month", action: "Try 7 days for free", back: "Stay on the free version" },
};

export type AppText = typeof en;
