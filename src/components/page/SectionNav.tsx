"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * In-page menu for long pages (the clinic page): a glass pill bar that sticks
 * under the header, its links jumping to the sections; the section in view is
 * marked (a cyan pill slides behind it). Plain anchors without JS.
 */
export function SectionNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="pointer-events-none sticky top-[5.75rem] z-30 lg:top-[7rem]">
      <div className="frame flex justify-center">
        <ul className="pointer-events-auto flex max-w-full gap-1 overflow-x-auto glass-nav rounded-full p-1.5 shadow-glass [scrollbar-width:none]">
          {items.map((i) => {
            const on = current === i.id;
            return (
              <li key={i.id} className="shrink-0">
                <a
                  href={`#${i.id}`}
                  aria-current={on ? "location" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full px-4 text-ui font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-500 ease-[var(--ease-soft)] sm:px-5",
                    on ? "bg-cyan text-ink shadow-cyan" : "text-ink/75 hover:bg-paper/70 hover:text-ink",
                  )}
                >
                  {i.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
