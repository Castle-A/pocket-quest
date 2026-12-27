# QuestPocket

**Swap your scroll.** QuestPocket is a mobile app in the making that replaces screen time with something real: a book, a hike, a dinner with friends. Time away from the screen earns XP, and XP feeds and grows a small animal. It never buys screen time. This repository holds its launch site and the product design documents.

**[Live site](https://questpocket.netlify.app)**, **[Case study](https://www.castle-a.com/en/projects/questpocket)**

![Ten screens of the app on iPhone, and three on Apple Watch](docs/screens/en-iphone.webp)

![The same screens on an Android phone and a Galaxy Watch](docs/screens/en-android.webp)

**[See the ten screens in full size](https://questpocket.netlify.app/screens/)**

## The launch site

Visitors play one day of the app inside a phone on the page: tick what you did off screen, earn XP, feed the chick. Made of 3D cubes, it hatches, eats and grows as they play.

- **The screens are code, not pictures:** each one is a React component laid out on a 393 point grid, sharp at any size and translated with the rest of the site.
- **iPhone or Android:** one switch turns every phone and watch into the other system, and visitors start with their own.
- **Voxel pet in code:** the chick is described as cubes in TypeScript and drawn with Three.js, one draw call per body part. No 3D file to download.
- **Light first:** still pictures of the chick come with the page. Three.js loads at the first gesture and draws on a small canvas that follows the chick.
- **Sand that really falls:** a pixel hourglass, simulated grain by grain on a 31 by 53 grid, shows how long the visitor has been on the page.
- **Three languages:** English, French and German, each with its own static page.
- **Works for everyone:** the still pictures replace the 3D without WebGL, `prefers-reduced-motion` is respected, and the demo works with a keyboard.
- **Launch list** through Netlify Forms, with a honeypot against spam.

Built with Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4 and Three.js.

### Run it

```bash
cd landing-react
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm test           # demo rules, path of the pet, falling sand
npm run build      # static site in out/
```

### Find your way

| Folder in `landing-react/src` | What it holds |
| :-- | :-- |
| `day/` | Rules of the demo: XP, daily goal, meals and growth of the pet |
| `app-preview/` | The phone and the watch, their icons and screens of the app |
| `platform/` | iPhone or Android: detection and switch |
| `hourglass/` | The hourglass: falling sand, drawing, visit clock |
| `pet/` | The chick: cubes, 3D model, path along the page, drawing loop |
| `content/` | All texts, one file per language |
| `components/` | Page sections |
| `app/` | Routes and styles |

## Product documents

Written in French, in [`docs/`](docs).

| Document | Topic |
| :-- | :-- |
| [PRD](docs/PRD.md) | Problem, principles, features, risks |
| [ROADMAP](docs/ROADMAP.md) | Steps, each with the question it must answer |
| [ARCHITECTURE](docs/ARCHITECTURE.md), [DATA_MODEL](docs/DATA_MODEL.md) | Planned app and backend |
| [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md), [SCREENS](docs/WIREFRAMES.md) | Interface of the app |
| [POINTS_SYSTEM_RESEARCH](docs/POINTS_SYSTEM_RESEARCH.md) | XP rules, and what other apps taught |
| [INTERVIEW_GUIDE](docs/INTERVIEW_GUIDE.md) | User interviews before the MVP |
| [I18N_GUIDE](docs/I18N_GUIDE.md), [BRANCHES](docs/BRANCHES.md) | Working rules |

**Status:** launch site online, ten app screens designed, mobile app not started.
