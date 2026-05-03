import type { ScoreInput, UserType } from "../types";

const highFrequencySet = new Set(["multiple_daily", "once_daily"]);
const longDurationSet = new Set(["3_5yr", "5plus_yr"]);

export function classifyUserType(input: ScoreInput): UserType {
  const { frequency, duration, timingPatterns, symptoms } = input;
  const hasMorningUse = timingPatterns.includes("morning");
  const hasNightUse = timingPatterns.includes("night");

  if (hasMorningUse && highFrequencySet.has(frequency)) {
    return "wake_and_bake";
  }

  if (hasNightUse && symptoms.sleep >= 2) {
    return "night_smoker";
  }

  if (symptoms.motivation >= 2 && longDurationSet.has(duration)) {
    return "dopamine_drainer";
  }

  return "high_functioning";
}

