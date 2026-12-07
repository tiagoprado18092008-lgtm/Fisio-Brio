"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export interface Situation {
  id: string;
  label: string;
  text: string;
  href: string;
  linkLabel: string;
  image: string;
  alt: string;
}

const ease = [0.16, 1, 0.3, 1] as const;
const STEP_MS = 6000;

/**
 * A list of situations beside one large photograph (the client's reference:
 * a list that swaps the picture on hover). Hovering, focusing or tapping an
 * item opens it and cross-fades its photo; while nobody interacts the list
 * advances by itself every few seconds, with a cyan line filling under the
 * open item. Autoplay stops for good after the first interaction, when the
 * section is off screen, and under reduced motion. On phones each item opens
 * in place with its own photo. Without JS the first item is open.
 */
export function Situations({ items, label }: { items: Situation[]; label: string }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Under reduced motion the section is never marked in view, so autoplay never starts.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % items.length), STEP_MS);
    return () => clearTimeout(id);
  }, [auto, inView, active, items.length]);

  const choose = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const current = items[active];

  return (
    <div ref={root} className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
      <ul aria-label={label} className="border-t border-line">
        {items.map((s, i) => {
          const open = i === active;
          return (
            <li key={s.id} className="relative border-b border-line">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`situation-${s.id}`}
                onClick={() => choose(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") choose(i);
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) choose(i);
                }}
                className="group flex min-h-20 w-full items-center gap-5 py-5 text-left"
              >
                <span
                  aria-hidden
                  className={cn(
                    "font-display text-ui font-semibold tabular-nums transition-colors duration-300",
                    open ? "text-cyan-deep" : "text-soft group-hover:text-cyan-deep",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "flex-1 font-display text-title leading-tight font-semibold tracking-[-0.02em] transition-[color,translate] duration-500 ease-[var(--ease-soft)]",
                    open ? "translate-x-1 text-ink" : "text-ink/55 group-hover:text-ink",
                  )}
                >
                  {s.label}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-[background-color,color,rotate] duration-500 ease-[var(--ease-soft)]",
                    open ? "rotate-0 bg-cyan text-ink" : "-rotate-45 bg-paper text-cyan-deep group-hover:bg-mist",
                  )}
                >
                  <ArrowRight className="size-4" />
                </span>
              </button>

              <div
                id={`situation-${s.id}`}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-soft)]",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="min-h-0 overflow-hidden" inert={!open}>
                  <div className="pb-6 lg:pl-11">
                    <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-pic bg-mist lg:hidden">
                      <Image src={s.image} alt={s.alt} fill sizes="100vw" className="object-cover" />
                    </div>
                    <p className="max-w-[48ch] leading-relaxed text-soft">{s.text}</p>
                    <Link
                      href={s.href}
                      className="group/link mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-cyan-deep hover:text-ink"
                    >
                      {s.linkLabel}
                      <ArrowUpRight className="size-4 transition-[translate] duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>

              {/* The line under the open item: fills while autoplay waits, solid once chosen. */}
              {open && (
                <span aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 overflow-hidden rounded-full">
                  <span key={`${active}-${auto && inView}`} className={cn("block h-full bg-cyan", auto && inView && "auto-fill")} />
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="relative hidden aspect-[4/5] overflow-hidden rounded-frame bg-mist shadow-lift lg:block">
        <AnimatePresence initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.9, ease } }}
            exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.15 } }}
            className="absolute inset-0"
          >
            <Image src={current.image} alt={current.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-x-4 bottom-4 z-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.2, ease } }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
            >
              <Link
                href={current.href}
                tabIndex={-1}
                aria-hidden
                className="group flex items-center justify-between gap-4 glass-light rounded-card p-4 pl-5 shadow-glass"
              >
                <span className="font-display text-title leading-tight font-semibold">{current.label}</span>
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cyan text-ink transition-[rotate,background-color] duration-500 ease-[var(--ease-soft)] group-hover:rotate-45 group-hover:bg-cyan-press">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
