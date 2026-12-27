import type { Content } from "./en";

export const de: Content = {
  meta: {
    title: "QuestPocket: Verdien dir dein Scrollen",
    description:
      "Gehen, lesen, schlafen, atmen: QuestPocket belohnt gute Gewohnheiten mit Minuten für deine Lieblings-Apps. Spiel einen Tag direkt im Browser.",
  },
  nav: { play: "Tag spielen", rules: "Hausregeln", faq: "Fragen", skip: "Zum Inhalt", languages: "Sprache" },
  hero: {
    status: "App in Arbeit, spielbare Demo",
    title: ["Verdien", "dir dein", "Scrollen"],
    text: "Gehen, lesen, schlafen, atmen. Jede gute Gewohnheit bringt dir Minuten für deine Lieblings-Apps. Ein kleines Küken zählt mit.",
    cta: "Tag spielen",
    launch: "Zum Start eintragen",
  },
  day: {
    title: "Was hast du heute geschafft?",
    text: "Hak ab, was geklappt hat. Dem Küken entgeht nichts.",
    quests: {
      walk: { title: "30 Minuten gehen", note: "Egal wohin, egal wie schnell" },
      read: { title: "Ein Kapitel lesen", note: "Am besten auf Papier" },
      breathe: { title: "5 Minuten atmen", note: "Still sitzen zählt auch" },
      dinner: { title: "Abendessen ohne Handy", note: "Es kann im Flur warten" },
      sleep: { title: "8 Stunden schlafen", note: "Länger schlafen bringt nicht mehr" },
    },
    wallet: "Minuten zum Scrollen",
    minutes: "Min.",
    of: "von {cap} verdient",
    spend: "10 Min. scrollen",
    reset: "Tag neu starten",
    states: [
      "Noch nichts verdient. In dem Ei wartet jemand.",
      "Geschlüpft. Noch eine Gewohnheit, und es wächst.",
      "Stirnband sitzt: Jetzt wird es ernst.",
      "Obergrenze erreicht. Die Krone ist verdient, jetzt ab nach draußen.",
    ],
    empty: "Keine Minuten mehr. Hak noch etwas ab, oder lass es für heute gut sein.",
  },
  rules: {
    title: "Hausregeln",
    items: [
      { title: "Gute Gewohnheiten zahlen sich aus", text: "Apps gegen zu viel Bildschirmzeit bestrafen meistens. Hier öffnet gut verbrachte Zeit die Zeit zum Scrollen." },
      { title: "Schlechte Tage sind erlaubt", text: "Ein Tag verpasst? Ein Schild schützt deine Serie. Das Küken stirbt nicht, schmollt nicht und macht niemandem per Push-Nachricht ein schlechtes Gewissen." },
      { title: "Es gibt eine Obergrenze", text: "Sechzig Minuten in dieser Demo, egal was du tust. Ein Spiel für weniger Scrollen soll nicht das Nächste sein, an dem man hängen bleibt." },
    ],
  },
  faq: {
    title: "Gute Fragen",
    items: [
      { q: "Kann man die App installieren?", a: "Noch nicht, sie ist in Arbeit. Auf dieser Seite kannst du die wichtigste Regel ausprobieren. Trag unten deine Adresse ein, und du erfährst vom Start, genau einmal." },
      { q: "Was passiert mit meinen Häkchen?", a: "Nichts. Die Demo läuft in deinem Browser, speichert nichts und sendet nichts. Nach dem Neuladen beginnt der Tag von vorn." },
      { q: "Und mit meiner E-Mail-Adresse?", a: "Sie wird bei Netlify gespeichert, dem Hoster dieser Seite, und nur für die Ankündigung des Starts genutzt. Zum Löschen genügt eine Nachricht über castle-a.com." },
      { q: "Woher wüsste die App, dass ich gegangen bin?", a: "Geplant ist, Schritte und Schlaf mit deiner Erlaubnis aus der Gesundheits-App des Handys zu lesen und dir beim Rest zu vertrauen." },
      { q: "Woraus besteht das Küken?", a: "Aus kleinen Würfeln, die im Code beschrieben und mit Three.js gezeichnet werden. Es wird keine 3D-Datei geladen, und der Quellcode liegt offen auf GitHub." },
    ],
  },
  launch: {
    title: ["Sei dabei,", "wenn es", "schlüpft"],
    text: "Eine einzige E-Mail am Tag des Starts. Kein Newsletter dazwischen.",
    label: "E-Mail-Adresse",
    placeholder: "du@beispiel.de",
    submit: "Eintragen",
    sending: "Wird gesendet…",
    done: "Du stehst auf der Liste. Bis zum Start!",
    failed: "Das hat nicht geklappt. Versuch es gleich noch einmal.",
    again: "Noch einen Tag spielen",
    by: "Gestaltet und entwickelt von",
    code: "Quellcode",
  },
};
