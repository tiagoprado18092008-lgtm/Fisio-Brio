"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent";

/**
 * Google Maps embed that only loads after the visitor accepts cookies or asks
 * for the map (Google may set its own cookies when the map loads). Until then
 * it shows the address and a button.
 */
export function MapEmbed({
  src,
  title,
  address,
  loadLabel,
  note,
}: {
  src: string;
  title: string;
  address: string;
  loadLabel: string;
  note: string;
}) {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    // Reading storage must happen after mount (not available during SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (readConsent() === "accepted") setLoad(true);
    const onConsent = (e: Event) => {
      if ((e as CustomEvent<Consent>).detail === "accepted") setLoad(true);
    };
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-ink">
        <MapPin className="size-8 text-cyan-deep" aria-hidden />
        <p className="max-w-xs font-semibold">{address}</p>
        {!load && (
          <>
            <button
              type="button"
              onClick={() => setLoad(true)}
              className="fx-lift fx-shine mt-2 inline-flex min-h-11 items-center rounded-full bg-cyan px-6 font-semibold text-ink shadow-cyan hover:bg-cyan-press"
            >
              {loadLabel}
            </button>
            <p className="max-w-sm text-small text-soft">{note}</p>
          </>
        )}
      </div>
      {load && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
    </div>
  );
}
