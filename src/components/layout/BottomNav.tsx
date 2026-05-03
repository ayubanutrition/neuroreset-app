import { Activity, BarChart3, House, UserRound } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "../../utils/cn";

const items = [
  {
    to: "/app/today",
    key: "today",
    icon: House
  },
  {
    to: "/app/track",
    key: "track",
    icon: Activity
  },
  {
    to: "/app/progress",
    key: "progress",
    icon: BarChart3
  },
  {
    to: "/app/profile",
    key: "profile",
    icon: UserRound
  }
] as const;

export function BottomNav() {
  const { t } = useTranslation("dashboard");

  return (
    <nav className="nr-glass-nav absolute inset-x-0 bottom-0 flex px-1 pb-[22px] pt-[10px]">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex flex-1 flex-col items-center gap-[3px] px-1 py-1 font-display text-[9px] font-bold uppercase tracking-[0.1em] transition",
                isActive ? "text-nr-blue" : "text-nr-dim"
              )
            }
          >
            <Icon size={17} strokeWidth={2} />
            <span>{t(`tabs.${item.key}`)}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}

