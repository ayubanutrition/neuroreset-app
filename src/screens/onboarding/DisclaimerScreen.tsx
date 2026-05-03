import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { OnboardingScaffold } from "../../components/layout/OnboardingScaffold";
import { Button } from "../../components/ui/Button";
import { useOnboardingStore } from "../../stores/onboardingStore";

export function DisclaimerScreen() {
  const { t } = useTranslation(["common", "onboarding"]);
  const navigate = useNavigate();
  const acceptDisclaimer = useOnboardingStore((state) => state.acceptDisclaimer);

  return (
    <OnboardingScaffold
      title={t("onboarding:disclaimerTitle")}
      backTo="/"
      backLabel={t("common:back")}
      footer={
        <Button
          onClick={() => {
            acceptDisclaimer();
            navigate("/onboarding/goal");
          }}
        >
          {t("onboarding:agree")}
        </Button>
      }
    >
      <div className="nr-label mb-3 text-nr-blue">⚠ {t("onboarding:notice")}</div>
      <div className="rounded-[12px] border border-nr-border border-l-[2px] border-l-nr-blue bg-nr-surface-1 px-5 py-5">
        <p className="text-[13px] leading-[1.72] text-nr-dim">{t("onboarding:disclaimerBody")}</p>
      </div>
    </OnboardingScaffold>
  );
}

