# Écrans de l'app

Dix écrans, à voir en grand et en trois langues sur [questpocket.netlify.app/fr/screens](https://questpocket.netlify.app/fr/screens/). Le code est dans `landing-react/src/app-preview/screens/`, les règles dans [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

![Les dix écrans de l'app](screens/fr.webp)

## Parcours

```
Bienvenue > Aujourd'hui > Focus > Aujourd'hui (XP à donner)
Ouvrir une appli limitée > À la place d'une appli > Focus, ou l'appli quand même
```

Cinq onglets : Journée, Focus, Guilde, Semaine, Coach. Le poussin s'ouvre en le touchant sur l'écran Aujourd'hui, les réglages depuis l'écran du poussin.

## Ce que fait chaque écran

| Écran | Question | Action principale | Cas particuliers |
| :-- | :-- | :-- | :-- |
| Bienvenue | C'est quoi ? | Faire éclore l'œuf | Compte existant : « J'ai déjà un poussin » |
| Aujourd'hui | Comment va mon poussin ? | Le nourrir avec ses XP | Aucune XP : œuf et bouton inactif. Objectif atteint : couronne, et l'app invite à se refermer |
| À la place d'une appli | Je fais quoi à la place ? | Commencer une activité | « Ouvrir quand même » toujours visible, sans reproche |
| Focus | Combien de temps encore ? | Maintenir pour arrêter | Arrêt avant la fin : temps passé compté, sans reproche |
| Guilde | Où en est notre objectif ? | Voir un ami | Sans ami : inviter. Le temps d'écran n'est jamais partagé |
| Semaine | Où est passé mon temps ? | Comparer deux jours | Première semaine : jours vides, pas de moyenne |
| Coach | Je pourrais faire quoi ? | Ajouter une activité | Pas assez de données : il le dit. Aucun avis médical |
| Poussin | Il en est où ? | Changer de tenue | Tenue verrouillée : niveau nécessaire affiché |
| Réglages | Quel temps d'écran je vise ? | Déplacer l'objectif | Effacer demande une confirmation |
| Plus | Qu'est-ce que ça ajoute ? | Être prévenu du lancement | Aucun prix affiché avant le lancement. Ensuite : prix, durée et version gratuite visibles sans défiler |

## Restent à dessiner

Connexion, ajout manuel d'une activité, fin de session focus, notifications, chat de guilde (V3).
