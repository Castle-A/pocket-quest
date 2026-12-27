# Architecture prévue

> **Version** 2.0, décembre 2026. Seul le site de lancement existe. Tout ce qui suit décrit l'app à construire.

## Choix

| Partie | Choix | Raison |
| :-- | :-- | :-- |
| App | Flutter, état avec Riverpod | Un seul code pour iPhone et Android, et des écrans entièrement dessinés sur mesure |
| Temps d'écran | Swift sur iOS, Kotlin sur Android | Ces fonctions du système n'existent pas en Flutter seul |
| Données locales | SQLite | Tout marche hors ligne, et une seule base du MVP à la V1 |
| Serveur (V1) | NestJS, PostgreSQL, Prisma | TypeScript comme le site, relations claires entre amis et défis |
| Connexion (V1) | Firebase Auth | Apple, Google et e-mail sans stocker de mot de passe |
| Notifications (V1) | Firebase Cloud Messaging | Une seule voie pour les deux systèmes |
| Montres (V2) | SwiftUI et Compose for Wear OS | Flutter ne fait pas d'app Apple Watch |

Le MVP n'a pas de serveur. Redis, WebSocket et files d'attente ne sont pas prévus : rien dans l'app n'en a besoin aujourd'hui.

## Vue d'ensemble

```
Téléphone                                          Serveur (à partir de la V1)

Écrans Flutter
     |
Règles (XP, série, poussin)  <->  SQLite  <-- HTTPS -->  NestJS  <->  PostgreSQL
     |
Ponts natifs                                             Firebase : connexion, notifications
  - temps d'écran
  - santé (pas, sommeil)
```

Les règles sont écrites sans dépendre de Flutter, comme `care.ts` sur le site : elles se testent seules.

## Ce que les systèmes permettent

C'est le premier risque du projet. Il se vérifie avec un [prototype](ROADMAP.md#1-prototype-technique) avant le MVP.

| Besoin | iOS | Android |
| :-- | :-- | :-- |
| Choisir les applis limitées | Sélecteur d'Apple. L'app reçoit des jetons, pas les noms | Liste des applis installées, usage à justifier auprès de Google |
| Proposer autre chose à l'ouverture | Écran « shield » d'Apple : titre, texte et deux boutons, sans mise en page libre | Écran de l'app affiché par-dessus, avec accord de l'utilisateur |
| Lire le temps passé | Affichable seulement dans une extension isolée. L'app ne peut pas récupérer les chiffres | Lisible avec l'accès aux données d'utilisation |
| Pas et sommeil | HealthKit | Health Connect. [Google Fit s'arrête fin 2026](https://developer.android.com/health-and-fitness/health-connect/migration/fit) |

Conséquences pour les écrans dessinés :

- **À la place d'une appli** : sur iPhone, les trois idées tiendront en une seule dans l'écran d'Apple. L'écran complet peut suivre par une notification.
- **Semaine** : sur iPhone, le temps à scroller devra être dessiné dans l'extension, à côté du temps loin de l'écran.
- **Coach** : sur iPhone, il ne connaîtra pas le temps de scroll. Il s'appuiera sur les activités et sur les fois où une appli limitée a été ouverte ou laissée fermée.
- **Distribution** : Apple doit accorder l'autorisation Family Controls à l'app et à chaque extension.

L'isolement du temps d'écran est confirmé par Apple sur [son forum](https://developer.apple.com/forums/thread/818174). Les autres points sont à vérifier sur la version d'iOS du moment.

## Dossiers de l'app

```
lib/
  rules/        XP, série, niveaux, poussin : Dart pur, sans écran
  data/         SQLite, synchronisation
  platform/     ponts vers Swift et Kotlin
  features/     un dossier par écran : today, swap, focus, guild, week, coach, chick, settings, plus
  ui/           couleurs, jauges en blocs, icônes, poussin
  l10n/         fr, en, de
ios/            extensions Swift pour le temps d'écran
android/        service Kotlin pour le temps d'écran
```

## Serveur (V1)

| Module | Rôle |
| :-- | :-- |
| `auth` | Vérifie le jeton Firebase |
| `sync` | Reçoit et renvoie les journées |
| `guild` | Amis, objectif commun |
| `push` | Notifications |
| `account` | Export et effacement complet |

Le téléphone fait foi : le serveur garde une copie. Hors ligne, rien n'est bloqué.

## Sécurité et vie privée

| Donnée | Où elle va |
| :-- | :-- |
| Temps d'écran, applis limitées | Ne quittent jamais le téléphone |
| Pas et sommeil | Lus sur le téléphone. Le serveur reçoit l'activité cochée, et le total de pas si la personne participe à un objectif commun |
| Activités, série, poussin | Serveur, si un compte est créé |
| Ce que voient les amis | Le poussin, la série, la part dans l'objectif commun |
| Coach (V2) | Un résumé de la semaine, sans nom ni identifiant |

- Serveurs dans l'Union européenne, échanges chiffrés, base chiffrée au repos.
- Effacer son compte efface les données du serveur, sauvegardes comprises, sous 30 jours.
- Aucun secret dans le dépôt : variables d'environnement du serveur et secrets GitHub.

## Qualité

- Tests des règles à chaque envoi, comme pour le site aujourd'hui.
- Tests d'écrans en trois langues et deux tailles de texte.
- Les parties natives se testent sur de vrais téléphones : les simulateurs ne reproduisent pas bien le temps d'écran.
