import { Flame, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/Card";
import { ScoreRing } from "../ui/ScoreRing";
import { cn } from "../../utils/cn";

interface ResetStatusCardProps {
  dayNumber: number;
  phaseKey: "hi" | "mid" | "lo";
  score: number;
  tone: "blue" | "gold" | "red";
  streak: number;
  userTypeLabel: string;
  cravingRiskKey: "low" | "moderate" | "high";
  sleepSignalKey: "stable" | "recovering" | "disrupted";
  interpretation: string;
}

const chipToneClasses = {
  low: "border-[rgba(45,216,163,.22)] bg-[rgba(45,216,163,.08)] text-nr-green",
  moderate: "border-[rgba(201,164,82,.22)] bg-[rgba(201,164,82,.08)] text-nr-gold",
  high: "border-[rgba(240,112,112,.22)] bg-[rgba(240,112,112,.08)] text-nr-red",
  stable: "border-[rgba(45,216,163,.22)] bg-[rgba(45,216,163,.08)] text-nr-green",
  recovering: "border-[rgba(201,164,82,.22)] bg-[rgba(201,164,82,.08)] text-nr-gold",
  disrupted: "border-[rgba(240,112,112,.22)] bg-[rgba(240,112,112,.08)] text-nr-red"
} as const;

export function ResetStatusCard({
  dayNumber,
  phaseKey,
  score,
  tone,
  streak,
  userTypeLabel,
  cravingRiskKey,
  sleepSignalKey,
  interpretation
}: ResetStatusCardProps) {
  const { t } = useTranslation(["common", "dashboard"]);

  return (
    <Card variant="hero" className="overflow-hidden rounded-[18px] border-nr-border">
      <div className="border-b border-white/[0.035] bg-[linear-gradient(180deg,#161620_0%,rgba(22,22,32,0)_100%)] px-5 pb-4 pt-[18px]">
        <div className="mb-2 flex items-center justify-between">
          <span className="nr-label-accent">{t("dashboard:statusLabel")}</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(45,216,163,.22)] bg-[rgba(45,216,163,.08)] px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.06em] text-nr-green">
            <span className="h-[5px] w-[5px] rounded-full bg-current" />
            {t("dashboard:active")}
          </span>
        </div>
        <div className="font-display text-[13px] font-bold tracking-[0.03em] text-nr-muted">
          {t("common:day")} {dayNumber} · <span className="text-nr-text">{t(`dashboard:phase.${phaseKey}`)}</span>
        </div>
      </div>

      <div className="relative overflow-hidden px-5 pb-5 pt-5">
        <div className="pointer-events-none absolute left-1/2 top-[-30px] h-[200px] w-[300px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_20%,rgba(79,142,247,.08)_0%,transparent_65%)]" />
        <div className="relative flex items-center gap-4">
          <ScoreRing value={score} tone={tone} compact />
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex items-center gap-2">
              <Flame size={12} className="text-[#F97316]" />
              <span className="font-display text-[12px] font-bold text-[#F97316]">{streak}</span>
              <span className="nr-label">{t("dashboard:dayStreak")}</span>
            </div>
            <div className="rounded-chip border border-nr-border bg-nr-surface-2 px-3 py-3">
              <div className="nr-label mb-1">{t("onboarding:resetProfile")}</div>
              <div className="font-display text-[13px] font-bold tracking-[0.03em] text-nr-text">{userTypeLabel}</div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-[12px] border border-nr-border bg-nr-surface-2 px-[14px] py-[11px]">
            <div className="nr-label mb-[6px]">{t("dashboard:cravingRiskLabel")}</div>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-[9px] py-[3px] font-display text-[10px] font-bold uppercase tracking-[0.06em]",
                chipToneClasses[cravingRiskKey]
              )}
            >
              <span className="h-[5px] w-[5px] rounded-full bg-current" />
              {t(`dashboard:risk.${cravingRiskKey}`)}
            </span>
          </div>
          <div className="rounded-[12px] border border-nr-border bg-nr-surface-2 px-[14px] py-[11px]">
            <div className="nr-label mb-[6px]">{t("dashboard:sleepSignalLabel")}</div>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-[9px] py-[3px] font-display text-[10px] font-bold uppercase tracking-[0.06em]",
                chipToneClasses[sleepSignalKey]
              )}
            >
              <span className="h-[5px] w-[5px] rounded-full bg-current" />
              {t(`dashboard:sleep.${sleepSignalKey}`)}
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-chip border border-white/[0.04] bg-black/15 px-4 py-3">
          <div className="flex items-start gap-2">
            <Sparkles size={14} className="mt-0.5 shrink-0 text-nr-blue" />
            <p className="text-[12px] leading-5 text-nr-muted">{interpretation}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

