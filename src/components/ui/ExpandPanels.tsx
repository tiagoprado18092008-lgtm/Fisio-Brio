"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export interface Panel {
  id: string;
  label: string;
  text: string;
  points?: string[];
  href: string;
  linkLabel: string;
  image: string;
  alt: string;
}

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * A row of photographs where one is open and the rest are narrow strips with
 * their name turned on its side. Hovering a strip with a mouse (or tapping /
 * pressing Enter on it) opens it: the photo widens and its text rises in over
 * a neutral shade. On phones the strips stack and open downwards.
 * Without JS the first panel is open and the others still show their names.
 */
export function ExpandPanels({ panels, label, openLabel }: { panels: Panel[]; label: string; openLabel: string }) {
  const [active, setActive] = useState(panels[0]?.id);
  const [focusId, setFocusId] = useState<string | null>(null);
  const headings = useRef<Record<string, HTMLHeadingElement | null>>({});

  useEffect(() => {
    if (focusId) headings.current[focusId]?.focus();
  }, [focusId, active]);

  return (
    <ul aria-label={label} className="flex flex-col gap-3 lg:h-[36rem] lg:flex-row">
      {panels.map((p) => {
        const open = p.id === active;
        return (
          <li
            key={p.id}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setActive(p.id);
            }}
            className={cn(
              "relative isolate overflow-hidden rounded-frame bg-shade text-on-ink",
              "transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:h-auto lg:min-w-0 lg:basis-0",
              open ? "h-[30rem] shadow-lift lg:grow-[7]" : "h-20 lg:grow",
            )}
          >
            <Image
              src={p.image}
              alt={open ? p.alt : ""}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={cn(
                "-z-20 object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                open ? "scale-100" : "scale-110",
              )}
            />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-shade/85 via-shade/40 to-shade/5" />
            <span
              aria-hidden
              className={cn("absolute inset-0 -z-10 bg-shade/40 transition-opacity duration-700", open ? "opacity-0" : "opacity-100")}
            />

            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  key="open"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4, ease } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className="absolute bottom-0 left-0 w-full p-6 sm:p-8 lg:w-auto lg:min-w-120 lg:p-10"
                >
                  <h3
                    ref={(el) => {
                      headings.current[p.id] = el;
                    }}
                    tabIndex={-1}
                    className="max-w-[16ch] font-display text-head leading-[1.02] font-semibold tracking-[-0.03em] outline-none"
                  >
                    {p.label}
                  </h3>
                  <p className="mt-4 max-w-[46ch] leading-relaxed text-on-ink/90">{p.text}</p>
                  {p.points && p.points.length > 0 && (
                    <ul className="mt-5 grid gap-2">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-3 text-ui">
                          <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan text-ink">
                            <Check className="size-3.5" aria-hidden />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={p.href}
                    className="group fx-lift fx-shine mt-7 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-cyan px-5 py-2 text-ui font-semibold text-ink hover:bg-cyan-press"
                  >
                    {p.linkLabel}
                    <ArrowRight className="size-4 transition-[translate] duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                </motion.div>
              ) : (
                <motion.button
                  key="closed"
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.4, delay: 0.2 } }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  onClick={() => {
                    setActive(p.id);
                    setFocusId(p.id);
                  }}
                  aria-label={`${openLabel}: ${p.label}`}
                  className="group absolute inset-0 flex items-center justify-between gap-4 px-6 text-left lg:flex-col lg:px-0 lg:py-7"
                >
                  <span className="font-display text-title leading-tight font-semibold lg:max-h-104 lg:rotate-180 lg:[writing-mode:vertical-rl]">
                    {p.label}
                  </span>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center glass-light rounded-full text-ink transition-[background-color,color,rotate,scale] duration-500 ease-[var(--ease-soft)] group-hover:rotate-90 group-hover:scale-110 group-hover:bg-cyan group-hover:text-ink group-focus-visible:rotate-90 group-focus-visible:bg-cyan group-focus-visible:text-ink lg:order-first">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
