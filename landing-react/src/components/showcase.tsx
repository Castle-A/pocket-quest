import { DesignNote } from "@/components/design-note";
import type { ReactNode } from "react";
import { AppScreen, type ScreenName } from "@/app-preview/app-screen";
import { Watch, WATCH_SCREENS } from "@/app-preview/watch";
import { PlatformSwitch } from "@/platform/platform-switch";
import { PetPicture, type Pose } from "@/app-preview/pet-picture";
import { content, screensPathOf, type Content, type Lang } from "@/content";
import { appText } from "@/content/app";

type PanelProps = { t: { title: string; text: string }; className: string; children: ReactNode };

/** Text above, app below, cut by the bottom edge so that the screen can be large enough to read. */
function Panel({ t, className, children }: PanelProps) {
  return (
    <li className={`showcase-panel ${className}`}>
      <div className="max-w-md">
        <h3 className="text-3xl leading-[1.02] font-extrabold tracking-[-.035em] text-balance md:text-[2.6rem]">{t.title}</h3>
        <p className="mt-3 text-lg leading-snug text-pretty">{t.text}</p>
      </div>
      {children}
    </li>
  );
}

const STAGES: Pose[] = ["egg", "chick", "band", "crown"];

export function Showcase({ lang, t }: { lang: Lang; t: Content["showcase"] }) {
  const { board, day } = content[lang];
  const screen = (name: ScreenName) => <AppScreen name={name} t={appText[lang]} labels={day} label={`${board.screens[name].title}: ${board.screens[name].text}`} />;
  return (
    <section id="app" className="pixel-edge relative bg-white px-3 py-24 text-ink [--edge:#fff] md:px-[6vw] md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-2 md:px-0">
        <h2 className="section-title">{t.title}</h2>
        <p className="max-w-sm text-lg text-pretty md:text-xl">{t.text}</p>
      </div>
      <div className="mt-8 px-2 md:mt-10 md:px-0">
        <PlatformSwitch label={t.platform} />
      </div>
      <ul className="mt-6 grid gap-3 md:mt-8 lg:grid-cols-12 md:gap-5">
        <Panel t={t.panels.swap} className="bg-sun lg:col-span-7">
          <div className="showcase-pair">
            {screen("swap")}
            {screen("today")}
          </div>
        </Panel>
        <Panel t={t.panels.focus} className="bg-ink text-cream lg:col-span-5">
          <div className="showcase-phone">{screen("focus")}</div>
        </Panel>
        <Panel t={t.panels.guild} className="bg-cream lg:col-span-5">
          <div className="showcase-phone">{screen("guild")}</div>
        </Panel>
        <Panel t={t.panels.week} className="bg-cobalt text-cream lg:col-span-7">
          <div className="showcase-pair">
            {screen("week")}
            {screen("coach")}
          </div>
        </Panel>
        <Panel t={t.panels.wardrobe} className="showcase-wide bg-coral lg:col-span-12">
          <div aria-hidden="true" className="flex items-end lg:order-last lg:col-span-2 lg:self-end">
            {STAGES.map((pose) => (
              <PetPicture key={pose} pose={pose} className="-mx-[1.2%] min-w-0 flex-1" />
            ))}
          </div>
          <div className="showcase-phone lg:row-span-2">{screen("wardrobe")}</div>
        </Panel>
        <Panel t={t.panels.watch} className="showcase-watches bg-sky lg:col-span-12">
          <div className="watch-row">
            {WATCH_SCREENS.map((name) => (
              <Watch key={name} screen={name} t={appText[lang]} label={board.watch[name]} />
            ))}
          </div>
        </Panel>
      </ul>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-2 md:px-0">
        <a href={screensPathOf(lang)} className="button bg-ink text-cream">{t.all}</a>
        <DesignNote note={t.note} photo={t.photo} />
      </div>
    </section>
  );
}
