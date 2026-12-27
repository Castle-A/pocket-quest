import type { QuestId } from "@/day/wallet";

const quests: Record<QuestId, { title: string; note: string }> = {
  walk: { title: "Walk for 30 minutes", note: "Any route, any pace" },
  read: { title: "Read a chapter", note: "On paper, ideally" },
  breathe: { title: "Breathe for 5 minutes", note: "Sitting still counts" },
  dinner: { title: "Dinner without a phone", note: "It can wait in the hallway" },
  sleep: { title: "Sleep 8 hours", note: "Sleeping longer pays the same" },
};

export const en = {
  meta: {
    title: "QuestPocket: earn your scroll",
    description:
      "Walk, read, sleep, breathe: QuestPocket pays healthy habits back in minutes for the apps you love. Play a demo day in your browser.",
  },
  nav: { play: "Play a day", app: "The app", rules: "House rules", faq: "Questions", skip: "Skip to content", languages: "Language" },
  hero: {
    status: "App in the making, playable demo",
    title: ["Earn", "your", "scroll"],
    text: "Walk, read, sleep, breathe. Each healthy habit pays you back in minutes for the apps you love. A small chick keeps count.",
    cta: "Play a day",
    launch: "Join the launch list",
  },
  day: {
    title: "What did you do today?",
    text: "Tick what you managed. The chick notices everything.",
    quests,
    wallet: "Minutes to scroll",
    minutes: "min",
    of: "earned out of {cap}",
    spend: "Scroll for 10 min",
    reset: "Start the day again",
    states: [
      "Nothing earned yet. Someone is waiting in that egg.",
      "It hatched. One more habit and it grows.",
      "Headband on: it takes this seriously now.",
      "Ceiling reached. The crown is deserved, now go outside.",
    ],
    empty: "Wallet empty. Tick another habit, or call it a day.",
  },
  showcase: {
    title: "Inside the app",
    text: "Everything here is designed to be opened, used and closed again.",
    panels: {
      gate: { title: "Pay before you scroll", text: "Opening a limited app costs minutes you earned. You pick how many, then it closes by itself." },
      focus: { title: "Your chick naps while you focus", text: "Pick a habit, start the clock. The apps that distract you wait outside." },
      guild: { title: "Win with friends, not against them", text: "Weekly goals you reach together. No public ranking, and nobody sees your screen time." },
      week: { title: "See where your time went", text: "Minutes earned next to minutes scrolled, day by day. A shield covers the day you skip." },
      wardrobe: { title: "Every good week leaves a mark", text: "The chick grows with your levels and keeps every outfit it earned." },
      coach: { title: "One idea at the right moment", text: "The coach looks at your own week and suggests one habit. You decide." },
    },
    all: "See all ten screens",
    note: "Design of the app in development. Example data.",
  },
  board: {
    title: "Ten screens, one chick",
    text: "The full design of the app, drawn in code with the same cubes, colours and type as this site.",
    back: "Back to the site",
    screens: {
      welcome: { title: "Welcome", text: "One sentence, one action. The egg makes you curious before asking for anything." },
      today: { title: "Today", text: "Minutes left come first, then the five habits. Everything is within reach of the thumb." },
      gate: { title: "Before an app opens", text: "Four durations, and what will be left. Saying no is as easy as saying yes." },
      focus: { title: "Focus", text: "A dial made of 40 squares and a sleeping chick. Stopping needs a long press." },
      guild: { title: "Guild", text: "A shared goal at the top, friends below. Screen time never appears." },
      week: { title: "Week", text: "One square is ten minutes. Two colours, two totals, no hidden score." },
      coach: { title: "Coach", text: "A short exchange that ends with one habit to add to the calendar." },
      wardrobe: { title: "Chick", text: "Four stages, the next level, and the outfits already earned." },
      settings: { title: "Settings", text: "The daily ceiling first, because it is the rule of the game. Data can be exported or erased." },
      plus: { title: "Plus", text: "What Plus adds, and a free version that stays complete enough to use." },
    },
  },
  time: {
    title: "Time runs, even here",
    text: "One turn of the hourglass is one minute. Press it to turn it over.",
    label: "spent on this page",
    cost: "In the app, that would cost {n} min.",
    turn: "Turn the hourglass over",
  },
  rules: {
    title: "House rules",
    items: [
      { title: "Good habits pay", text: "Apps that limit screen time usually punish. Here, the time you spend well opens the time you spend scrolling." },
      { title: "Bad days are allowed", text: "Miss a day and a shield protects your streak. The chick never dies, sulks or sends guilt by notification." },
      { title: "There is a ceiling", text: "Sixty minutes in this demo, whatever you do. A game about scrolling less should not become the next thing to scroll." },
    ],
  },
  faq: {
    title: "Fair questions",
    items: [
      { q: "Can I install the app?", a: "Not yet, it is in the making. This page lets you try its main rule. Leave your address below and you will hear about the launch, once." },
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
