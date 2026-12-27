# QuestPocket : cahier des charges du produit

> **Version** 3.0, décembre 2026. **Statut** : site de lancement en ligne, dix écrans dessinés, app pas commencée.

Ce document dit quoi construire et pourquoi. Le reste a son propre document : [règles des XP](POINTS_SYSTEM_RESEARCH.md), [écrans](WIREFRAMES.md), [design](DESIGN_SYSTEM.md), [architecture](ARCHITECTURE.md), [données](DATA_MODEL.md), [étapes](ROADMAP.md).

## 1. Le problème

Un utilisateur passe en moyenne 2 h 23 par jour sur les réseaux sociaux ([DataReportal, 2024](https://datareportal.com/reports/digital-2024-deep-dive-the-time-we-spend-on-social-media)), souvent sans l'avoir décidé. Les outils existants comptent ou bloquent. Aucun ne répond à la question qui vient juste après : je fais quoi à la place ?

## 2. La réponse

**Troque ton scroll.** QuestPocket remplace du temps d'écran par autre chose : un livre, une randonnée, un repas entre amis, une bonne nuit.

1. L'utilisateur choisit le temps d'écran qu'il vise et les applis qu'il veut moins ouvrir.
2. Au moment d'en ouvrir une, QuestPocket propose d'abord une activité loin de l'écran. Il reste libre d'ouvrir l'appli.
3. Chaque activité rapporte des XP.
4. Les XP nourrissent son poussin, le font grandir et débloquent ses tenues.

**Ce que QuestPocket n'est pas** : un jeu où l'on gagne du temps de scroll. Les XP n'achètent jamais de temps d'écran, et l'app est faite pour être vite refermée.

### Pourquoi ça peut marcher

Une étude de six semaines sur 280 personnes a mesuré l'effet d'une simple pause avant l'ouverture d'une appli : 57 % d'ouvertures en moins. Ce qui a compté le plus est la possibilité de renoncer, pas le message affiché ([PNAS, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9974409)). QuestPocket part de ce moment et y ajoute une proposition concrète. L'effet de cette proposition reste à prouver.

## 3. Principes

| Principe | Conséquence |
| :-- | :-- |
| Remplacer plutôt qu'interdire | « Ouvrir quand même » est toujours visible |
| Aucune punition | Le poussin ne meurt pas, ne boude pas, ne perd rien |
| Vite refermée | Objectif du jour atteint : plus rien à gagner, l'app invite à sortir |
| Honnête | Aucun chiffre caché, aucun rappel culpabilisant |
| Privée | Les amis voient le poussin, jamais le temps d'écran |

## 4. Pour qui

| | Lena, 22 ans | Marc, 30 ans | Sophie, 16 ans |
| :-- | :-- | :-- | :-- |
| Situation | Étudiante en médecine | Développeur en télétravail | Lycéenne |
| Écran | 3 h par jour, se sent coupable | 2 h par jour, pendant les pauses | 5 h par jour, résiste aux bloqueurs |
| Matériel | iPhone et Apple Watch | Android et montre | iPhone, sans montre |
| Attend | Du soutien, pas un surveillant | Des données claires | Une version gratuite complète |

Ces profils sont des hypothèses. Les [interviews](INTERVIEW_GUIDE.md) doivent les confirmer ou les corriger.

## 5. Fonctions

| Fonction | Ce qu'elle fait | Étape |
| :-- | :-- | :-- |
| Activités | Cocher ce qu'on a fait loin de l'écran, sans montre ni capteur | MVP |
| Poussin | Le nourrir avec ses XP, le voir passer de l'œuf au roi | MVP |
| Série et bouclier | Compter les jours actifs, un bouclier couvre un jour manqué | MVP |
| Focus | Choisir une activité, lancer le chrono, poser le téléphone | MVP |
| À la place d'une appli | Proposer trois idées au moment d'ouvrir une appli limitée | MVP, le plus tôt possible |
| Semaine | Temps loin de l'écran à côté du temps à scroller, jour par jour | V1 |
| Pas et sommeil | Lus dans Apple Health ou Health Connect, avec accord | V1 |
| Guilde | Objectif commun entre amis, sans classement public | V1 |
| Plus | Plus de boucliers, de tenues et d'historique | V1 |
| Coach | Regarde la semaine et propose une activité | V2 |
| Montre | Poussin, idée de sortie, focus en cours | V2 |
| Widgets | Poussin et XP du jour sur l'écran d'accueil | V2 |

« À la place d'une appli » est le cœur du produit et la partie la plus risquée techniquement. Elle se teste en premier, voir [ARCHITECTURE](ARCHITECTURE.md#ce-que-les-systèmes-permettent).

### Gratuit et Plus

| | Gratuit | Plus |
| :-- | :-- | :-- |
| Activités, focus, guilde, poussin | Oui | Oui |
| « À la place d'une appli » | Oui | Oui |
| XP et objectif du jour | Identiques | Identiques |
| Boucliers | 1 par semaine | 3 par semaine |
| Tenues et thèmes | Ceux débloqués par les niveaux | Tous |
| Historique | 4 dernières semaines | Complet |

Plus ne donne jamais plus d'XP. Aucune publicité dans les deux versions. Le prix sera annoncé au lancement.

### Coach

- Il propose des habitudes, jamais un avis médical.
- Il dit quand il n'a pas assez de données.
- Il ne reçoit ni nom, ni e-mail, ni donnée de santé brute : seulement un résumé de la semaine.

### Rappels

Désactivés au départ, réglables par type et par heure. Un seul par jour au maximum. Exemple : « Il fait encore jour. On va marcher ? »

## 6. Données et vie privée

- Seules les données utiles à une fonction sont demandées, au moment où elle est activée.
- Exporter et tout effacer sont dans les réglages, en version gratuite aussi.
- Serveurs dans l'Union européenne.
- Avant 15 ans en France et 16 ans en Allemagne, le RGPD demande l'accord des parents. À prévoir avant la bêta.

## 7. Ce qui existe déjà

| App | Ce qu'elle fait bien | Ce que QuestPocket fait autrement |
| :-- | :-- | :-- |
| one sec | Une pause avant d'ouvrir une appli | Propose une activité à la place |
| Opal | Un blocage solide | Ne bloque pas, propose |
| Forest | Une seule mécanique, très claire | L'animal ne meurt pas, et l'activité compte même sans chrono |
| Habitica | Les habitudes en jeu de rôle | Une seule jauge, comprise en quelques secondes |
| Finch | Un animal qui grandit avec soi | Centré sur le temps d'écran |

## 8. Comment savoir si ça marche

La mesure principale n'est pas le temps passé dans l'app.

| Question | Mesure | Cible à tester |
| :-- | :-- | :-- |
| L'idée remplace-t-elle l'appli ? | Part des propositions acceptées | 1 sur 4 |
| L'écran recule-t-il ? | Temps de scroll, semaine 4 contre semaine 1 | 20 % de moins |
| L'habitude tient-elle ? | Personnes encore actives après 30 jours | 20 % |
| L'app se referme-t-elle vite ? | Durée moyenne d'une visite, hors focus | Moins d'une minute |

Ces cibles sont des hypothèses de départ, à revoir après la bêta.

## 9. Risques

| Risque | Réponse |
| :-- | :-- |
| iOS limite l'accès au temps d'écran | Prototype avant le MVP, demande d'autorisation à Apple dès le début |
| Les gens installent puis oublient | Interviews et bêta avant d'ajouter des fonctions |
| On coche sans avoir fait | C'est permis : pas de classement, donc rien à gagner à tricher |
| Trop de mécaniques | Une seule jauge, aucun multiplicateur |
| Le coach se trompe | Phrases courtes, une seule activité proposée, jamais de santé |

## 10. À décider

- Faut-il un compte dès le premier jour, ou seulement pour la guilde et la sauvegarde ?
- Que voit-on chez un ami absent depuis plusieurs jours, sans le presser ?
- Deux amis en focus ensemble, reconnus par Bluetooth : utile ou gadget ?
