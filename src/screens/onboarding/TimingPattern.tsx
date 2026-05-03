import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { OnboardingScaffold } from "../../components/layout/OnboardingScaffold";
import { Button } from "../../components/ui/Button";
import { SelectCard } from "../../components/ui/SelectCard";
import { timingOptions } from "../../types";
import { useOnboardingStore } from "../../stores/onboardingStore";

export function TimingPattern() {
  const { t } = useTranslation(["common", "onboarding"]);
  const navigate = useNavigate();
  const timingPatterns = useOnboardingStore((state) => state.timingPatterns);
  const toggleTimingPattern = useOnboardingStore((state) => state.toggleTimingPattern);

  return (
    <OnboardingScaffold
      step={4}
      title={t("onboarding:timingTitle")}
      subtitle={t("onboarding:timingSubtitle")}
      backTo="/onboarding/history"
      backLabel={t("common:back")}
      footer={
        <Button disabled={timingPatterns.length === 0} onClick={() => navigate("/onboarding/symptoms")}>
          {t("common:next")}
        </Button>
      }
    >
      <div className="space-y-3">
        {timingOptions.map((option) => (
          <SelectCard
            key={option}
            label={t(`onboarding:timings.${option}`)}
            multi
            selected={timingPatterns.includes(option)}
            onClick={() => toggleTimingPattern(option)}
          />
        ))}
      </div>
    </OnboardingScaffold>
  );
}

