import type { Severity } from "../../types";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { SymptomRater } from "../ui/SymptomRater";

interface SignalCheckProps {
  mood: number;
  energy: number;
  focus: number;
  anxiety: Severity;
  onMoodChange: (value: number) => void;
  onEnergyChange: (value: number) => void;
  onFocusChange: (value: number) => void;
  onAnxietyChange: (value: Severity) => void;
  moodLabel: string;
  energyLabel: string;
  focusLabel: string;
  anxietyLabel: string;
  savedCopy: string;
  submitCopy: string;
  hasSubmittedToday: boolean;
  onSubmit: () => void;
  crisisTitle?: string;
  crisisBody?: string;
  crisisLinkLabel?: string;
}

function SliderRow({
  label,
  value,
  onChange
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="rounded-module border border-nr-border bg-nr-surface-2 px-4 py-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-display text-[12px] font-bold tracking-[0.03em] text-nr-text">{label}</span>
        <span className="font-mono text-[12px] font-bold text-nr-blue">{value}</span>
      </div>
      <input
        className="nr-range"
        type="range"
        min={0}
        max={10}
        step={1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export function SignalCheck({
  mood,
  energy,
  focus,
  anxiety,
  onMoodChange,
  onEnergyChange,
  onFocusChange,
  onAnxietyChange,
  moodLabel,
  energyLabel,
  focusLabel,
  anxietyLabel,
  savedCopy,
  submitCopy,
  hasSubmittedToday,
  onSubmit,
  crisisTitle,
  crisisBody,
  crisisLinkLabel
}: SignalCheckProps) {
  const showCrisis = mood === 3 && anxiety === 3;

  return (
    <Card variant="default" className="p-4">
      {hasSubmittedToday ? (
        <div className="mb-5 rounded-module border border-[rgba(45,216,163,.28)] bg-nr-surface-2 px-4 py-4 text-[13px] text-nr-green">
          {savedCopy}
        </div>
      ) : null}

      <div className="space-y-3">
        <SliderRow label={moodLabel} value={mood} onChange={onMoodChange} />
        <SliderRow label={energyLabel} value={energy} onChange={onEnergyChange} />
        <SliderRow label={focusLabel} value={focus} onChange={onFocusChange} />
        <SymptomRater label={anxietyLabel} value={anxiety} onChange={onAnxietyChange} />
      </div>

      {showCrisis && crisisTitle && crisisBody && crisisLinkLabel ? (
        <div className="mt-4 rounded-module border border-[rgba(240,112,112,.24)] bg-[rgba(240,112,112,.06)] px-4 py-4">
          <div className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-nr-red">{crisisTitle}</div>
          <p className="mt-2 text-[12px] leading-5 text-nr-muted">{crisisBody}</p>
          <a
            className="mt-3 inline-flex text-[12px] font-medium text-nr-blue underline underline-offset-4"
            href="https://findahelpline.com"
            target="_blank"
            rel="noreferrer"
          >
            {crisisLinkLabel}
          </a>
        </div>
      ) : null}

      <Button className="mt-5" onClick={onSubmit}>
        {submitCopy}
      </Button>
    </Card>
  );
}

