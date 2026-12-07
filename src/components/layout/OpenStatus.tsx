"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { getOpenStatus, formatTime, type OpenStatus as Status } from "@/lib/hours";
import { cn } from "@/lib/cn";

/**
 * Live "open now / closed" line computed from the real opening hours
 * (Europe/Lisbon). Renders the fallback until mounted to avoid a
 * server/client time mismatch.
 */
export function OpenStatus({
  locale,
  fallback,
  className,
  tone = "paper",
}: {
  locale: string;
  fallback: string;
  className?: string;
  tone?: "paper" | "cyan";
}) {
  const t = useTranslations("hours");
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!status) return <span className={className}>{fallback}</span>;

  const days = t.raw("days") as string[];
  const text = status.open
    ? `${t("openNow")} · ${t("closesAt", { time: formatTime(status.closesAt, locale) })}`
    : `${t("closed")} · ${t("opensAt", {
        day: status.nextDayOffset === 0 ? t("today") : status.nextDayOffset === 1 ? t("tomorrow") : days[status.nextDay],
        time: formatTime(status.opensAt, locale),
      })}`;

  const dot = status.open
    ? tone === "cyan"
      ? "bg-ink"
      : "bg-cyan"
    : tone === "cyan"
      ? "bg-ink/50"
      : "bg-soft";

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden className={cn("inline-block size-2.5 rounded-full", dot)} />
      {text}
    </span>
  );
}
