import { useState } from "react";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { UserTypeCard } from "../../components/domain/UserTypeCard";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { changeAppLanguage } from "../../i18n";
import { useAppStore } from "../../stores/appStore";
import { useOnboardingStore } from "../../stores/onboardingStore";
import { cn } from "../../utils/cn";

export function ProfileScreen() {
  const { t, i18n } = useTranslation(["common", "profile", "onboarding", "paywall"]);
  const navigate = useNavigate();
  const goal = useOnboardingStore((state) => state.goal);
  const profile = useOnboardingStore((state) => state.profile);
  const selectedPlan = useAppStore((state) => state.selectedPlan);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const currentLanguage = i18n.resolvedLanguage === "de" ? "de" : "en";

  if (!profile || !goal) {
    return null;
  }

  return (
    <div className="px-5 pb-6 pt-[52px]">
      <h1 className="mb-6 font-display text-[22px] font-extrabold tracking-[0.04em] text-nr-text">
        {t("profile:title")}
      </h1>

      <Card className="p-4">
        <div className="mb-3 nr-label">{t("common:language")}</div>
        <div className="flex gap-3">
          {(["en", "de"] as const).map((language) => (
            <button
              key={language}
              type="button"
              onClick={() => changeAppLanguage(language)}
              className={cn(
                "flex-1 rounded-chip border-[1.5px] px-4 py-3 font-display text-[13px] font-extrabold tracking-[0.08em] transition",
                currentLanguage === language
                  ? "border-nr-blue bg-[rgba(79,142,247,.09)] text-nr-blue"
                  : "border-nr-border-2 bg-nr-surface-2 text-nr-dim"
              )}
            >
              {language === "en" ? t("common:enShort") : t("common:deShort")}
            </button>
          ))}
        </div>
      </Card>

      <Card className="mt-4 p-4">
        <div className="nr-label mb-2">{t("profile:primaryGoal")}</div>
        <div className="font-display text-[14px] font-bold tracking-[0.02em] text-nr-text">
          {t(`onboarding:goals.${goal}`)}
        </div>
      </Card>

      <div className="mt-4">
        <UserTypeCard userType={profile.userType} />
      </div>

      <Card className="mt-4 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <div className="nr-label mb-1">{t("profile:subscription")}</div>
            <div className="font-display text-[14px] font-bold tracking-[0.02em] text-nr-text">
              {t("profile:freePlan")}
            </div>
          </div>
          <div className="rounded-full border border-[rgba(79,142,247,.22)] bg-[rgba(79,142,247,.09)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-nr-blue">
            {t(`paywall:plans.${selectedPlan}.label`)}
          </div>
        </div>
        <Button onClick={() => navigate("/paywall")}>{t("profile:upgrade")}</Button>
      </Card>

      <Card className="mt-4 p-4">
        <button
          type="button"
          onClick={() => setDisclaimerOpen((current) => !current)}
          className="flex w-full items-center justify-between"
        >
          <span className="nr-label">{t("profile:disclaimer")}</span>
          {disclaimerOpen ? <ChevronUp size={14} className="text-nr-dim" /> : <ChevronDown size={14} className="text-nr-dim" />}
        </button>
        <p className="mt-3 text-[12px] leading-5 text-nr-muted">{t("profile:nonMedicalNote")}</p>
        {disclaimerOpen ? (
          <div className="mt-4 rounded-module border border-nr-border bg-nr-surface-2 px-4 py-4 text-[12px] leading-6 text-nr-muted">
            {t("onboarding:disclaimerBody")}
          </div>
        ) : null}
      </Card>

      <Card className="mt-4 p-4">
        <div className="nr-label mb-2">{t("profile:crisisSupport")}</div>
        <a
          className="inline-flex items-center gap-2 text-[13px] font-medium text-nr-blue underline underline-offset-4"
          href="https://findahelpline.com"
          target="_blank"
          rel="noreferrer"
        >
          <span>{t("profile:crisisLink")}</span>
          <ExternalLink size={14} />
        </a>
      </Card>
    </div>
  );
}
