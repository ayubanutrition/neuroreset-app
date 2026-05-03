import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Card } from "../../components/ui/Card";
import { useAppStore } from "../../stores/appStore";
import { useOnboardingStore } from "../../stores/onboardingStore";
import { getDayNumber, getRecentDateKeys } from "../../utils/date";
import { calculateLiveScore } from "../../utils/scoreCalc";

export function ProgressScreen() {
  const { t, i18n } = useTranslation(["progress", "track"]);
  const profile = useOnboardingStore((state) => state.profile);
  const resetStartedAt = useAppStore((state) => state.resetStartedAt);
  const protocolPillarsByDate = useAppStore((state) => state.protocolPillarsByDate);
  const checkIns = useAppStore((state) => state.checkIns);
  const cravings = useAppStore((state) => state.cravings);

  if (!profile) {
    return null;
  }

  const dayNumber = getDayNumber(resetStartedAt);
  const currentStreak = dayNumber;
  const bestStreak = dayNumber;

  const recentDateKeys = useMemo(() => getRecentDateKeys(7), []);

  const stripValues = recentDateKeys.map((dateKey) => {
    const completedPillars = (protocolPillarsByDate[dateKey] ?? []).filter(Boolean).length;
    const dailyCheckIn = checkIns.find((entry) => entry.dateKey === dateKey);
    const dailyCravings = cravings.filter((entry) => entry.dateKey === dateKey);
    return calculateLiveScore({
      baselineScore: profile.score,
      completedPillars,
      latestCheckIn: dailyCheckIn,
      todaysCravings: dailyCravings
    });
  });

  const currentScore = stripValues[stripValues.length - 1] ?? profile.score;
  const scoreDelta = currentScore - profile.score;
  const recentSignals = [...checkIns].sort((left, right) => right.dateKey.localeCompare(left.dateKey)).slice(0, 5);

  return (
    <div className="px-5 pb-6 pt-[52px]">
      <h1 className="mb-6 font-display text-[22px] font-extrabold tracking-[0.04em] text-nr-text">
        {t("progress:title")}
      </h1>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: t("progress:current"), value: currentScore },
          { label: t("progress:baseline"), value: profile.score },
          { label: t("progress:delta"), value: scoreDelta > 0 ? `+${scoreDelta}` : `${scoreDelta}` },
          { label: t("progress:currentStreak"), value: `${currentStreak} ${t("progress:days")}` }
        ].map((item) => (
          <Card key={item.label} variant="soft" className="px-4 py-4">
            <div className="nr-label mb-2">{item.label}</div>
            <div className="font-mono text-[24px] font-bold tracking-[-0.03em] text-nr-text">{item.value}</div>
          </Card>
        ))}
      </div>

      <Card className="mt-4 p-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="nr-label">{t("progress:trend")}</span>
          <span className="font-mono text-[10px] text-nr-dim">
            {bestStreak} {t("progress:days")}
          </span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {stripValues.map((value, index) => {
            const height = Math.max(28, Math.round((value / 100) * 78));
            const date = new Date(`${recentDateKeys[index]}T12:00:00`);
            return (
              <div key={recentDateKeys[index]} className="flex flex-col items-center gap-2">
                <div className="flex h-24 w-full items-end rounded-module border border-nr-border bg-nr-surface-2 px-1 py-2">
                  <div
                    className={`w-full rounded-full ${index === stripValues.length - 1 ? "bg-nr-blue" : "bg-nr-gold/80"}`}
                    style={{ height }}
                  />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-nr-dim">
                  {new Intl.DateTimeFormat(i18n.resolvedLanguage === "de" ? "de-DE" : "en-US", {
                    weekday: "short"
                  })
                    .format(date)
                    .slice(0, 3)}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="mt-4 p-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="nr-label">{t("progress:recentSignals")}</span>
          <span className="font-mono text-[10px] text-nr-dim">
            {bestStreak} {t("progress:days")}
          </span>
        </div>
        {recentSignals.length === 0 ? (
          <div className="rounded-module border border-dashed border-nr-border-2 bg-nr-surface-2 px-4 py-5 text-[12px] text-nr-dim">
            {t("progress:noSignals")}
          </div>
        ) : (
          <div className="space-y-2">
            {recentSignals.map((signal) => (
              <div
                key={signal.id}
                className="rounded-module border border-nr-border bg-nr-surface-2 px-4 py-3"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-nr-text">
                    {signal.dateKey}
                  </span>
                  <span className="font-mono text-[10px] text-nr-dim">
                    {t("track:metrics.anxiety")} {signal.anxiety}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[12px] text-nr-muted">
                  <span>{t("track:metrics.mood")}: <span className="text-nr-text">{signal.mood}</span></span>
                  <span>{t("track:metrics.energy")}: <span className="text-nr-text">{signal.energy}</span></span>
                  <span>{t("track:metrics.focus")}: <span className="text-nr-text">{signal.focus}</span></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
