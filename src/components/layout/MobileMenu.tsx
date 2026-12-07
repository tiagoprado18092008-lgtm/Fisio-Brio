"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, ChevronDown, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { HeaderActions, HeaderLabels, ResolvedNavItem } from "./nav-types";

const ease = [0.16, 1, 0.3, 1] as const;

/** Full-screen white menu: categories as accordions, the three booking actions at the foot. */
export function MobileMenu({
  open,
  onClose,
  nav,
  labels,
  actions,
}: {
  open: boolean;
  onClose: () => void;
  nav: ResolvedNavItem[];
  labels: HeaderLabels;
  actions: HeaderActions;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Portalled to <body> so no ancestor can become its containing block.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={labels.mainNav}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-paper text-ink xl:hidden"
        >
          <div className="frame flex h-[4.5rem] shrink-0 items-center justify-between">
            <LanguageSwitcher label={labels.language} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="fx-lift inline-flex min-h-12 items-center rounded-full bg-cyan px-5 font-semibold text-ink hover:bg-cyan-press"
            >
              {labels.closeMenu}
            </button>
          </div>

          <motion.nav
            aria-label={labels.mainNav}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease, delay: 0.04 }}
            className="frame flex-1 overflow-y-auto overscroll-contain py-2"
          >
            <ul>
              {nav.map((item) =>
                item.kind === "link" ? (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex min-h-16 items-center border-b border-line font-display text-nav leading-none font-semibold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-expanded={expanded === item.id}
                      aria-controls={`m-${item.id}`}
                      onClick={() => setExpanded((v) => (v === item.id ? null : item.id))}
                      className="flex min-h-16 w-full items-center justify-between border-b border-line text-left font-display text-nav leading-none font-semibold"
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className={cn("size-6 shrink-0 text-cyan-deep transition-transform duration-200", expanded === item.id && "rotate-180")}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded === item.id && (
                        <motion.ul
                          id={`m-${item.id}`}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, transition: { duration: 0.1 } }}
                          transition={{ duration: 0.25, ease }}
                          className="my-3 rounded-card bg-shell p-2"
                        >
                          {item.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                onClick={onClose}
                                className="flex min-h-12 items-center rounded-inset px-3 py-2 text-nav-sub font-medium active:bg-mist"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ),
              )}
            </ul>
          </motion.nav>

          <div className="frame grid shrink-0 gap-2 border-t border-line bg-shell pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <a
              href={actions.booking.href}
              target="_blank"
              rel="noopener noreferrer"
              data-track={actions.booking.track}
              className="fx-lift fx-shine flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-cyan text-nav-sub font-semibold text-ink"
            >
              <CalendarCheck className="size-5" aria-hidden />
              {labels.bookOnline}
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={actions.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-track="click_whatsapp"
                className="fx-lift flex min-h-14 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink/25 bg-paper text-nav-sub font-semibold text-ink"
              >
                <WhatsAppIcon size={20} />
                {labels.whatsapp}
              </a>
              <a
                href={actions.phoneHref}
                data-track="click_phone"
                aria-label={`${labels.call} ${actions.phoneDisplay} (${labels.callNote})`}
                className="fx-lift flex min-h-14 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink/25 bg-paper text-nav-sub font-semibold text-ink"
              >
                <Phone className="size-5" aria-hidden />
                {labels.call}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
