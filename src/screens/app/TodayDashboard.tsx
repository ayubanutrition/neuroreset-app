import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ProtocolPillar } from "../../components/domain/ProtocolPillar";
import { ResetStatusCard } from "../../components/domain/ResetStatusCard";
import { UserTypeCard } from "../../components/domain/UserTypeCard";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { protocolPillarKeys } from "../../types";
import { useAppStore } from "../../stores/appStore";
import { useOnboardingStore } from "../../stores/onboardingStore";
import { getDayNumber, getLocalDateKey } from "../../utils/date";
import {
  calculateLiveScore,
  clampScore,
  getCravingRiskKey,
  getInterpretationKey,
  getResetPhaseKey,
  getScoreTone,
  getSleepSignalKey
} from "../../utils/scoreCalc";

export function TodayDashboard() {
  const { t } = useTranslation(["dashboard", "usertype", "onboarding", "common"]);
  const navigate = useNavigate();
  const profile = useOnboardingStore((state) => state.profile);
  const resetStartedAt = useAppStore((state) => state.resetStartedAt);
  const protocolPillarsByDate = useAppStore((state) => state.protocolPillarsByDate);
  const toggleProtocolPillar = useAppStore((state) => state.toggleProtocolPillar);
  const checkIns = useAppStore((state) => state.checkIns);
  const cravings = useAppStore((state) => state.cravings);

  if (!profile) {
    return null;
  }

  const todayKey = getLocalDateKey();
  const todaysPillars = protocolPillarsByDate[todayKey] ?? [false, false, false, false, false];
  const completedPillars = todaysPillars.filter(Boolean).length;
  const latestCheckIn = [...checkIns].sort((a, b) => b.dateKey.localeCompare(a.dateKey))[0];
  const todaysCravings = cravings.filter((entry) => entry.dateKey === todayKey);
  const liveScore = calculateLiveScore({
    baselineScore: profile.score,
    completedPillars,
    latestCheckIn,
    todaysCravings
  });
  const dayNumber = getDayNumber(resetStartedAt);
  const cravingSignal = clampScore(profile.subscores.cravingControl - todaysCravings.length * 8);
  const sleepSignal = clampScore(profile.subscores.sleep - (latestCheckIn?.anxiety ?? 0) * 5);

  return (
    <div className="px-5 pb-6 pt-5">
      <ResetStatusCard
        dayNumber={dayNumber}
        phaseKey={getResetPhaseKey(liveScore)}
        score={liveScore}
        tone={getScoreTone(liveScore)}
        streak={dayNumber}
        userTypeLabel={t(`usertype:${profile.userType}.title`)}
        cravingRiskKey={getCravingRiskKey(cravingSignal)}
        sleepSignalKey={getSleepSignalKey(sleepSignal)}
        interpretation={t(`dashboard:interpretation.${getInterpretationKey(liveScore)}`)}
      />

      <div className="mt-4">
        <UserTypeCard userType={profile.userType} />
      </div>

      <Card className="mt-4 p-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="nr-label">{t("dashboard:dailyProtocol")}</span>
          <span className={`font-mono text-[10px] ${completedPillars === 5 ? "text-nr-green" : "text-nr-dim"}`}>
            {completedPillars}/5
          </span>
        </div>
        <div className="space-y-2">
          {protocolPillarKeys.map((key, index) => (
            <ProtocolPillar
              key={key}
              index={index}
              checked={todaysPillars[index]}
              title={t(`dashboard:pillars.${key}.title`)}
              description={t(`dashboard:pillars.${key}.description`)}
              onToggle={() => toggleProtocolPillar(todayKey, index)}
            />
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button className="py-[13px] text-[11px]" onClick={() => navigate("/app/track")}>
            {t("dashboard:logCheckIn")}
          </Button>
          <Button
            variant="secondary"
            className="py-[13px] text-[11px]"
            onClick={() => navigate("/app/track?compose=craving")}
          >
            {t("dashboard:logCraving")}
          </Button>
        </div>
      </Card>
    </div>
  );
}

