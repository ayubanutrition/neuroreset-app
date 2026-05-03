import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  Duration,
  Frequency,
  Goal,
  Method,
  ScoreProfile,
  Severity,
  SymptomKey,
  SymptomRatings,
  TimingPattern
} from "../types";
import { defaultSymptoms } from "../types";
import {
  calculateNeuroresetScore,
  calculateSubscores,
  getDurationPenalty,
  getFrequencyPenalty,
  getSymptomLoad,
  getTimingPenalty
} from "../utils/scoreCalc";
import { classifyUserType } from "../utils/userTypeCalc";

interface OnboardingState {
  disclaimerAccepted: boolean;
  goal: Goal | null;
  frequency: Frequency | null;
  duration: Duration | null;
  method: Method | null;
  timingPatterns: TimingPattern[];
  symptoms: SymptomRatings;
  profile: ScoreProfile | null;
  setGoal: (goal: Goal) => void;
  setFrequency: (frequency: Frequency) => void;
  setDuration: (duration: Duration) => void;
  setMethod: (method: Method) => void;
  toggleTimingPattern: (pattern: TimingPattern) => void;
  setSymptom: (key: SymptomKey, value: Severity) => void;
  acceptDisclaimer: () => void;
  calculateProfile: () => ScoreProfile | null;
  resetOnboarding: () => void;
}

const resettableState = {
  disclaimerAccepted: false,
  goal: null,
  frequency: null,
  duration: null,
  method: null,
  timingPatterns: [] as TimingPattern[],
  symptoms: defaultSymptoms,
  profile: null
};

function clearComputed<T>(partial: T): T & { profile: null } {
  return {
    ...partial,
    profile: null
  };
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      ...resettableState,
      setGoal: (goal) => set(() => clearComputed({ goal })),
      setFrequency: (frequency) => set(() => clearComputed({ frequency })),
      setDuration: (duration) => set(() => clearComputed({ duration })),
      setMethod: (method) => set(() => clearComputed({ method })),
      toggleTimingPattern: (pattern) =>
        set((state) => {
          const timingPatterns = state.timingPatterns.includes(pattern)
            ? state.timingPatterns.filter((item) => item !== pattern)
            : [...state.timingPatterns, pattern];

          return clearComputed({ timingPatterns });
        }),
      setSymptom: (key, value) =>
        set((state) =>
          clearComputed({
            symptoms: {
              ...state.symptoms,
              [key]: value
            }
          })
        ),
      acceptDisclaimer: () => set(() => ({ disclaimerAccepted: true })),
      calculateProfile: () => {
        const { frequency, duration, timingPatterns, symptoms } = get();

        if (!frequency || !duration || timingPatterns.length === 0) {
          return null;
        }

        const input = {
          frequency,
          duration,
          timingPatterns,
          symptoms
        };

        const profile: ScoreProfile = {
          score: calculateNeuroresetScore(input),
          subscores: calculateSubscores(input),
          userType: classifyUserType(input),
          frequencyPenalty: getFrequencyPenalty(frequency),
          durationPenalty: getDurationPenalty(duration),
          timingPenalty: getTimingPenalty(timingPatterns),
          symptomLoad: getSymptomLoad(symptoms)
        };

        set(() => ({ profile }));
        return profile;
      },
      resetOnboarding: () => set(() => ({ ...resettableState }))
    }),
    {
      name: "nr_onboarding",
      storage: createJSONStorage(() => localStorage)
    }
  )
);

