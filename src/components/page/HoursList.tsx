"use client";

import { useEffect, useState } from "react";
import { lisbonDay } from "@/lib/hours";
import { cn } from "@/lib/cn";

/**
 * The opening hours as rows (weekdays, Saturday, Sunday); after mount the row
 * for today (Lisbon time) is marked, so server and client render the same.
 */
export function HoursList({ rows, todayLabel }: { rows: { label: string; value: string }[]; todayLabel: string }) {
  const [row, setRow] = useState<number | null>(null);

  useEffect(() => {
    const d = lisbonDay();
    // Set after mount only: the server cannot know the visitor's "today".
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRow(d === 0 ? 2 : d === 6 ? 1 : 0);
  }, []);

  return (
    <dl className="grid gap-1.5">
      {rows.map((h, i) => (
        <div
          key={h.label}
          className={cn(
            "flex items-center justify-between gap-6 rounded-panel px-4 py-3.5 transition-colors duration-500",
            row === i ? "bg-cyan text-ink" : "bg-paper",
          )}
        >
          <dt className={cn("flex items-center gap-2.5", row === i ? "font-semibold" : "text-soft")}>
            {h.label}
            {row === i && <span className="rounded-full bg-paper/60 px-2.5 py-0.5 text-small font-semibold">{todayLabel}</span>}
          </dt>
          <dd className="font-semibold tabular-nums">{h.value}</dd>
        </div>
      ))}
    </dl>
  );
}
