"use client";

import { reopenConsent } from "@/lib/consent";

/** Footer link that reopens the cookie banner so the visitor can change or withdraw consent. */
export function CookieSettingsButton({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={reopenConsent} className={className}>
      {label}
    </button>
  );
}
