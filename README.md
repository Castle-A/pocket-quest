# QuestPocket

**Earn your scroll.** QuestPocket is a mobile app in the making: healthy habits pay you back in minutes for the apps you love. This repository holds its launch site and the product design documents.

**[Live site](https://questpocket.netlify.app)** · **[Case study](https://www.castle-a.com/en/projects/questpocket)**

![The launch site: the title "Earn your scroll" next to a 3D chick in its egg](landing-react/public/og.jpg)

## The launch site

Visitors play one day of the app right on the page: tick what you did, earn minutes, spend them. A chick made of 3D cubes hatches, grows and follows the scroll from section to section.

- **Voxel pet in code:** the chick is described as cubes in TypeScript and drawn with Three.js, one draw call per body part. No 3D file to download.
- **Three languages:** English, French and German, each with its own static page.
- **Works for everyone:** a flat drawing replaces the 3D without WebGL, `prefers-reduced-motion` is respected, and the demo works with a keyboard.
- **Launch list** through Netlify Forms, with a honeypot against spam.

Built with Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4 and Three.js.

### Run it

```bash
cd landing-react
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm test           # rules of the demo, path of the pet
npm run build      # static site in out/
```

### Find your way

| Folder in `landing-react/src` | What it holds |
| :-- | :-- |
| `day/` | Rules of the demo: minutes, daily ceiling, growth of the pet |
| `pet/` | The chick: cubes, 3D model, path along the page, drawing loop |
| `content/` | All texts, one file per language |
| `components/` | Page sections |
| `app/` | Routes and styles |

## Product documents

Written in French, in [`docs/`](docs).

| Document | Topic |
| :-- | :-- |
| [PRD](docs/PRD.md) | Vision, personas, features |
| [ROADMAP](docs/ROADMAP.md) | Phases from validation to stores |
| [ARCHITECTURE](docs/ARCHITECTURE.md) · [DATA_MODEL](docs/DATA_MODEL.md) | Planned app and backend |
| [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md) · [WIREFRAMES](docs/WIREFRAMES.md) | Interface of the app |
| [POINTS_SYSTEM_RESEARCH](docs/POINTS_SYSTEM_RESEARCH.md) | How other apps reward habits |
| [INTERVIEW_GUIDE](docs/INTERVIEW_GUIDE.md) | User interviews before the MVP |
| [I18N_GUIDE](docs/I18N_GUIDE.md) · [BRANCHES](docs/BRANCHES.md) | Working rules |

**Status:** launch site done, mobile app not started.
