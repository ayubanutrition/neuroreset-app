import { cn } from "../../utils/cn";

interface ProgressBarProps {
  label: string;
  value: number;
  tone?: "blue" | "gold" | "green" | "red";
}

const toneClasses = {
  blue: "bg-nr-blue text-nr-blue",
  gold: "bg-nr-gold text-nr-gold",
  green: "bg-nr-green text-nr-green",
  red: "bg-nr-red text-nr-red"
} as const;

export function ProgressBar({ label, value, tone = "blue" }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="rounded-chip border border-nr-border bg-nr-surface-2 px-[14px] py-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="nr-label">{label}</span>
        <span className={cn("font-mono text-[11px] font-bold", toneClasses[tone].split(" ")[1])}>
          {clamped}
        </span>
      </div>
      <div className="h-[2px] overflow-hidden rounded-full bg-nr-border-2">
        <div
          className={cn("h-full rounded-full transition-[width] duration-700", toneClasses[tone].split(" ")[0])}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

