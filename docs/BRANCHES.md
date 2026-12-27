# Branches

| Branche | Rôle |
|---|---|
| `main` | Version en ligne : Netlify publie `landing-react/` à partir d'elle |
| `dev` | Intégration avant `main` |
| Branches de travail | Une par sujet, par exemple `refonte-site` |

1. Travailler sur une branche de travail, puis la fusionner dans `dev`.
2. Attendre que la CI soit verte (types, tests, build).
3. Fusionner `dev` dans `main`.

Messages de commit : une phrase qui dit ce qui change, par exemple « Page de lancement : corrige le compteur sur téléphone ».
