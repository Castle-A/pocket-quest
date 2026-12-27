# Design system

Les écrans sont dessinés en code, dans `landing-react/src/app-preview/`. Ce document explique les choix ; les valeurs exactes sont dans `landing-react/src/app/globals.css` et `app-preview.css`.

## Principes

1. **Un écran, une question.** « Comment va mon poussin ? », « Je fais quoi à la place ? ». La réponse est ce qu'on voit en premier.
2. **Le poussin montre l'état.** Il est dans l'œuf, il grandit, il dort pendant le focus. Il n'est jamais triste et ne culpabilise personne.
3. **Proposer, jamais interdire.** « Ouvrir quand même » et « Rester sur la version gratuite » sont toujours écrits en clair.
4. **Les XP nourrissent, elles n'achètent rien.** Le temps loin de l'écran donne des XP pour le poussin. Jamais de temps d'écran en échange.

## Couleurs

| Nom | Valeur | Rôle |
| :-- | :-- | :-- |
| Cobalt | `#2447f9` | Marque, sélection, XP, temps loin de l'écran |
| Crème | `#fbf6e9` | Fond des écrans de lecture |
| Encre | `#14130f` | Texte, bouton principal, écran de focus |
| Soleil | `#ffc931` | Poussin, sol, récompense |
| Corail | `#ff7a66` | Temps passé à scroller, série en cours |
| Ciel | `#9db4ff` | Taches de l'œuf, écran du poussin |

- Le poussin est jaune : sur un fond soleil, il est toujours posé devant du cobalt.
- Le bouton principal est encre sur fond clair, crème sur fond encre. Un seul par écran.
- Une couleur n'est jamais seule à porter une information : elle est accompagnée d'un mot, d'un chiffre ou d'une icône.
- Texte secondaire : encre à 60 % d'opacité au minimum, pour rester au-dessus de 4,5:1.

## Typographie

| Police | Usage |
| :-- | :-- |
| Bricolage Grotesque | Titres (800), boutons (700), texte (400 à 600) |
| Jersey 10 | Chiffres et durées seulement |

Tailles sur un écran de 393 points de large : 11,5 (onglets), 13,5, 15,5, 17,5 (texte), 25 et 31 (titres), 49 (accroche), 98 (XP).

## Espaces et formes

- Unité de 4 points, marges latérales de 24 points.
- Cibles tactiles : 44 points au minimum, 52 pour un bouton.
- Les boutons sont en pilule, les cartes ont un rayon de 18 à 20 points.
- Tout ce qui vient du monde du poussin est en carrés : icônes, jauges, cadran, graphique, sol.
- Pas d'ombre dans l'app : la profondeur vient des aplats et du poussin.

## Composants

| Composant | Fichier | Règle |
| :-- | :-- | :-- |
| Téléphone | `phone.tsx` | Mise en page sur 393 points, agrandie ou réduite d'un bloc |
| Montre | `watch.tsx` | Mise en page sur 200 points, tout le contenu dans un cercle |
| Système | `src/platform/` | iPhone ou Android, choisi par `data-platform` en CSS |
| Jauge en blocs | `blocks.tsx` | Plein : XP à donner. Pâle : déjà mangées. Gris : reste à gagner |
| Icônes | `icons.tsx` | Dessinées sur une grille de 11 × 11 pixels |
| Poussin | `pet-picture.tsx` | Six poses : œuf, poussin, bandeau, couronne, endormi, content |

## Mouvement

- Une animation répond toujours à une action : cocher, nourrir, changer d'étape.
- Durée de 150 à 500 ms, sans rebond sur les éléments d'interface.
- Avec « réduire les animations », tout change d'état sans mouvement.
