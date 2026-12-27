import type { QuestId } from "@/day/care";

const quests: Record<QuestId, { title: string; note: string }> = {
  walk: { title: "Hike for an hour", note: "Any route, any pace" },
  read: { title: "Read a chapter", note: "On paper, ideally" },
  breathe: { title: "Breathe for 5 minutes", note: "Sitting still counts" },
  dinner: { title: "Dinner without a phone", note: "It can wait in the hallway" },
  sleep: { title: "Sleep 8 hours", note: "Sleeping longer pays the same" },
};

export const en = {
  meta: {
    title: "QuestPocket: swap your scroll",
    description:
      "A book, a hike, a dinner without the phone: QuestPocket swaps screen time for real activities. You earn XP, and your chick grows.",
  },
  nav: { play: "Play a day", app: "The app", rules: "House rules", faq: "Questions", skip: "Skip to content", languages: "Language" },
  hero: {
    status: "App in the making, playable demo",
    title: ["Swap", "your", "scroll"],
    text: "For a book, a hike, a real dinner. Every moment away from the screen earns XP to feed your chick and help it grow.",
    cta: "Play a day",
    launch: "Join the launch list",
  },
  day: {
    title: "What did you do off screen?",
    text: "Tick what you did, then feed your chick with your XP.",
    quests,
    xp: "for your chick",
    away: "{time} off screen",
    hour: "h",
    minute: "min",
    feed: "Feed the chick",
    reset: "Start the day again",
    states: [
      "Nothing yet. Someone is waiting inside that egg.",
      "It hatched. One more activity and it grows.",
      "Headband on: it wants to go outside with you.",
      "Goal of the day reached. The crown is earned, the app can close.",
    ],
    full: "It ate well. One more activity, or see you tomorrow.",
  },
  showcase: {
    platform: "Previews on iPhone or Android",
    title: "Inside the app",
    text: "Everything here is designed to be opened, used and closed again.",
    panels: {
      watch: { title: "And on your wrist", text: "Your chick comes along on the walk while the phone stays in your pocket. On Apple Watch and on Galaxy Watch." },
      swap: { title: "Another plan before you scroll", text: "Opening an app out of habit? QuestPocket first suggests a book, a walk or a break. You can still open it anyway." },
      focus: { title: "Your chick naps while you focus", text: "Pick an activity, start the clock and put the phone down. The apps that distract you wait outside." },
      guild: { title: "Get out with your friends", text: "Goals to reach together every week. No public ranking, and nobody sees your screen time." },
      week: { title: "Watch the screen shrink", text: "Time off screen next to time spent scrolling, day by day. A shield covers the day you miss." },
      wardrobe: { title: "A pet that lives on your time outside", text: "Your XP feeds it, helps it grow and unlocks its outfits. It keeps everything it has earned." },
      coach: { title: "One idea at the right moment", text: "The coach looks at your own week and suggests one habit. You decide." },
    },
    all: "See all ten screens",
    note: "Design of the app in development. Example data.",
    photo: "Photo of the Galaxy Watch, cropped:",
  },
  board: {
    watch: { care: "Your chick and its XP", nudge: "An idea to go outside at the right moment", focus: "A focus session in progress" },
    title: "Ten screens, one chick",
    text: "The full design of the app, drawn in code with the same cubes, colours and type as this site.",
    back: "Back to the site",
    screens: {
      welcome: { title: "Welcome", text: "One sentence, one action. The egg makes you curious before asking for anything." },
      today: { title: "Today", text: "The XP to give your chick first, then the five activities. Everything within reach of a thumb." },
      swap: { title: "Instead of an app", text: "Three ideas first, the app second. No blame if you open it anyway." },
      focus: { title: "Focus", text: "A dial made of 40 squares and a sleeping chick. Stopping needs a long press." },
      guild: { title: "Guild", text: "A shared goal at the top, friends below. Screen time never appears." },
      week: { title: "Week", text: "One square is ten minutes. Off screen or on it, two totals and no hidden score." },
      coach: { title: "Coach", text: "A short exchange that ends with an activity to add to the calendar." },
      wardrobe: { title: "Chick", text: "Four stages, the next level, and the outfits already earned." },
      settings: { title: "Settings", text: "Your target screen time first, because everything starts there. Data can be exported or erased." },
      plus: { title: "Plus", text: "What Plus adds, and a free version that stays complete enough to use." },
    },
  },
  time: {
    title: "Time runs, even here",
    text: "One turn of the hourglass is one minute. Press it to turn it over.",
    label: "spent on this page",
    pages: { one: "Long enough to read a page of a book.", many: "Long enough to read {n} pages of a book." },
    turn: "Turn the hourglass over",
  },
  rules: {
    title: "House rules",
    items: [
      { title: "Swap, don’t forbid", text: "Blocking an app leaves a gap. Here you fill it with a book, a hike or a meal with friends." },
      { title: "Bad days are allowed", text: "Miss a day and a shield protects your streak. The chick never dies, sulks or sends guilt by notification." },
      { title: "XP feeds the chick, nothing else", text: "It keeps your chick alive and growing. It never buys screen time, and once the goal of the day is reached, the app tells you to go outside." },
    ],
  },
  faq: {
    title: "Fair questions",
    items: [
      { q: "Can I install the app?", a: "Not yet, it is in the making. This page lets you try its main rule. Leave your address below and you will hear about the launch, once." },
      { q: "Does the app block my apps?", a: "No. You choose which ones you want to open less and the screen time you aim for. When you open one, the app suggests something else, and you decide." },
      { q: "What happens to what I tick?", a: "Nothing. The demo runs in your browser, stores nothing and sends nothing. Reload the page and the day starts again." },
      { q: "And to my email address?", a: "It is stored by Netlify, the host of this site, and used only to announce the launch. To have it deleted, a message through castle-a.com is enough." },
      { q: "How would it know that I walked?", a: "The plan is to read steps and sleep from the phone's health app, with your permission, and to trust you for the rest." },
      { q: "How is the chick made?", a: "Of small cubes described in code and drawn with Three.js. No 3D file is loaded, and the source is open on GitHub." },
    ],
  },
  launch: {
    title: ["Be there", "when it", "hatches"],
    text: "One email on launch day. No newsletter in between.",
    label: "Email address",
    placeholder: "you@example.com",
    submit: "Join the list",
    sending: "Sending…",
    done: "You are on the list. See you on launch day.",
    failed: "That did not go through. Please try again in a moment.",
    again: "Play another day",
    by: "Designed and built by",
    code: "Source code",
  },
};

export type Content = typeof en;
