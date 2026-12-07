import Image from "next/image";
import { ArrowRight, ArrowUpRight, BadgeCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { home } from "@/content/home";
import { initials, team } from "@/content/team";
import type { Locale } from "@/content/types";
import { tr } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { Button } from "@/components/ui/Button";

/** The team: introduction beside large portraits of each member, staggered. */
export async function TeamSection({ locale, tone = "paper" }: { locale: Locale; tone?: "paper" | "shell" }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const tp = await getTranslations({ locale, namespace: "page" });
  const title = tr(home.team.title, locale);

  return (
    <section aria-labelledby="team-title" className={tone === "shell" ? "bg-shell py-20 lg:py-28" : "bg-paper py-20 lg:py-28"}>
      <div className="frame grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="team-title" {...rv(0)} className="split-title text-head">
            {title.light} <strong>{title.strong}</strong>
          </h2>
          <p {...rv(1)} className="mt-5 max-w-[44ch] text-lead text-soft">
            {tr(home.team.lead, locale)}
          </p>
          <div {...rv(2)} className="mt-8">
            <Button href="/equipa" variant="line" trailing={<ArrowRight aria-hidden />}>
              {t("meetTeam")}
            </Button>
          </div>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {team.map((m, i) => (
            <li key={m.slug} {...rv(i + 1)} className={i % 2 === 1 ? "sm:mt-16" : undefined}>
              <Link href={`/equipa#${m.slug}`} className="group block">
                <span className="relative block aspect-[4/5] overflow-hidden rounded-frame bg-mist shadow-lift">
                  {m.photo.ready ? (
                    <Image
                      src={m.photo.src}
                      alt={tr(m.photo.alt, locale)}
                      fill
                      sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span aria-hidden className="absolute inset-0 flex items-center justify-center font-display text-head font-light text-cyan-deep">
                      {initials(m.name)}
                    </span>
                  )}
                </span>
                <span className="mt-5 flex items-start justify-between gap-4">
                  <span>
                    <span className="block font-display text-title leading-tight font-semibold group-hover:text-cyan-deep">{m.name}</span>
                    <span className="mt-1 block text-soft">{tr(m.role, locale)}</span>
                    {m.cedula && (
                      <span className="mt-2 flex items-center gap-1.5 text-small text-cyan-deep">
                        <BadgeCheck className="size-4 shrink-0" aria-hidden />
                        {tp("cedula")} {m.cedula}
                      </span>
                    )}
                  </span>
                  <ArrowUpRight className="mt-1 size-5 shrink-0 text-cyan-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
