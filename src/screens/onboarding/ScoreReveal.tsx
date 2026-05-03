import { useTranslation } from "react-i18next";
import { Navigate, useNavigate } from "react-router-dom";
import { UserTypeCard } from "../../components/domain/UserTypeCard";
import { Button } from "../../components/ui/Button";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { ScoreRing } from "../../components/ui/ScoreRing";
import { useOnboardingStore } from "../../stores/onboardingStore";
import { getScoreTone } from "../../utils/scoreCalc";

export function ScoreReveal() {
  const { t } = useTranslation(["common", "onboarding", "dashboard"]);
  const navigate = useNavigate();
  const profile = useOnboardingStore((state) => state.profile);

  if (!profile) {
    return <Navigate to="/onboarding/calculating" replace />;
  }

  return (
    <div className="nr-scroll flex min-h-full flex-1 flex-col overflow-y-auto px-5 pb-10 pt-12">
      <div className="nr-label">{t("common:appName")}</div>
      <div className="nr-label-accent mt-1">{t("onboarding:baselineScore")}</div>

      <div className="mt-8 flex justify-center">
        <ScoreRing value={profile.score} tone={getScoreTone(profile.score)} />
      </div>

      <div className="mt-8">
        <div className="nr-label mb-3">{t("onboarding:resetProfile")}</div>
        <UserTypeCard userType={profile.userType} />
      </div>

      <div className="mt-5 grid gap-3">
        <ProgressBar label={t("dashboard:subscores.drive")} value={profile.subscores.drive} tone="blue" />
        <ProgressBar label={t("dashboard:subscores.sleep")} value={profile.subscores.sleep} tone="gold" />
        <ProgressBar label={t("dashboard:subscores.focus")} value={profile.subscores.focus} tone="blue" />
        <ProgressBar
          label={t("dashboard:subscores.cravingControl")}
          value={profile.subscores.cravingControl}
          tone="green"
        />
      </div>

      <div className="mt-8">
        <Button onClick={() => navigate("/paywall")}>{t("common:viewProtocol")}</Button>
      </div>
    </div>
  );
}

