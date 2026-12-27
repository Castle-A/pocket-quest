# Écrans de l'app

Dix écrans, à voir en grand et en trois langues sur [questpocket.netlify.app/fr/screens](https://questpocket.netlify.app/fr/screens/). Le code est dans `landing-react/src/app-preview/screens/`, les règles dans [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

![Les dix écrans sur iPhone et trois écrans d'Apple Watch](screens/fr-iphone.webp)

![Les dix écrans sur Android et trois écrans de Galaxy Watch](screens/fr-android.webp)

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

## iPhone, Android et montres

Un sélecteur sur le site montre les écrans dans l'un ou l'autre système. Le visiteur voit d'abord celui de son téléphone.

| Élément | iPhone | Android |
| :-- | :-- | :-- |
| Appareil montré | iPhone 17 | Pixel 10 |
| Appareil photo | Îlot central | Poinçon |
| Onglet actif | Couleur seule | Couleur et pastille |
| Interrupteurs | Pleins | Contour et petit point |
| Données de santé | Apple Health | Health Connect |
| Montre | Apple Watch, écran rectangulaire | Galaxy Watch (Wear OS), écran rond |

La montre a trois écrans : le poussin et ses XP, une idée de sortie, le focus en cours. Tout tient dans un cercle, pour servir aux deux formes.

## Restent à dessiner

Connexion, ajout manuel d'une activité, fin de session focus, notifications.

Sur iPhone, « À la place d'une appli » et « Semaine » devront s'adapter à ce qu'Apple autorise, voir [ARCHITECTURE](ARCHITECTURE.md#ce-que-les-systèmes-permettent).
