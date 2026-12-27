import type { Content } from "./en";

export const fr: Content = {
  meta: {
    title: "QuestPocket : gagne ton scroll",
    description:
      "Marcher, lire, dormir, respirer : QuestPocket transforme les bonnes habitudes en minutes pour tes applis préférées. Joue une journée dans ton navigateur.",
  },
  nav: { play: "Jouer une journée", rules: "Règles", faq: "Questions", skip: "Aller au contenu", languages: "Langue" },
  hero: {
    status: "App en préparation, démo jouable",
    title: ["Gagne", "ton", "scroll"],
    text: "Marcher, lire, dormir, respirer. Chaque bonne habitude te rapporte des minutes pour tes applis préférées. Un petit poussin tient les comptes.",
    cta: "Jouer une journée",
    launch: "Être prévenu du lancement",
  },
  day: {
    title: "Tu as fait quoi aujourd’hui ?",
    text: "Coche ce que tu as réussi. Le poussin remarque tout.",
    quests: {
      walk: { title: "Marcher 30 minutes", note: "Peu importe où, peu importe l’allure" },
      read: { title: "Lire un chapitre", note: "Sur papier, si possible" },
      breathe: { title: "Respirer 5 minutes", note: "Rester assis au calme compte aussi" },
      dinner: { title: "Dîner sans téléphone", note: "Il peut attendre dans l’entrée" },
      sleep: { title: "Dormir 8 heures", note: "Dormir plus ne rapporte pas plus" },
    },
    wallet: "Minutes de scroll",
    minutes: "min",
    of: "gagnées sur {cap}",
    spend: "Scroller 10 min",
    reset: "Recommencer la journée",
    states: [
      "Rien de gagné pour l’instant. Quelqu’un attend dans cet œuf.",
      "Il a éclos. Encore une habitude et il grandit.",
      "Bandeau enfilé : il prend ça au sérieux.",
      "Plafond atteint. La couronne est méritée, maintenant va dehors.",
    ],
    empty: "Plus une minute. Coche une autre habitude, ou arrête-toi là.",
  },
  rules: {
    title: "Règles de la maison",
    items: [
      { title: "Les bonnes habitudes paient", text: "Les applis qui limitent l'écran punissent souvent. Ici, le temps bien passé ouvre le temps passé à scroller." },
      { title: "Les mauvais jours sont permis", text: "Un jour manqué, et un bouclier protège ta série. Le poussin ne meurt pas, ne boude pas et ne culpabilise personne par notification." },
      { title: "Il y a un plafond", text: "Soixante minutes dans cette démo, quoi que tu fasses. Un jeu pour moins scroller ne doit pas devenir la prochaine chose à scroller." },
    ],
  },
  faq: {
    title: "Bonnes questions",
    items: [
      { q: "Est-ce que l’app est disponible ?", a: "Pas encore, elle est en préparation. Cette page permet d’essayer sa règle principale. Laisse ton adresse plus bas et tu seras prévenu du lancement, une seule fois." },
      { q: "Que devient ce que je coche ?", a: "Rien. La démo tourne dans ton navigateur, n’enregistre rien et n’envoie rien. Recharge la page et la journée recommence." },
      { q: "Et mon adresse e-mail ?", a: "Elle est stockée par Netlify, l’hébergeur du site, et sert uniquement à annoncer le lancement. Pour la faire supprimer, un message via castle-a.com suffit." },
      { q: "Comment l’app saurait-elle que j’ai marché ?", a: "L’idée est de lire les pas et le sommeil dans l’app santé du téléphone, avec ton accord, et de te faire confiance pour le reste." },
      { q: "Comment est fait le poussin ?", a: "De petits cubes décrits dans le code et dessinés avec Three.js. Aucun fichier 3D n’est chargé, et le code source est ouvert sur GitHub." },
    ],
  },
  launch: {
    title: ["Sois là", "quand ça", "éclot"],
    text: "Un seul e-mail, le jour du lancement. Pas de newsletter entre-temps.",
    label: "Adresse e-mail",
    placeholder: "toi@exemple.fr",
    submit: "Rejoindre la liste",
    sending: "Envoi…",
    done: "C’est noté. Rendez-vous le jour du lancement.",
    failed: "L’envoi n’a pas abouti. Réessaie dans un instant.",
    again: "Rejouer une journée",
    by: "Conçu et développé par",
    code: "Code source",
  },
};
