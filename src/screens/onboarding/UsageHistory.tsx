import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { OnboardingScaffold } from "../../components/layout/OnboardingScaffold";
import { Button } from "../../components/ui/Button";
import { SelectCard } from "../../components/ui/SelectCard";
import { durationOptions, methodOptions } from "../../types";
import { useOnboardingStore } from "../../stores/onboardingStore";

export function UsageHistory() {
  const { t } = useTranslation(["common", "onboarding"]);
  const navigate = useNavigate();
  const duration = useOnboardingStore((state) => state.duration);
  const method = useOnboardingStore((state) => state.method);
  const setDuration = useOnboardingStore((state) => state.setDuration);
  const setMethod = useOnboardingStore((state) => state.setMethod);

  return (
    <OnboardingScaffold
      step={3}
      title={t("onboarding:historyTitle")}
      backTo="/onboarding/frequency"
      backLabel={t("common:back")}
      footer={
        <Button disabled={!duration || !method} onClick={() => navigate("/onboarding/timing")}>
          {t("common:next")}
        </Button>
      }
    >
      <div className="space-y-6">
        <div>
          <div className="nr-label mb-3">{t("onboarding:durationLabel")}</div>
          <div className="space-y-3">
            {durationOptions.map((option) => (
              <SelectCard
                key={option}
                label={t(`onboarding:durations.${option}`)}
                selected={duration === option}
                onClick={() => setDuration(option)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="nr-label mb-3">{t("onboarding:methodLabel")}</div>
          <div className="space-y-3">
            {methodOptions.map((option) => (
              <SelectCard
                key={option}
                label={t(`onboarding:methods.${option}`)}
                multi
                selected={method === option}
                onClick={() => setMethod(option)}
              />
            ))}
          </div>
        </div>
      </div>
    </OnboardingScaffold>
  );
}

