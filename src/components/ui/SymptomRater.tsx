import { useTranslation } from "react-i18next";
import type { Severity } from "../../types";
import { cn } from "../../utils/cn";

interface SymptomRaterProps {
  label: string;
  value: Severity;
  onChange: (value: Severity) => void;
}

const options: Severity[] = [0, 1, 2, 3];

export function SymptomRater({ label, value, onChange }: SymptomRaterProps) {
  const { t } = useTranslation("common");
  const labels = [t("none"), t("mild"), t("moderate"), t("severe")];

  return (
    <div className="nr-card-soft px-4 py-4">
      <div className="mb-3 font-display text-[12px] font-bold tracking-[0.03em] text-nr-text">{label}</div>
      <div className="flex gap-2">
        {options.map((option, index) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "flex-1 rounded-[7px] border border-nr-border bg-nr-surface-2 px-1 py-[7px] text-center font-display text-[10px] font-bold uppercase tracking-[0.04em] text-nr-dim transition",
              value === option && "border-nr-blue bg-[rgba(79,142,247,.09)] text-nr-blue"
            )}
          >
            {labels[index]}
          </button>
        ))}
      </div>
    </div>
  );
}

