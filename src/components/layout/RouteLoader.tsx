"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Hide the loader anyway if a navigation never lands (cancelled, offline). */
const GIVE_UP_MS = 10000;

/**
 * Page-change loader (client 2026-12-05: "uma página branca com o logo da
 * clínica no centro, ao mudar de páginas, para não ter aquele delay branco").
 * A click on a link to another page of the site starts it; it hides as soon as
 * the new page has rendered (the pathname changed). It fades in only after
 * 0.12 s, so a navigation that is already instant never shows it — it covers
 * the wait, it never adds one. Rendered once, in the locale layout.
 */
export function RouteLoader({ label }: { label: string }) {
  const pathname = usePathname();
  const [from, setFrom] = useState<string | null>(null);
  const [seen, setSeen] = useState(pathname);

  // The new page is on screen: reset (React's "adjust state on prop change" pattern).
  if (seen !== pathname) {
    setSeen(pathname);
    setFrom(null);
  }

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      setFrom(window.location.pathname);
      clearTimeout(timer);
      timer = setTimeout(() => setFrom(null), GIVE_UP_MS);
    }
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      clearTimeout(timer);
    };
  }, []);

  const on = from !== null && from === pathname;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!on}
      className={cn(
        "fixed inset-0 z-[60] flex items-center justify-center bg-paper transition-[opacity,visibility] duration-300 ease-[var(--ease-soft)]",
        on ? "visible opacity-100 delay-[120ms]" : "invisible opacity-0",
      )}
    >
      <div
        className={cn(
          "flex flex-col items-center transition-[scale] duration-700 ease-[var(--ease-soft)]",
          on ? "scale-100 delay-[120ms]" : "scale-[0.96]",
        )}
      >
        <Image src="/brand/logo.png" alt="" width={1400} height={414} className="h-auto w-52 sm:w-64" />
        <span aria-hidden className="mt-7 block h-0.5 w-36 overflow-hidden rounded-full bg-mist">
          {on && <span className="route-loader-bar block h-full w-2/5 rounded-full bg-cyan" />}
        </span>
        {on && <span className="sr-only">{label}</span>}
      </div>
    </div>
  );
}
