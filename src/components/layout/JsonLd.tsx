import { SITE_URL, isPending } from "@/config/site";
import { contact, openingHours } from "@/content/contact";
import { services } from "@/content/services";
import { tr } from "@/lib/i18n";
import type { Locale } from "@/content/types";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** MedicalClinic + Physiotherapy structured data (schema.org). */
export function JsonLd({ locale }: { locale: Locale }) {
  const grouped = new Map<string, string[]>();
  for (const h of openingHours) {
    const key = `${h.open}-${h.close}`;
    grouped.set(key, [...(grouped.get(key) ?? []), dayNames[h.day]]);
  }

  const data = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Physiotherapy"],
    "@id": `${SITE_URL}/#clinic`,
    name: contact.name,
    legalName: contact.legalName,
    taxID: contact.nif,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.png`,
    image: `${SITE_URL}/brand/logo.png`,
    telephone: "+351255093487",
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      postalCode: contact.address.postalCode,
      addressLocality: contact.address.locality,
      addressRegion: contact.address.municipality,
      addressCountry: contact.address.country,
    },
    areaServed: ["Penafiel", "Oldrões"],
    openingHoursSpecification: [...grouped.entries()].map(([range, days]) => {
      const [opens, closes] = range.split("-");
      return { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes };
    }),
    sameAs: [
      contact.social.instagram.url,
      contact.social.facebook.url,
      ...(isPending(contact.googleProfileUrl) ? [] : [contact.googleProfileUrl]),
    ],
    availableService: services.map((s) => ({
      "@type": "MedicalTherapy",
      name: tr(s.title, locale),
      url: `${SITE_URL}${locale === "pt" ? "" : `/${locale}`}/${s.slug}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
