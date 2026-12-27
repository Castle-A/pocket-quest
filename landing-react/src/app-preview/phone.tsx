import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";

type Props = {
  /** Read aloud in place of the picture. Without it, the screen is live and its controls stay reachable. */
  label?: string;
  tone?: "dark" | "light";
  screen: string;
  className?: string;
  children: ReactNode;
};

/** A phone whose content is laid out on a 393 point wide screen, whatever its size on the page. iPhone or Android: `data-platform` on the page decides (see app-preview.css). */
export function Phone({ label, tone = "dark", screen, className = "", children }: Props) {
  return (
    <div className={`phone ${className}`} role={label ? "img" : undefined} aria-label={label}>
      <div className={`phone-screen ${screen}`} inert={label ? true : undefined} aria-hidden={label ? true : undefined}>
        <StatusBar tone={tone} />
        {children}
        <span className={`phone-home ${tone === "dark" ? "bg-ink" : "bg-cream"}`} />
      </div>
    </div>
  );
}

function StatusBar({ tone }: { tone: "dark" | "light" }) {
  return (
    <div aria-hidden="true" className={`relative z-10 flex h-14 shrink-0 items-center justify-between px-9 pt-2 text-base font-bold ${tone === "dark" ? "text-ink" : "text-cream"}`}>
      <span>9:41</span>
      <span className="phone-camera" />
      <span className="flex items-end gap-0.5">
        {[1.5, 2.25, 3, 3.75].map((height) => (
          <span key={height} className="w-1 bg-current" style={{ height: `calc(var(--spacing) * ${height})` }} />
        ))}
        <span className="phone-battery">
          <span />
        </span>
      </span>
    </div>
  );
}

const TABS: IconName[] = ["today", "focus", "guild", "week", "coach"];
export type TabLabels = Record<"today" | "focus" | "guild" | "week" | "coach", string>;

export function TabBar({ active, labels }: { active: keyof TabLabels; labels: TabLabels }) {
  return (
    <div aria-hidden="true" className="flex shrink-0 border-t-2 border-ink/12 bg-cream px-3 pt-2.5 pb-7">
      {TABS.map((tab) => (
        <span key={tab} className={`grid flex-1 justify-items-center gap-1 text-xs font-semibold ${tab === active ? "text-cobalt" : "text-ink/60"}`}>
          <span className={`tab-icon ${tab === active ? "tab-active" : ""}`}>
            <Icon name={tab} className="size-6" />
          </span>
          {labels[tab as keyof TabLabels]}
        </span>
      ))}
    </div>
  );
}
