import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { MobileFrame } from "../components/layout/MobileFrame";
import { PaywallScreen } from "../screens/PaywallScreen";
import { ProgressScreen } from "../screens/app/ProgressScreen";
import { ProfileScreen } from "../screens/app/ProfileScreen";
import { TodayDashboard } from "../screens/app/TodayDashboard";
import { TrackScreen } from "../screens/app/TrackScreen";
import { CalculatingScreen } from "../screens/onboarding/CalculatingScreen";
import { DisclaimerScreen } from "../screens/onboarding/DisclaimerScreen";
import { GoalSelection } from "../screens/onboarding/GoalSelection";
import { LanguageSelection } from "../screens/onboarding/LanguageSelection";
import { ScoreReveal } from "../screens/onboarding/ScoreReveal";
import { SymptomIntake } from "../screens/onboarding/SymptomIntake";
import { TimingPattern } from "../screens/onboarding/TimingPattern";
import { UsageFrequency } from "../screens/onboarding/UsageFrequency";
import { UsageHistory } from "../screens/onboarding/UsageHistory";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MobileFrame />,
    children: [
      {
        index: true,
        element: <LanguageSelection />
      },
      {
        path: "onboarding/disclaimer",
        element: <DisclaimerScreen />
      },
      {
        path: "onboarding/goal",
        element: <GoalSelection />
      },
      {
        path: "onboarding/frequency",
        element: <UsageFrequency />
      },
      {
        path: "onboarding/history",
        element: <UsageHistory />
      },
      {
        path: "onboarding/timing",
        element: <TimingPattern />
      },
      {
        path: "onboarding/symptoms",
        element: <SymptomIntake />
      },
      {
        path: "onboarding/calculating",
        element: <CalculatingScreen />
      },
      {
        path: "onboarding/reveal",
        element: <ScoreReveal />
      },
      {
        path: "paywall",
        element: <PaywallScreen />
      },
      {
        path: "app",
        element: <AppShell />,
        children: [
          {
            path: "today",
            element: <TodayDashboard />
          },
          {
            path: "track",
            element: <TrackScreen />
          },
          {
            path: "progress",
            element: <ProgressScreen />
          },
          {
            path: "profile",
            element: <ProfileScreen />
          }
        ]
      },
      {
        path: "*",
        element: <Navigate to="/" replace />
      }
    ]
  }
]);
