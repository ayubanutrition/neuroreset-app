import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  CravingEntry,
  CravingTrigger,
  DailyCheckIn,
  PlanChoice,
  Severity
} from "../types";
import { getDateKeyOffset, getLocalDateKey } from "../utils/date";

interface AppState {
  selectedPlan: PlanChoice;
  limitedAccess: boolean;
  hasEnteredApp: boolean;
  resetStartedAt: string | null;
  protocolPillarsByDate: Record<string, boolean[]>;
  checkIns: DailyCheckIn[];
  cravings: CravingEntry[];
  setSelectedPlan: (plan: PlanChoice) => void;
  completeOnboarding: (limitedAccess: boolean) => void;
  toggleProtocolPillar: (dateKey: string, index: number) => void;
  submitCheckIn: (payload: {
    mood: number;
    energy: number;
    focus: number;
    anxiety: Severity;
  }) => void;
  addCraving: (payload: { intensity: number; trigger: CravingTrigger }) => void;
}

function makeId(): string {
  return Math.random().toString(36).slice(2, 10);
}

function seedCheckIns(): DailyCheckIn[] {
  const twoDaysAgo = getDateKeyOffset(-2);
  const yesterday = getDateKeyOffset(-1);

  return [
    {
      id: makeId(),
      dateKey: twoDaysAgo,
      createdAt: new Date(`${twoDaysAgo}T09:10:00`).toISOString(),
      mood: 5,
      energy: 6,
      focus: 5,
      anxiety: 2
    },
    {
      id: makeId(),
      dateKey: yesterday,
      createdAt: new Date(`${yesterday}T08:40:00`).toISOString(),
      mood: 6,
      energy: 7,
      focus: 6,
      anxiety: 1
    }
  ];
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      selectedPlan: "annual",
      limitedAccess: true,
      hasEnteredApp: false,
      resetStartedAt: null,
      protocolPillarsByDate: {},
      checkIns: [],
      cravings: [],
      setSelectedPlan: (plan) => set(() => ({ selectedPlan: plan })),
      completeOnboarding: (limitedAccess) =>
        set((state) => ({
          limitedAccess,
          hasEnteredApp: true,
          resetStartedAt: state.resetStartedAt ?? new Date().toISOString(),
          checkIns: state.checkIns.length > 0 ? state.checkIns : seedCheckIns()
        })),
      toggleProtocolPillar: (dateKey, index) =>
        set((state) => {
          const current = state.protocolPillarsByDate[dateKey] ?? [
            false,
            false,
            false,
            false,
            false
          ];
          const next = [...current];
          next[index] = !next[index];

          return {
            protocolPillarsByDate: {
              ...state.protocolPillarsByDate,
              [dateKey]: next
            }
          };
        }),
      submitCheckIn: (payload) =>
        set((state) => {
          const dateKey = getLocalDateKey();
          const existing = state.checkIns.find((entry) => entry.dateKey === dateKey);
          const nextEntry: DailyCheckIn = existing
            ? {
                ...existing,
                ...payload,
                createdAt: new Date().toISOString()
              }
            : {
                id: makeId(),
                dateKey,
                createdAt: new Date().toISOString(),
                ...payload
              };

          const checkIns = existing
            ? state.checkIns.map((entry) => (entry.dateKey === dateKey ? nextEntry : entry))
            : [...state.checkIns, nextEntry];

          return { checkIns };
        }),
      addCraving: (payload) =>
        set((state) => {
          const dateKey = getLocalDateKey();
          return {
            cravings: [
              ...state.cravings,
              {
                id: makeId(),
                dateKey,
                createdAt: new Date().toISOString(),
                ...payload
              }
            ]
          };
        })
    }),
    {
      name: "nr_app",
      storage: createJSONStorage(() => localStorage)
    }
  )
);

