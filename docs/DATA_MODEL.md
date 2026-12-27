# Modèle de données

> **Version** 2.0, décembre 2026. Base du serveur prévu pour la V1 : PostgreSQL avec Prisma. Le téléphone garde les mêmes données dans SQLite.

## Tables

| Table | Contenu |
| :-- | :-- |
| `users` | Un compte : identifiant Firebase, prénom affiché, langue |
| `chicks` | Le poussin : nom, XP cumulés, tenue portée |
| `days` | Une journée par personne : XP déjà mangés, bouclier utilisé ou non |
| `activities` | Ce qui a été fait ce jour-là, une fois par type |
| `friendships` | Une demande d'ami et sa réponse |
| `challenges`, `challenge_members` | Un objectif commun et la part de chacun |
| `devices` | Les téléphones à prévenir |

## Ce qui se calcule, et ne s'enregistre pas

| Valeur | Calcul |
| :-- | :-- |
| XP du jour | Somme des activités, 80 au maximum |
| XP à donner | XP du jour moins XP déjà mangés |
| Niveau | À partir des XP cumulés, voir [les règles](POINTS_SYSTEM_RESEARCH.md#niveaux-proposition-à-tester) |
| Série | Jours consécutifs avec une activité ou un bouclier |
| Étape du poussin | À partir du niveau |

Une valeur calculée ne peut pas contredire les données dont elle vient.

## Ce qui n'est pas dans la base

- **Le temps d'écran et les applis limitées** restent sur le téléphone.
- **Les données de santé** aussi. Un objectif commun en pas n'envoie que le total de la personne pour cet objectif.
- **L'humeur du poussin** n'existe pas : il n'est jamais triste.
- **Aucun mot de passe** : la connexion passe par Firebase.
- **L'offre Plus et les échanges du coach** seront ajoutés quand ces fonctions seront décidées.

## Schéma

Vérifié avec `prisma validate`.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id          String   @id @default(uuid()) @db.Uuid
  firebaseUid String   @unique @map("firebase_uid")
  name        String   @db.VarChar(40)
  language    Language @default(en)
  createdAt   DateTime @default(now()) @map("created_at") @db.Timestamptz()

  chick       Chick?
  days        Day[]
  devices     Device[]
  invitesSent Friendship[]      @relation("sent")
  invitesGot  Friendship[]      @relation("received")
  challenges  ChallengeMember[]

  @@map("users")
}

model Chick {
  userId  String  @id @map("user_id") @db.Uuid
  name    String  @db.VarChar(20)
  totalXp Int     @default(0) @map("total_xp")
  outfit  String? @db.VarChar(20)
  user    User    @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("chicks")
}

model Day {
  id         String     @id @default(uuid()) @db.Uuid
  userId     String     @map("user_id") @db.Uuid
  date       DateTime   @db.Date
  fed        Int        @default(0)
  shielded   Boolean    @default(false)
  updatedAt  DateTime   @updatedAt @map("updated_at") @db.Timestamptz()
  user       User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  activities Activity[]

  @@unique([userId, date])
  @@map("days")
}

model Activity {
  id      String       @id @default(uuid()) @db.Uuid
  dayId   String       @map("day_id") @db.Uuid
  kind    ActivityKind
  xp      Int          @db.SmallInt
  minutes Int          @default(0) @db.SmallInt
  source  Source       @default(manual)
  doneAt  DateTime     @map("done_at") @db.Timestamptz()
  day     Day          @relation(fields: [dayId], references: [id], onDelete: Cascade)

  @@unique([dayId, kind])
  @@map("activities")
}

model Friendship {
  fromId    String           @map("from_id") @db.Uuid
  toId      String           @map("to_id") @db.Uuid
  status    FriendshipStatus @default(pending)
  createdAt DateTime         @default(now()) @map("created_at") @db.Timestamptz()
  from      User             @relation("sent", fields: [fromId], references: [id], onDelete: Cascade)
  to        User             @relation("received", fields: [toId], references: [id], onDelete: Cascade)

  @@id([fromId, toId])
  @@index([toId])
  @@map("friendships")
}

model Challenge {
  id       String            @id @default(uuid()) @db.Uuid
  goal     Int
  unit     ChallengeUnit
  startsOn DateTime          @map("starts_on") @db.Date
  endsOn   DateTime          @map("ends_on") @db.Date
  members  ChallengeMember[]

  @@map("challenges")
}

model ChallengeMember {
  challengeId String    @map("challenge_id") @db.Uuid
  userId      String    @map("user_id") @db.Uuid
  amount      Int       @default(0)
  challenge   Challenge @relation(fields: [challengeId], references: [id], onDelete: Cascade)
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@id([challengeId, userId])
  @@index([userId])
  @@map("challenge_members")
}

model Device {
  id        String @id @default(uuid()) @db.Uuid
  userId    String @map("user_id") @db.Uuid
  pushToken String @unique @map("push_token")
  user      User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@map("devices")
}

enum Language {
  en
  fr
  de
}

enum ActivityKind {
  walk
  read
  breathe
  dinner
  sleep
}

enum Source {
  manual
  focus
  health
}

enum FriendshipStatus {
  pending
  accepted
  blocked
}

enum ChallengeUnit {
  steps
  minutes
  activities
}
```

## Synchronisation

1. Le téléphone enregistre d'abord chez lui.
2. Il envoie les journées modifiées dès qu'il a du réseau.
3. Si deux téléphones ont changé la même journée, leurs activités sont réunies. Comme un type ne compte qu'une fois par jour, rien n'est compté en double.
4. Effacer le compte supprime toutes les lignes liées, grâce à `onDelete: Cascade`.
