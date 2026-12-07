import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/content/types";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/home/Hero";
import { ServicesBento } from "@/components/home/ServicesBento";
import { HomeVisitBand } from "@/components/home/HomeVisitBand";
import { SituationsSection } from "@/components/home/SituationsSection";
import { TeamSection } from "@/components/home/TeamSection";
import { ReviewsBand } from "@/components/home/ReviewsBand";
import { FaqHome } from "@/components/home/FaqHome";
import { GallerySection } from "@/components/home/GallerySection";
import { ContactClose } from "@/components/home/ContactClose";
import { CtaBand } from "@/components/page/CtaBand";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/", description: t("siteDescription") });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  return (
    <>
      <Hero locale={locale} />
      <ServicesBento locale={locale} />
      {/* Client 2026-12-05: the team right below the specialties. The gallery
          now sits between the two cyan bands (home visit, Google rating). */}
      <TeamSection locale={locale} tone="shell" />
      <SituationsSection locale={locale} tone="paper" />
      <HomeVisitBand locale={locale} />
      <GallerySection locale={locale} />
      <ReviewsBand locale={locale} />
      <FaqHome locale={locale} />
      <ContactClose locale={locale} showIntro={false} />
      <CtaBand locale={locale} />
    </>
  );
}
