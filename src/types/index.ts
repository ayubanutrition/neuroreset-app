export type Locale = "en" | "de";

export type Goal =
  | "quit_cannabis"
  | "reduce_cannabis"
  | "dopamine_reset"
  | "quit_nicotine"
  | "reduce_alcohol";

export type Frequency =
  | "multiple_daily"
  | "once_daily"
  | "most_days"
  | "few_weekly"
  | "already_stopped";

export type Duration = "under_1yr" | "1_3yr" | "3_5yr" | "5plus_yr";

export type Method = "flower" | "vape" | "concentrate" | "edibles";

export type TimingPattern =
  | "morning"
  | "afternoon_evening"
  | "night"
  | "stress"
  | "boredom";

export type SymptomKey =
  | "sleep"
  | "anxiety"
  | "brainFog"
  | "motivation"
  | "cravings"
  | "mood";

export type UserType =
  | "wake_and_bake"
  | "night_smoker"
  | "dopamine_drainer"
  | "high_functioning";

export type PlanChoice = "weekly" | "monthly" | "annual";

export type CravingTrigger = "stress" | "boredom" | "social" | "habit" | "other";

export type Severity = 0 | 1 | 2 | 3;

export interface SymptomRatings {
  sleep: Severity;
  anxiety: Severity;
  brainFog: Severity;
  motivation: Severity;
  cravings: Severity;
  mood: Severity;
}

export interface ScoreSubscores {
  drive: number;
  sleep: number;
  focus: number;
  cravingControl: number;
}

export interface ScoreProfile {
  score: number;
  subscores: ScoreSubscores;
  userType: UserType;
  frequencyPenalty: number;
  durationPenalty: number;
  timingPenalty: number;
  symptomLoad: number;
}

export interface ScoreInput {
  frequency: Frequency;
  duration: Duration;
  timingPatterns: TimingPattern[];
  symptoms: SymptomRatings;
}

export interface DailyCheckIn {
  id: string;
  dateKey: string;
  createdAt: string;
  mood: number;
  energy: number;
  focus: number;
  anxiety: Severity;
}

export interface CravingEntry {
  id: string;
  dateKey: string;
  createdAt: string;
  intensity: number;
  trigger: CravingTrigger;
}

export const enabledGoals: Goal[] = [
  "quit_cannabis",
  "reduce_cannabis",
  "dopamine_reset"
];

export const futureGoals: Goal[] = ["quit_nicotine", "reduce_alcohol"];

export const frequencyOptions: Frequency[] = [
  "multiple_daily",
  "once_daily",
  "most_days",
  "few_weekly",
  "already_stopped"
];

export const durationOptions: Duration[] = [
  "under_1yr",
  "1_3yr",
  "3_5yr",
  "5plus_yr"
];

export const methodOptions: Method[] = [
  "flower",
  "vape",
  "concentrate",
  "edibles"
];

export const timingOptions: TimingPattern[] = [
  "morning",
  "afternoon_evening",
  "night",
  "stress",
  "boredom"
];

export const symptomKeys: SymptomKey[] = [
  "sleep",
  "anxiety",
  "brainFog",
  "motivation",
  "cravings",
  "mood"
];

export const severityOptions: Severity[] = [0, 1, 2, 3];

export const protocolPillarKeys = [
  "morningAnchor",
  "focusBlock",
  "move",
  "eveningReset",
  "sleepDiscipline"
] as const;

export const cravingTriggerOptions: CravingTrigger[] = [
  "stress",
  "boredom",
  "social",
  "habit",
  "other"
];

export const defaultSymptoms: SymptomRatings = {
  sleep: 0,
  anxiety: 0,
  brainFog: 0,
  motivation: 0,
  cravings: 0,
  mood: 0
};

