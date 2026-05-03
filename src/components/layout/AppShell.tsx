import { Navigate, Outlet } from "react-router-dom";
import { useAppStore } from "../../stores/appStore";
import { useOnboardingStore } from "../../stores/onboardingStore";
import { BottomNav } from "./BottomNav";

export function AppShell() {
  const profile = useOnboardingStore((state) => state.profile);
  const hasEnteredApp = useAppStore((state) => state.hasEnteredApp);

  if (!profile) {
    return <Navigate to="/" replace />;
  }

  if (!hasEnteredApp) {
    return <Navigate to="/paywall" replace />;
  }

  return (
    <div className="relative flex min-h-full flex-1 flex-col">
      <div className="nr-scroll flex-1 overflow-y-auto pb-28">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}
