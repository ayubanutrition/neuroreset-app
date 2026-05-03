import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface OnboardingScaffoldProps {
  title: string;
  subtitle?: string;
  step?: number;
  backTo?: string;
  backLabel: string;
  children: ReactNode;
  footer?: ReactNode;
  centered?: boolean;
}

export function OnboardingScaffold({
  title,
  subtitle,
  step,
  backTo,
  backLabel,
  children,
  footer,
  centered
}: OnboardingScaffoldProps) {
  const navigate = useNavigate();

  return (
    <div
      className={
        centered
          ? "nr-scroll flex min-h-full flex-1 flex-col justify-center overflow-y-auto px-7 py-10"
          : "nr-scroll flex min-h-full flex-1 flex-col overflow-y-auto px-5 pb-24 pt-[52px]"
      }
    >
      {backTo ? (
        <button
          type="button"
          onClick={() => navigate(backTo)}
          className="mb-5 inline-flex items-center gap-1.5 self-start bg-transparent px-0 font-body text-[13px] text-nr-dim transition hover:text-nr-muted"
        >
          <ChevronLeft size={15} />
          <span>{backLabel}</span>
        </button>
      ) : null}
      {typeof step === "number" ? (
        <>
          <div className="mb-2 flex gap-[5px]">
            {Array.from({ length: 5 }, (_, index) => (
              <span
                key={index}
                className={`h-[5px] w-[5px] rounded-full ${index < step ? "bg-nr-blue" : "bg-nr-border-2"}`}
              />
            ))}
          </div>
          <div className="mb-5 h-[1.5px] overflow-hidden rounded-full bg-nr-border">
            <div
              className="h-full rounded-full bg-nr-blue transition-[width] duration-500"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </>
      ) : null}
      <h1 className="nr-screen-title">{title}</h1>
      {subtitle ? <p className="mb-6 mt-2 font-body text-[13px] leading-6 text-nr-dim">{subtitle}</p> : <div className="mb-6" />}
      <div className="flex-1">{children}</div>
      {footer ? <div className="pt-6">{footer}</div> : null}
    </div>
  );
}
