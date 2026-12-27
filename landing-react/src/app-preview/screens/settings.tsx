import type { ReactNode } from "react";
import type { AppText } from "@/content/app";
import { Blocks } from "../blocks";
import { Phone } from "../phone";

function Row({ name, value, on }: { name: string; value?: ReactNode; on?: boolean }) {
  return (
    <li className="flex min-h-14 items-center justify-between border-b border-ink/12 text-lg last:border-0">
      <span className="font-semibold">{name}</span>
      {value && <span className="text-ink/70">{value}</span>}
      {on !== undefined && (
        <span className={`phone-toggle ${on ? "phone-toggle-on" : ""}`}>
          <span />
        </span>
      )}
    </li>
  );
}

/** Where steps and sleep come from on each kind of phone. */
function HealthSource() {
  return (
    <>
      <span className="on-ios">Apple Health</span>
      <span className="on-android">Health Connect</span>
    </>
  );
}

export function SettingsScreen({ t, label }: { t: AppText["settings"]; label: string }) {
  const group = "rounded-[5cqw] bg-white px-5";
  return (
    <Phone label={label} screen="bg-cream">
      <div className="flex flex-1 flex-col gap-4 px-6 pb-10">
        <p className="app-title pt-2 pb-2">{t.title}</p>
        <div className="rounded-[5cqw] bg-cobalt p-5 text-cream">
          <p className="mb-4 flex items-end justify-between text-lg font-semibold">
            {t.cap}
            <span className="font-pixel text-5xl leading-[.7] font-normal text-sun">{t.capValue}</span>
          </p>
          <Blocks count={18} filled={9} on="bg-sun" off="bg-cream/25" className="h-6" />
        </div>
        <ul className={group}>
          <Row name={t.health} value={<HealthSource />} />
          <Row name={t.apps} value={t.appsValue} />
        </ul>
        <ul className={group}>
          <Row name={t.quiet} on />
          <Row name={t.dark} on={false} />
          <Row name={t.language} value={t.languageValue} />
        </ul>
        <ul className={group}>
          <Row name={t.export} />
          <li className="flex min-h-14 items-center text-lg font-semibold text-[#c22e22]">{t.erase}</li>
        </ul>
      </div>
    </Phone>
  );
}
