import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Navigate, useNavigate } from "react-router-dom";
import { useOnboardingStore } from "../../stores/onboardingStore";

const stepKeys = ["usage", "symptoms", "type", "protocol"] as const;

export function CalculatingScreen() {
  const { t } = useTranslation("onboarding");
  const navigate = useNavigate();
  const goal = useOnboardingStore((state) => state.goal);
  const frequency = useOnboardingStore((state) => state.frequency);
  const duration = useOnboardingStore((state) => state.duration);
  const timingPatterns = useOnboardingStore((state) => state.timingPatterns);
  const calculateProfile = useOnboardingStore((state) => state.calculateProfile);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    calculateProfile();

    const timeouts = stepKeys.map((_, index) =>
      window.setTimeout(() => {
        setActiveStep(index + 1);
      }, index * 850)
    );

    const revealTimeout = window.setTimeout(() => {
      navigate("/onboarding/reveal", { replace: true });
    }, 3_800);

    return () => {
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
      window.clearTimeout(revealTimeout);
    };
  }, [calculateProfile, navigate]);

  if (!goal || !frequency || !duration || timingPatterns.length === 0) {
    return <Navigate to="/onboarding/goal" replace />;
  }

  return (
    <div className="relative flex min-h-full flex-1 items-center justify-center overflow-hidden px-7 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(79,142,247,.055)_0%,transparent_62%)]" />
      <div className="relative w-full max-w-[320px]">
        <div className="mb-8 flex justify-center">
          <LoaderCircle size={42} className="animate-spin text-nr-blue" />
        </div>
        <div className="mb-8 text-center font-display text-[16px] font-bold tracking-[0.05em] text-nr-text">
          {t("calculatingTitle")}
        </div>
        <div className="space-y-3">
          {stepKeys.map((stepKey, index) => {
            const active = activeStep > index;
            return (
              <motion.div
                key={stepKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: active ? 1 : 0.38, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-3 rounded-module border border-nr-border bg-nr-surface-1 px-4 py-4"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[rgba(79,142,247,.3)] bg-[rgba(79,142,247,.09)]">
                  <span className="font-mono text-[9px] font-bold text-nr-blue">{index + 1}</span>
                </div>
                <span className="text-[13px] text-nr-dim">{t(`calculatingSteps.${stepKey}`)}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

