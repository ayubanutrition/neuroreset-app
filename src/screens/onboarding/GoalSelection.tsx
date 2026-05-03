import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { OnboardingScaffold } from "../../components/layout/OnboardingScaffold";
import { Button } from "../../components/ui/Button";
import { SelectCard } from "../../components/ui/SelectCard";
import { enabledGoals, futureGoals } from "../../types";
import { useOnboardingStore } from "../../stores/onboardingStore";

export function GoalSelection() {
  const { t } = useTranslation(["common", "onboarding"]);
  const navigate = useNavigate();
  const goal = useOnboardingStore((state) => state.goal);
  const setGoal = useOnboardingStore((state) => state.setGoal);

  return (
    <OnboardingScaffold
      step={1}
      title={t("onboarding:goalTitle")}
      subtitle={t("onboarding:goalSubtitle")}
      backTo="/onboarding/disclaimer"
      backLabel={t("common:back")}
      footer={
        <Button disabled={!goal} onClick={() => navigate("/onboarding/frequency")}>
          {t("common:next")}
        </Button>
      }
    >
      <div className="space-y-3">
        {enabledGoals.map((option) => (
          <SelectCard
            key={option}
            label={t(`onboarding:goals.${option}`)}
            selected={goal === option}
            onClick={() => setGoal(option)}
          />
        ))}
        {futureGoals.map((option) => (
          <SelectCard
            key={option}
            label={t(`onboarding:goals.${option}`)}
            selected={false}
            disabled
            badge={t("common:soon")}
            onClick={() => undefined}
          />
        ))}
      </div>
    </OnboardingScaffold>
  );
}

