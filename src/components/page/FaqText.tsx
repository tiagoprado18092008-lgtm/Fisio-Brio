import { Plus } from "lucide-react";
import { rv } from "@/lib/reveal";
import { cn } from "@/lib/cn";

/**
 * Questions and answers as an accordion built on <details>: works without JS,
 * keyboard and screen-reader friendly, the first one open. Items share a
 * `name`, so opening one closes the others; the answer slides and fades in
 * (.faq-item in globals.css). `variant="feature"` (home) numbers the questions
 * and gives the open one a cyan rail and a tinted ground.
 */
export function FaqText({
  items,
  columns = 1,
  openFirst = true,
  variant = "plain",
  name = "faq",
  className,
}: {
  items: { q: string; a: string }[];
  columns?: 1 | 2;
  openFirst?: boolean;
  variant?: "plain" | "feature";
  name?: string;
  className?: string;
}) {
  const feature = variant === "feature";
  return (
    <div className={cn("grid gap-3", columns === 2 && "lg:grid-cols-2 lg:items-start", className)}>
      {items.map((item, i) => (
        <details
          key={item.q}
          name={name}
          {...rv(i % 5)}
          open={openFirst && i === 0}
          className={cn(
            "faq-item group relative overflow-hidden rounded-card border bg-paper transition-[background-color,border-color,box-shadow] duration-500",
            feature
              ? "border-line open:border-transparent open:bg-mist open:shadow-chip hover:border-cyan/60"
              : "border-line open:border-cyan/50",
          )}
        >
          {feature && (
            <span
              aria-hidden
              className="absolute inset-y-4 left-0 w-1 origin-top scale-y-0 rounded-r-full bg-cyan transition-transform duration-500 ease-[var(--ease-soft)] group-open:scale-y-100"
            />
          )}
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden",
              feature ? "min-h-20 px-5 py-5 sm:px-7" : "min-h-16 px-5 py-4 sm:px-6",
            )}
          >
            <span className="flex items-baseline gap-4">
              {feature && (
                <span aria-hidden className="font-display text-ui font-semibold tabular-nums text-soft transition-colors group-open:text-cyan-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <span className={feature ? "font-display text-lead leading-snug tracking-[-0.01em]" : undefined}>{item.q}</span>
            </span>
            <span
              className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-full transition-[rotate,scale,background-color,color] duration-500 ease-[var(--ease-soft)] group-hover:scale-110 group-open:rotate-[135deg]",
                feature ? "size-10 bg-shell text-cyan-deep group-open:bg-cyan group-open:text-ink" : "size-9 bg-mist text-cyan-deep group-open:bg-cyan group-open:text-ink",
              )}
            >
              <Plus className="size-4" aria-hidden />
            </span>
          </summary>
          <p
            className={cn(
              "faq-answer max-w-[64ch] leading-relaxed text-soft",
              feature ? "px-5 pb-7 sm:pr-20 sm:pl-[4.25rem]" : "px-5 pb-6 sm:px-6",
            )}
          >
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
