"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";
import { whatsappChat as COPY } from "@/content/contact";


/**
 * WhatsApp assistant, bottom-right. The round button opens a small chat panel
 * (greeting, quick replies, free text); every choice opens wa.me with the
 * message filled in. On phones the button steps aside while an element marked
 * `data-float-clear` is on screen (booking actions, footer logo), unless the
 * panel is open.
 */
export function WhatsAppFloat({
  number,
  label,
  locale,
}: {
  number: string;
  label: string;
  locale: string;
}) {
  const c = locale === "en" ? COPY.en : COPY.pt;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openOn, setOpenOn] = useState(pathname);
  if (openOn !== pathname) {
    setOpenOn(pathname);
    setOpen(false);
  }
  const [clear, setClear] = useState<boolean | null>(null);
  const [msg, setMsg] = useState("");
  const [time, setTime] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 639.98px)");
    let io: IntersectionObserver | undefined;
    const watch = () => {
      io?.disconnect();
      const targets = phone.matches ? [...document.querySelectorAll("[data-float-clear]")] : [];
      const onScreen = new Set<Element>();
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) onScreen.add(e.target);
          else onScreen.delete(e.target);
        }
        setClear(onScreen.size > 0);
      });
      for (const t of targets) io.observe(t);
      if (targets.length === 0) setClear(false);
    };
    watch();
    phone.addEventListener("change", watch);
    return () => {
      phone.removeEventListener("change", watch);
      io?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(t)}`, "_blank", "noopener,noreferrer");
    setMsg("");
  };

  const hidden = !open && clear !== false;

  return (
    // The wrapper is as tall as the closed panel: it must never take taps,
    // or it blocks every link under it on phones (client 2026-12-10).
    <div className="pointer-events-none fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <div
        role="dialog"
        aria-label={`${c.name} – ${c.sub}`}
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "flex h-[min(31rem,calc(100dvh-7rem))] w-[min(20.5rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-[1.4rem] bg-white shadow-[0_24px_60px_-20px_rgb(6_53_64/0.45)] transition-[opacity,scale,translate] duration-300 ease-[var(--ease-soft)]",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none translate-y-3 scale-95 opacity-0",
        )}
      >
        <header className="flex items-center gap-3 bg-gradient-to-r from-[#0f9f6e] to-[#25d366] px-4 py-3.5 text-white">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/mark.png" alt="" className="size-8 object-contain" />
          </span>
          <span className="flex-1 leading-tight">
            <span className="block text-[0.95rem] font-bold">{c.name}</span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-white/90">
              <span className="size-2 rounded-full bg-[#b9f6ca]" />
              {c.sub}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={c.close}
            className="flex size-8 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#efe7dc] px-4 py-4">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-[0.9rem] text-[#1f2a2e] shadow-sm">
            {c.greet}
          </div>
          <div className="mt-1 mb-3 text-[0.68rem] text-[#6b7378]">{time}</div>
          <div className="flex flex-col items-start gap-2">
            {c.quick.map((q) => (
              <button
                key={q.label}
                type="button"
                data-track="click_whatsapp"
                onClick={() => send(q.text)}
                className="rounded-full border border-[#25d366] bg-white px-4 py-2 text-[0.82rem] font-semibold text-[#0f7a55] transition-colors hover:bg-[#e9fbef]"
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        <form
          className="flex items-center gap-2 border-t border-black/5 bg-white px-3 py-3"
          onSubmit={(e) => {
            e.preventDefault();
            send(msg);
          }}
        >
          <input
            ref={inputRef}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder={c.placeholder}
            aria-label={c.placeholder}
            className="min-w-0 flex-1 rounded-full border border-[#25d366] px-4 py-2.5 text-[0.88rem] text-[#1f2a2e] outline-none placeholder:text-[#8a9297] focus:ring-2 focus:ring-[#25d366]/30"
          />
          <button
            type="submit"
            data-track="click_whatsapp"
            aria-label={c.send}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white transition-colors hover:bg-[#1ebe5b]"
          >
            <svg viewBox="0 0 24 24" className="size-[1.1rem]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
            </svg>
          </button>
        </form>
      </div>

      <button
        type="button"
        onClick={() => {
          if (!open) setTime(new Date().toLocaleTimeString(locale === "en" ? "en-GB" : "pt-PT", { hour: "2-digit", minute: "2-digit" }));
          setOpen((o) => !o);
        }}
        aria-label={open ? c.close : label}
        aria-expanded={open}
        aria-hidden={hidden && clear === true ? true : undefined}
        tabIndex={hidden && clear === true ? -1 : undefined}
        className={cn(
          "pointer-events-auto inline-flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25d366] to-[#0f9f6e] text-white shadow-float transition-[translate,scale,opacity] duration-300 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:scale-105 active:translate-y-0 active:scale-95",
          hidden && "in-[.js]:max-sm:pointer-events-none in-[.js]:max-sm:translate-y-4 in-[.js]:max-sm:scale-90 in-[.js]:max-sm:opacity-0",
        )}
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <WhatsAppIcon size={28} />
        )}
      </button>
    </div>
  );
}
