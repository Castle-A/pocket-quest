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
  nav: { play: "Play a day", rules: "House rules", faq: "Questions", skip: "Skip to content", languages: "Language" },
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
