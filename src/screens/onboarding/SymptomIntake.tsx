import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { OnboardingScaffold } from "../../components/layout/OnboardingScaffold";
import { Button } from "../../components/ui/Button";
import { SymptomRater } from "../../components/ui/SymptomRater";
import { symptomKeys } from "../../types";
import { useOnboardingStore } from "../../stores/onboardingStore";

export function SymptomIntake() {
  const { t } = useTranslation(["common", "onboarding"]);
  const navigate = useNavigate();
  const symptoms = useOnboardingStore((state) => state.symptoms);
  const setSymptom = useOnboardingStore((state) => state.setSymptom);

  return (
    <OnboardingScaffold
      step={5}
      title={t("onboarding:symptomsTitle")}
      subtitle={t("onboarding:symptomsSubtitle")}
      backTo="/onboarding/timing"
      backLabel={t("common:back")}
      footer={<Button onClick={() => navigate("/onboarding/calculating")}>{t("common:next")}</Button>}
    >
      <div className="space-y-3">
        {symptomKeys.map((key) => (
          <SymptomRater
            key={key}
            label={t(`onboarding:symptoms.${key}`)}
            value={symptoms[key]}
            onChange={(value) => setSymptom(key, value)}
          />
        ))}
      </div>
    </OnboardingScaffold>
  );
}

