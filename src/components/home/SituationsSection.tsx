import { home } from "@/content/home";
import { visual } from "@/content/images";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { Situations } from "@/components/ui/Situations";

/**
 * What people come to us with (sport, pregnancy, desk work, anxiety), each
 * leading to the service that fits. Replaced the age profiles on 2026-12-04;
 * only on /servicos since 2026-12-07 (removed from home).
 */
export function SituationsSection({ locale, tone = "shell" }: { locale: Locale; tone?: "shell" | "paper" }) {
  const s = home.situations;
  const title = tr(s.title, locale);
  const items = tr(s.items, locale).map((it) => {
    const pic = visual(it.visual);
    return { id: it.id, label: it.label, text: it.text, href: it.href, linkLabel: it.linkLabel, image: pic.src, alt: tr(pic.alt, locale) };
  });

  return (
    <section aria-labelledby="situations-title" className={tone === "shell" ? "bg-shell py-20 lg:py-28" : "bg-paper py-20 lg:py-28"}>
      <div className="frame">
        <div className="mb-12 grid gap-5 lg:mb-14 lg:grid-cols-2 lg:items-end">
          <h2 id="situations-title" {...rv(0)} className="split-title max-w-2xl text-head">
            {title.light} <strong>{title.strong}</strong>
          </h2>
          <p {...rv(1)} className="max-w-[44ch] text-lead text-soft lg:justify-self-end">
            {tr(s.intro, locale)}
          </p>
        </div>
        <div {...rv(2)}>
          <Situations items={items} label={`${title.light} ${title.strong}`} />
        </div>
      </div>
    </section>
  );
}
