import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Check, House, MapPin } from "lucide-react";
import { home } from "@/content/home";
import { getService } from "@/content/services";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsappUrl } from "@/content/contact";

/**
 * Home visits on a field of the logo cyan, without photographs (the shoot has
 * no home-visit pictures; client 2026-12-04): the copy on the left, and on the
 * right a white card with how a home visit works, the three steps joined by a
 * dashed route that flows towards the house, and the area at its foot.
 */
export async function HomeVisitBand({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "page" });
  const hv = home.homeVisit;
  const title = tr(hv.title, locale);
  const steps = tr(getService("fisioterapia-ao-domicilio")?.howItWorks ?? { pt: [], en: [] }, locale);

  return (
    <section aria-labelledby="visit-title" data-tone="cyan" className="relative isolate overflow-hidden bg-cyan text-ink">
      <Image
        src="/brand/mark.png"
        alt=""
        aria-hidden
        width={600}
        height={600}
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 w-[36rem] max-w-none opacity-10 brightness-0 invert select-none"
      />
      <div className="frame grid items-center gap-12 py-24 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:py-32">
        <div>
          <h2 id="visit-title" {...rv(0)} className="split-title text-head">
            {title.light} <strong>{title.strong}</strong>
          </h2>
          <p {...rv(1)} className="mt-6 max-w-[52ch] text-lead leading-relaxed">
            {tr(hv.text, locale)}
          </p>
          <ul className="mt-8 grid gap-3">
            {tr(hv.points, locale).map((p, i) => (
              <li key={p} {...rv(i + 2)} className="flex items-center gap-3">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-paper text-cyan-deep">
                  <Check className="size-4" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div {...rv(4)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/fisioterapia-ao-domicilio" variant="white" size="lg" trailing={<ArrowRight aria-hidden />}>
              {tr(hv.more, locale)}
            </Button>
            <Button
              href={whatsappUrl(tr(hv.whatsappText, locale))}
              external
              track="click_whatsapp"
              variant="line-cyan"
              size="lg"
              icon={<WhatsAppIcon size={18} />}
            >
              WhatsApp
            </Button>
          </div>
        </div>

        <div {...rv(2)} className="rounded-frame bg-paper p-6 shadow-lift sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <p className="font-display text-title font-semibold">{t("how")}</p>
            <span className="bob inline-flex size-14 items-center justify-center rounded-full bg-cyan text-ink shadow-cyan">
              <House className="size-6" strokeWidth={1.75} aria-hidden />
            </span>
          </div>
          <ol className="relative mt-8 grid gap-7">
            {/* The route: a dashed line flowing down through the step markers. */}
            <svg aria-hidden className="absolute top-5 bottom-5 left-5 h-[calc(100%-2.5rem)] w-px overflow-visible" preserveAspectRatio="none">
              <line x1="0.5" y1="0" x2="0.5" y2="100%" className="dash-flow stroke-cyan" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            {steps.map((s, i) => (
              <li key={s.step} {...rv(i + 3)} className="relative flex gap-5">
                <span className="relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-mist font-display text-ui font-semibold text-cyan-deep ring-4 ring-paper">
                  {i + 1}
                </span>
                <span className="pt-1.5">
                  <span className="block font-semibold">{s.step}</span>
                  <span className="mt-1 block leading-relaxed text-soft">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-shell py-2.5 pr-5 pl-3 text-ui">
            <MapPin className="size-[18px] text-cyan-deep" aria-hidden />
            {tr(hv.area, locale)}
          </p>
        </div>
      </div>
    </section>
  );
}
