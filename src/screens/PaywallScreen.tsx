import { useTranslation } from "react-i18next";
import { Navigate, useNavigate } from "react-router-dom";
import { PaywallPlanCard } from "../components/domain/PaywallPlanCard";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { useAppStore } from "../stores/appStore";
import { useOnboardingStore } from "../stores/onboardingStore";
import { getScoreTone } from "../utils/scoreCalc";

const planPrices = {
  weekly: "€9",
  monthly: "€19",
  annual: "€79"
} as const;

export function PaywallScreen() {
  const { t } = useTranslation(["common", "paywall"]);
  const navigate = useNavigate();
  const profile = useOnboardingStore((state) => state.profile);
  const selectedPlan = useAppStore((state) => state.selectedPlan);
  const setSelectedPlan = useAppStore((state) => state.setSelectedPlan);
  const completeOnboarding = useAppStore((state) => state.completeOnboarding);

  if (!profile) {
    return <Navigate to="/onboarding/reveal" replace />;
  }

  const scoreTone = getScoreTone(profile.score);
  const toneColor = scoreTone === "blue" ? "text-nr-blue" : scoreTone === "gold" ? "text-nr-gold" : "text-nr-red";
  const circleBorder =
    scoreTone === "blue"
      ? "border-nr-blue"
      : scoreTone === "gold"
        ? "border-nr-gold"
        : "border-nr-red";

  return (
    <div className="nr-scroll flex min-h-full flex-1 flex-col overflow-y-auto px-5 pb-10 pt-[52px]">
      <Card className="mb-6 flex items-center gap-4 rounded-[16px] p-[18px]">
        <div
          className={`flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 bg-[rgba(79,142,247,.09)] ${circleBorder}`}
        >
          <span className={`font-mono text-[20px] font-bold ${toneColor}`}>{profile.score}</span>
        </div>
        <div>
          <div className="font-display text-[18px] font-extrabold tracking-[0.02em] text-nr-text">
            {t("paywall:title")}
          </div>
          <div className="mt-1 text-[13px] text-nr-dim">{t("paywall:subtitle")}</div>
        </div>
      </Card>

      <div className="space-y-3">
        {(["weekly", "monthly", "annual"] as const).map((plan) => (
          <PaywallPlanCard
            key={plan}
            plan={plan}
            label={t(`paywall:plans.${plan}.label`)}
            period={t(`paywall:plans.${plan}.period`)}
            price={planPrices[plan]}
            selected={selectedPlan === plan}
            recommended={plan === "annual" ? t("paywall:recommended") : undefined}
            onSelect={() => setSelectedPlan(plan)}
          />
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <Button
          onClick={() => {
            completeOnboarding(true);
            navigate("/app/today");
          }}
        >
          {t("common:activateProtocol")}
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            completeOnboarding(true);
            navigate("/app/today");
          }}
        >
          {t("common:limitedAccess")}
        </Button>
      </div>
    </div>
  );
}

