import type { Content } from "@/content";
import type { AppText } from "@/content/app";
import type { Day } from "@/day/wallet";
import { CoachScreen } from "./screens/coach";
import { FocusScreen } from "./screens/focus";
import { GateScreen } from "./screens/gate";
import { GuildScreen } from "./screens/guild";
import { PlusScreen } from "./screens/plus";
import { SettingsScreen } from "./screens/settings";
import { TodayScreen } from "./screens/today";
import { WardrobeScreen } from "./screens/wardrobe";
import { WeekScreen } from "./screens/week";
import { WelcomeScreen } from "./screens/welcome";

/** A day in progress, used wherever the Today screen is only shown: 35 minutes earned. */
const EXAMPLE_DAY: Day = { done: ["walk", "read"], spent: 0 };

export type ScreenName = keyof Content["board"]["screens"];
export const SCREENS: ScreenName[] = ["welcome", "today", "gate", "focus", "guild", "week", "coach", "wardrobe", "settings", "plus"];

type Props = { name: ScreenName; t: AppText; labels: Content["day"]; label: string; eager?: boolean };

/** One screen of the app as a picture, described by `label`. */
export function AppScreen({ name, t, labels, label, eager }: Props) {
  switch (name) {
    case "welcome":
      return <WelcomeScreen t={t.welcome} label={label} />;
    case "today":
      return <TodayScreen t={t} labels={labels} day={EXAMPLE_DAY} label={label} eager={eager} />;
    case "gate":
      return <GateScreen t={t.gate} label={label} />;
    case "focus":
      return <FocusScreen t={t.focus} label={label} />;
    case "guild":
      return <GuildScreen t={t.guild} tabs={t.tabs} label={label} />;
    case "week":
      return <WeekScreen t={t.week} tabs={t.tabs} label={label} />;
    case "coach":
      return <CoachScreen t={t.coach} tabs={t.tabs} label={label} />;
    case "wardrobe":
      return <WardrobeScreen t={t.wardrobe} label={label} />;
    case "settings":
      return <SettingsScreen t={t.settings} label={label} />;
    case "plus":
      return <PlusScreen t={t.plus} label={label} />;
  }
}
