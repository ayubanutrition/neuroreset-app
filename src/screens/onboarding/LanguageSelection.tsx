import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import i18n, { changeAppLanguage } from "../../i18n";
import { Button } from "../../components/ui/Button";
import { cn } from "../../utils/cn";

export function LanguageSelection() {
  const { t } = useTranslation("common");
  const navigate = useNavigate();
  const currentLanguage = i18n.resolvedLanguage === "de" ? "de" : "en";

  return (
    <div className="nr-scroll relative flex min-h-full flex-1 flex-col items-center justify-center overflow-y-auto px-7 py-10 text-center">
      <div className="pointer-events-none absolute left-1/2 top-[-60px] h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,142,247,.08)_0%,transparent_68%)]" />
      <div className="relative z-10">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-[16px] border border-[rgba(79,142,247,.22)] bg-[rgba(79,142,247,.09)]">
          <Sparkles size={22} className="text-nr-blue" />
        </div>
        <div className="font-display text-[30px] font-extrabold tracking-[0.15em] text-nr-text">
          {t("appName")}
        </div>
        <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-nr-dim">
          {t("tagline")}
        </div>

        <div className="mt-14">
          <div className="nr-label mb-3">{t("languageSelection")}</div>
          <div className="mb-8 flex gap-3">
            {(["en", "de"] as const).map((language) => (
              <button
                key={language}
                type="button"
                onClick={() => changeAppLanguage(language)}
                className={cn(
                  "flex-1 rounded-chip border-[1.5px] px-4 py-3 font-display text-[13px] font-extrabold tracking-[0.08em] transition",
                  currentLanguage === language
                    ? "border-nr-blue bg-[rgba(79,142,247,.09)] text-nr-blue"
                    : "border-nr-border-2 bg-nr-surface-1 text-nr-dim"
                )}
              >
                {language === "en" ? t("enShort") : t("deShort")}
              </button>
            ))}
          </div>
          <Button className="mx-auto max-w-[240px]" onClick={() => navigate("/onboarding/disclaimer")}>
            {t("continue")}
          </Button>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.07em] text-nr-dim">
            {t("scienceInformed")} · {t("notMedicalAdviceShort")}
          </p>
        </div>
      </div>
    </div>
  );
}

