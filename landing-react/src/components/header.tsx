import { LANGS, pathOf, type Content, type Lang } from "@/content";

export function Header({ lang, t }: { lang: Lang; t: Content["nav"] }) {
  const links = [
    { href: "#day", label: t.play },
    { href: "#app", label: t.app },
    { href: "#rules", label: t.rules },
    { href: "#faq", label: t.faq },
  ];
  return (
    <header className="fixed inset-x-0 top-3 z-30 flex justify-center px-4 md:top-5">
      <a href="#main" className="button sr-only bg-ink text-cream focus:not-sr-only focus:absolute focus:left-4">{t.skip}</a>
      <div className="flex w-full max-w-5xl items-center justify-between gap-4 rounded-full bg-cream py-1.5 pr-2 pl-5 text-ink shadow-[0_4px_14px_rgb(20_19_15/.16)]">
        <a href="#top" className="font-pixel text-[1.75rem] leading-11">QuestPocket</a>
        <nav className="hidden gap-7 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="link leading-11">{link.label}</a>
          ))}
        </nav>
        <nav aria-label={t.languages} className="flex">
          {LANGS.map((other) => (
            <a
              key={other}
              href={pathOf(other)}
              hrefLang={other}
              lang={other}
              aria-current={other === lang ? "page" : undefined}
              className="grid size-11 place-items-center rounded-full text-sm font-semibold uppercase transition-colors hover:bg-ink/8 aria-[current]:bg-ink aria-[current]:text-cream"
            >
              {other}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
