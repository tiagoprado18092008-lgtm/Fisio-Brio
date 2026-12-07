import { ChevronDown } from "lucide-react";
import { home } from "@/content/home";
import { visual } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { Figure } from "@/components/ui/Figure";

/** Four reasons as an exclusive accordion (native <details name>), photo beside. */
export function WhyAccordion({ locale, tone = "shell" }: { locale: Locale; tone?: "shell" | "paper" }) {
  const title = tr(home.why.title, locale);
  const items = tr(home.why.items, locale);

  return (
    <section aria-labelledby="why-title" className={tone === "shell" ? "bg-shell py-20 lg:py-28" : "bg-paper py-20 lg:py-28"}>
      <div className="frame grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="why-title" {...rv(0)} className="split-title text-head">
            {title.light} <strong>{title.strong}</strong>
          </h2>
          <div className="mt-10 border-t border-line">
            {items.map((item, i) => (
              <details key={item.title} name="why" open={i === 0} {...rv(i)} className="faq-item group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-lead leading-snug font-semibold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-mist text-cyan-deep transition-[rotate,scale,background-color,color] duration-300 ease-[var(--ease-soft)] group-hover:scale-110 group-open:rotate-180 group-open:bg-cyan group-open:text-ink">
                    <ChevronDown className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="faq-answer max-w-[52ch] pb-6 leading-relaxed text-soft">{item.text}</p>
              </details>
            ))}
          </div>
        </div>
        <div {...rv(1)}>
          <Figure
            picture={visual(home.why.visual)}
            locale={locale}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="aspect-[4/3.6] rounded-frame shadow-lift"
          />
        </div>
      </div>
    </section>
  );
}
