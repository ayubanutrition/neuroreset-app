import { Outlet } from "react-router-dom";

export function MobileFrame() {
  return (
    <div className="min-h-screen bg-transparent px-0 md:px-4">
      <div className="nr-phone-shell">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-nr-hero opacity-80" />
        <Outlet />
      </div>
    </div>
  );
}

