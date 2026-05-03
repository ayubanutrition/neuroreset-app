import type { CravingEntry } from "../../types";
import { formatTime } from "../../utils/date";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

interface CravingLogProps {
  title: string;
  quote: string;
  addCopy: string;
  emptyCopy: string;
  intensityLabel: string;
  triggerLabel: string;
  entries: CravingEntry[];
  locale: string;
  triggerLabels: Record<string, string>;
  onOpen: () => void;
}

export function CravingLog({
  title,
  quote,
  addCopy,
  emptyCopy,
  intensityLabel,
  triggerLabel,
  entries,
  locale,
  triggerLabels,
  onOpen
}: CravingLogProps) {
  return (
    <Card variant="default" className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="nr-label mb-1">{title}</div>
          <p className="text-[12px] text-nr-dim">“{quote}”</p>
        </div>
        <Button variant="secondary" className="!w-auto px-4 py-2.5 text-[11px]" onClick={onOpen}>
          {addCopy}
        </Button>
      </div>

      <div className="space-y-2">
        {entries.length === 0 ? (
          <div className="rounded-module border border-dashed border-nr-border-2 bg-nr-surface-2 px-4 py-5 text-[12px] text-nr-dim">
            {emptyCopy}
          </div>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-module border border-nr-border bg-nr-surface-2 px-4 py-3"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display text-[12px] font-bold uppercase tracking-[0.06em] text-nr-text">
                  {triggerLabels[entry.trigger]}
                </span>
                <span className="font-mono text-[10px] text-nr-dim">{formatTime(entry.createdAt, locale)}</span>
              </div>
              <div className="flex gap-4 text-[12px] text-nr-muted">
                <span>
                  {intensityLabel}: <span className="font-mono text-nr-text">{entry.intensity}</span>
                </span>
                <span>
                  {triggerLabel}: <span className="text-nr-text">{triggerLabels[entry.trigger]}</span>
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
