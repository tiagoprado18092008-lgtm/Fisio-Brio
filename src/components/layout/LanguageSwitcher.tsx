"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { locales } from "@/content/types";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({
  label,
  className,
  tone = "paper",
  variant = "inline",
}: {
  label: string;
  className?: string;
  tone?: "paper" | "cyan";
  /** "circle": one round button showing the current language that switches to the other. */
  variant?: "inline" | "circle";
}) {
  const pathname = usePathname();
  const current = useLocale();
  if (variant === "circle") {
    const other = locales.find((l) => l !== current) ?? locales[0];
    return (
      <Link
        href={pathname}
        locale={other}
        hrefLang={other === "pt" ? "pt-PT" : "en"}
        aria-label={`${label}: ${other === "pt" ? "Português" : "English"}`}
        title={other === "pt" ? "Português" : "English"}
        className={cn(
          "group relative inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper text-small font-bold uppercase fx-lift hover:border-cyan hover:bg-mist",
          className,
        )}
      >
        <span className="transition-opacity duration-200 group-hover:opacity-0">{current}</span>
        <span aria-hidden className="absolute opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {other}
        </span>
      </Link>
    );
  }
  return (
    <nav aria-label={label} className={cn("flex items-center font-bold", className)}>
      {locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          hrefLang={l === "pt" ? "pt-PT" : "en"}
          lang={l === "pt" ? "pt-PT" : "en"}
          aria-label={l === "pt" ? "Português" : "English"}
          aria-current={current === l ? "true" : undefined}
          className={cn(
            "inline-flex min-h-11 min-w-10 items-center justify-center px-1.5 uppercase transition-colors",
            current === l
              ? "text-ink underline decoration-2 underline-offset-4"
              : tone === "cyan"
                ? "font-medium text-ink hover:underline"
                : "text-soft hover:text-ink",
          )}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}
