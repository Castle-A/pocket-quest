import { AppScreen, SCREENS } from "@/app-preview/app-screen";
import { content, pathOf, type Lang } from "@/content";
import { appText } from "@/content/app";

/** Every screen of the app side by side, each with the reason behind it. */
export function ScreenBoard({ lang }: { lang: Lang }) {
  const { board, showcase, day } = content[lang];
  return (
    <main className="min-h-svh bg-cream px-5 pt-8 pb-24 text-ink md:px-[6vw]">
      <a href={`${pathOf(lang)}#app`} className="link leading-11 font-semibold">{board.back}</a>
      <h1 className="section-title mt-10 max-w-4xl">{board.title}</h1>
      <p className="mt-5 max-w-xl text-lg text-pretty md:text-xl">{board.text}</p>
      <ol className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {SCREENS.map((name, i) => (
          <li key={name} data-screen={name} className="mx-auto w-full max-w-88">
            <AppScreen name={name} t={appText[lang]} labels={day} label={board.screens[name].title} eager={i < 3} />
            <h2 className="mt-7 text-2xl font-extrabold tracking-tight">{board.screens[name].title}</h2>
            <p className="mt-1 text-lg leading-snug text-pretty">{board.screens[name].text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-16 text-ink/70">{showcase.note}</p>
    </main>
  );
}
