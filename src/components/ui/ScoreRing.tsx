import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { cn } from "../../utils/cn";

interface ScoreRingProps {
  value: number;
  size?: number;
  tone?: "blue" | "gold" | "red";
  compact?: boolean;
}

const toneMap = {
  blue: {
    color: "#4F8EF7",
    glow: "rgba(79,142,247,.10)"
  },
  gold: {
    color: "#C9A452",
    glow: "rgba(201,164,82,.08)"
  },
  red: {
    color: "#F07070",
    glow: "rgba(240,112,112,.08)"
  }
} as const;

export function ScoreRing({ value, size = 176, tone = "blue", compact = false }: ScoreRingProps) {
  const { t } = useTranslation("common");
  const radius = compact ? 48 : 76;
  const strokeWidth = compact ? 8 : 10;
  const normalizedSize = compact ? 120 : size;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, value)) / 100) * circumference;
  const palette = toneMap[tone];

  return (
    <div
      className={cn(
        "relative flex items-center justify-center rounded-full border border-white/[0.03]",
        compact ? "h-[120px] w-[120px]" : "h-[196px] w-[196px]"
      )}
      style={{
        background: `radial-gradient(circle, ${palette.glow} 0%, transparent 62%)`
      }}
    >
      <svg width={normalizedSize} height={normalizedSize} viewBox={`0 0 ${normalizedSize} ${normalizedSize}`}>
        <circle
          cx={normalizedSize / 2}
          cy={normalizedSize / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,.06)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={normalizedSize / 2}
          cy={normalizedSize / 2}
          r={radius}
          fill="none"
          stroke={palette.color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          transform={`rotate(-90 ${normalizedSize / 2} ${normalizedSize / 2})`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={cn(
            "font-mono font-bold leading-none tracking-[-0.04em]",
            compact ? "text-[30px]" : "text-[50px]"
          )}
          style={{ color: palette.color }}
        >
          {value}
        </motion.span>
        <span className="nr-label mt-1">{t("score")}</span>
      </div>
    </div>
  );
}

