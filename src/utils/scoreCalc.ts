import type {
  CravingEntry,
  DailyCheckIn,
  Frequency,
  ScoreInput,
  ScoreSubscores
} from "../types";

export const frequencyPenaltyMap: Record<Frequency, number> = {
  multiple_daily: 18,
  once_daily: 13,
  most_days: 9,
  few_weekly: 5,
  already_stopped: 0
};

export const durationPenaltyMap = {
  under_1yr: 3,
  "1_3yr": 7,
  "3_5yr": 11,
  "5plus_yr": 15
} as const;

export function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function getFrequencyPenalty(frequency: Frequency): number {
  return frequencyPenaltyMap[frequency] ?? 0;
}

export function getDurationPenalty(duration: ScoreInput["duration"]): number {
  return durationPenaltyMap[duration] ?? 0;
}

export function getTimingPenalty(timingPatterns: ScoreInput["timingPatterns"]): number {
  let penalty = 0;

  if (timingPatterns.includes("morning")) {
    penalty += 6;
  }

  if (timingPatterns.includes("night")) {
    penalty += 4;
  }

  return penalty;
}

export function getSymptomLoad(symptoms: ScoreInput["symptoms"]): number {
  return Object.values(symptoms).reduce((sum, rating) => sum + rating, 0);
}

export function calculateNeuroresetScore(input: ScoreInput): number {
  const frequencyPenalty = getFrequencyPenalty(input.frequency);
  const durationPenalty = getDurationPenalty(input.duration);
  const timingPenalty = getTimingPenalty(input.timingPatterns);
  const symptomLoad = getSymptomLoad(input.symptoms);

  return clampScore(100 - frequencyPenalty - durationPenalty - timingPenalty - symptomLoad);
}

export function calculateSubscores(input: ScoreInput): ScoreSubscores {
  const { symptoms, timingPatterns } = input;
  const frequencyPenalty = getFrequencyPenalty(input.frequency);
  const nightUsePenalty = timingPatterns.includes("night") ? 20 : 0;
  const morningUsePenalty = timingPatterns.includes("morning") ? 15 : 0;

  return {
    drive: clampScore(
      100 - symptoms.motivation * 10 - symptoms.mood * 8 - frequencyPenalty * 0.8
    ),
    sleep: clampScore(100 - symptoms.sleep * 12 - nightUsePenalty),
    focus: clampScore(100 - symptoms.brainFog * 12 - morningUsePenalty),
    cravingControl: clampScore(100 - symptoms.cravings * 12 - frequencyPenalty * 0.6)
  };
}

export function getResetPhaseKey(score: number): "hi" | "mid" | "lo" {
  if (score >= 70) {
    return "hi";
  }

  if (score >= 50) {
    return "mid";
  }

  return "lo";
}

export function getScoreTone(score: number): "blue" | "gold" | "red" {
  if (score >= 70) {
    return "blue";
  }

  if (score >= 50) {
    return "gold";
  }

  return "red";
}

export function getCravingRiskKey(value: number): "low" | "moderate" | "high" {
  if (value >= 70) {
    return "low";
  }

  if (value >= 40) {
    return "moderate";
  }

  return "high";
}

export function getSleepSignalKey(value: number): "stable" | "recovering" | "disrupted" {
  if (value >= 70) {
    return "stable";
  }

  if (value >= 45) {
    return "recovering";
  }

  return "disrupted";
}

export function getInterpretationKey(score: number): "steady" | "stabilize" | "rebuild" {
  if (score >= 70) {
    return "steady";
  }

  if (score >= 50) {
    return "stabilize";
  }

  return "rebuild";
}

export function calculateLiveScore(args: {
  baselineScore: number;
  completedPillars: number;
  latestCheckIn?: DailyCheckIn;
  todaysCravings?: CravingEntry[];
}): number {
  const { baselineScore, completedPillars, latestCheckIn, todaysCravings = [] } = args;
  let score = baselineScore + completedPillars * 1.8;

  if (latestCheckIn) {
    score += (latestCheckIn.mood - 5) * 0.8;
    score += (latestCheckIn.energy - 5) * 0.5;
    score += (latestCheckIn.focus - 5) * 0.7;
    score -= latestCheckIn.anxiety * 2.2;
  }

  score -= todaysCravings.reduce((sum, craving) => {
    const excessIntensity = Math.max(0, craving.intensity - 5);
    return sum + excessIntensity * 0.7;
  }, 0);

  return clampScore(score);
}

