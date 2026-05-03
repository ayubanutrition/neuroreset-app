import type { ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "./Button";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/55 p-4 md:rounded-shell">
      <div className="nr-card w-full max-w-[398px] rounded-[20px] border-nr-border-2 bg-nr-surface-1 p-5">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-display text-[18px] font-extrabold tracking-[0.02em] text-nr-text">{title}</h3>
          <Button variant="secondary" onClick={onClose} className="!h-10 !w-10 rounded-full !p-0">
            <X size={16} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
