"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { REOPEN_EVENT, readConsent, writeConsent } from "@/lib/consent";

/**
 * RGPD notice on a white card: accept or decline Google's cookies (GTM,
 * Analytics, Maps). The cookieless Umami visit count runs either way.
 */
export function CookieBanner({
  labels,
}: {
  labels: { text: string; accept: string; reject: string; more: string };
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Reading storage must happen after mount (not available during SSR).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (readConsent() === null) setVisible(true);
    const reopen = () => setVisible(true);
    window.addEventListener(REOPEN_EVENT, reopen);
    return () => window.removeEventListener(REOPEN_EVENT, reopen);
  }, []);

  const choose = (value: "accepted" | "rejected") => {
    const before = readConsent();
    writeConsent(value);
    setVisible(false);
    // Google's scripts cannot be unloaded from a running page: reload so a
    // withdrawn consent takes effect at once.
    if (before === "accepted" && value === "rejected") window.location.reload();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookies"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16, transition: { duration: 0.15 } }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-3 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)] z-40 mx-auto max-w-lg rounded-card border border-line bg-paper p-5 text-ink shadow-lift sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0"
        >
          <p className="text-ui-lg leading-snug">
            {labels.text}{" "}
            <Link href="/politica-de-cookies" className="font-bold text-cyan-deep underline underline-offset-4">
              {labels.more}
            </Link>
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="fx-lift fx-shine min-h-11 flex-1 rounded-full bg-cyan px-5 font-semibold text-ink hover:bg-cyan-press sm:flex-none"
            >
              {labels.accept}
            </button>
            <button
              type="button"
              onClick={() => choose("rejected")}
              className="fx-lift min-h-11 flex-1 rounded-full border-[1.5px] border-ink/25 px-5 font-semibold text-ink hover:border-cyan hover:bg-mist sm:flex-none"
            >
              {labels.reject}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
