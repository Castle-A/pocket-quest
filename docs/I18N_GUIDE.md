# Traductions

Tout texte affiché existe en trois langues : anglais, français et allemand.

## Page de lancement

| Langue | Adresse | Fichier |
|---|---|---|
| Anglais (par défaut) | `/` | `landing-react/src/content/en.ts` |
| Français | `/fr/` | `landing-react/src/content/fr.ts` |
| Allemand | `/de/` | `landing-react/src/content/de.ts` |

- Les mots écrits dans les écrans de l'app sont à part, dans `src/content/app/{en,fr,de}.ts`.
- `en.ts` sert de modèle : le type `Content` en est tiré, donc une traduction oubliée fait échouer `npm run typecheck`.
- Chaque langue a sa propre page HTML, avec `lang`, `hreflang`, titre et description.
- La page des écrans suit la même règle : `/screens/`, `/fr/screens/`, `/de/screens/`.
- Ton : tutoiement en français et en allemand, phrases courtes, aucune promesse que l'app ne tient pas encore.

## App mobile (prévu)

Les textes seront regroupés dans `lib/l10n/`, un fichier par langue, avec la langue du téléphone par défaut et un choix manuel dans les réglages.
