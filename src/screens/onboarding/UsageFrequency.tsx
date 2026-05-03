import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { OnboardingScaffold } from "../../components/layout/OnboardingScaffold";
import { Button } from "../../components/ui/Button";
import { SelectCard } from "../../components/ui/SelectCard";
import { frequencyOptions } from "../../types";
import { useOnboardingStore } from "../../stores/onboardingStore";

export function UsageFrequency() {
  const { t } = useTranslation(["common", "onboarding"]);
  const navigate = useNavigate();
  const frequency = useOnboardingStore((state) => state.frequency);
  const setFrequency = useOnboardingStore((state) => state.setFrequency);

  return (
    <OnboardingScaffold
      step={2}
      title={t("onboarding:frequencyTitle")}
      backTo="/onboarding/goal"
      backLabel={t("common:back")}
      footer={
        <Button disabled={!frequency} onClick={() => navigate("/onboarding/history")}>
          {t("common:next")}
        </Button>
      }
    >
      <div className="space-y-3">
        {frequencyOptions.map((option) => (
          <SelectCard
            key={option}
            label={t(`onboarding:frequencies.${option}`)}
            selected={frequency === option}
            onClick={() => setFrequency(option)}
          />
        ))}
      </div>
    </OnboardingScaffold>
  );
}

