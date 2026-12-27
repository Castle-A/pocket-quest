# Règles des XP et recherche

> **Version** 3.0, décembre 2026. Remplace le système à multiplicateurs, plafonds et cent titres de la version 2.

## La règle en une phrase

Une activité loin de l'écran donne des XP, les XP nourrissent le poussin, et une fois l'objectif du jour atteint il n'y a plus rien à gagner.

Cette règle est jouable sur [questpocket.netlify.app](https://questpocket.netlify.app). Son code est dans [`landing-react/src/day/care.ts`](../landing-react/src/day/care.ts), testé dans `landing-react/tests/care.test.ts`.

## Valeurs

| Activité | XP | Temps loin de l'écran |
| :-- | --: | --: |
| Randonnée d'une heure | 30 | 60 min |
| Dormir 8 heures | 25 | Pas compté |
| Lire un chapitre | 20 | 30 min |
| Dîner sans téléphone | 15 | 45 min |
| Respirer 5 minutes | 10 | 5 min |

| Règle | Valeur | Pourquoi |
| :-- | :-- | :-- |
| Objectif du jour | 80 XP | Trois ou quatre activités, atteignable un jour normal |
| Au-delà de l'objectif | 0 XP | Aucune raison de garder l'app ouverte |
| Un repas | 10 XP | Assez de repas pour que nourrir reste un geste |
| Sommeil | 25 XP, une fois | Dormir plus ne rapporte pas plus |

Le sommeil vise 8 heures sur les écrans d'exemple. Les spécialistes recommandent [7 heures ou plus](https://pmc.ncbi.nlm.nih.gov/articles/PMC4434546/) à un adulte : l'objectif sera réglable.

## Le poussin dans la journée

| XP du jour | État |
| :-- | :-- |
| 0 | Dans l'œuf |
| 1 à 39 | Poussin |
| 40 à 79 | Bandeau de sport |
| 80 | Couronne, l'app invite à se refermer |

La démo montre ces quatre étapes en une journée. Dans l'app, elles s'étalent sur les premiers niveaux.

## Niveaux (proposition à tester)

Passer du niveau N au niveau N + 1 demande **40 × N** XP.

| Niveau | XP cumulés | Jours à 80 XP |
| --: | --: | --: |
| 2 | 40 | 1 |
| 5 | 400 | 5 |
| 8 | 1 120 | 14 |
| 10 | 1 800 | 23 |
| 20 | 7 600 | 95 |
| 30 | 17 400 | 218 |

Les premiers niveaux vont vite, les suivants demandent des semaines. Un niveau débloque une tenue ou un thème, jamais des XP. Un niveau gagné n'est jamais perdu.

## Série et boucliers (proposition à tester)

- Un jour compte dès la première activité.
- Un bouclier couvre automatiquement un jour manqué : 1 par semaine en gratuit, 3 avec Plus.
- Sans bouclier, la série repart de zéro. Le poussin, les niveaux et les tenues restent.
- La série ne change pas le nombre d'XP.

## Ce que la recherche a appris

Lecture comparée de six apps, faite par observation et par lecture d'avis d'utilisateurs. Ce n'est pas une étude scientifique.

| App | À garder | À éviter |
| :-- | :-- | :-- |
| Samsung Health | Objectif choisi par la personne | Tout ramener aux pas |
| Duolingo | Une série simple et un filet de sécurité | L'anxiété de perdre sa série, trop de monnaies |
| Fitbit | Des étapes lointaines, faciles à raconter | Des badges si nombreux qu'on ne les voit plus |
| Forest | Une seule mécanique | L'arbre qui meurt quand on échoue |
| Habitica | Avancer à plusieurs | Les points de vie perdus, une prise en main longue |
| Headspace | Un ton calme, aucun reproche | Peu de raisons de revenir |

## Ce qui a été retiré, et pourquoi

| Idée de la version 2 | Raison |
| :-- | :-- |
| Multiplicateurs (série, week-end, matin, amis) | Impossibles à expliquer en une phrase, et ils pressent les gens |
| 500 ou 800 XP par jour selon l'offre | Payer ne doit pas faire avancer plus vite |
| XP pour ouvrir l'app chaque jour | Récompense l'écran, le contraire du but |
| Détection de triche, délais entre activités | Sans classement, tricher ne rapporte rien |
| Cent niveaux avec titres | Trop de contenu à créer avant de savoir si le poussin suffit |
