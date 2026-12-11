import type { L } from "./types";

export const contact = {
  name: "Fisio Brio",
  legalName: "Fisio Brio Unipessoal, Lda.",
  nif: "516953567",
  address: {
    street: "Rua de Carvalho de Baixo, n.º 19",
    postalCode: "4575-264",
    locality: "Oldrões",
    municipality: "Penafiel",
    region: "Porto",
    country: "PT",
  },
  /** Client 2026-12-11: show only the mobile, never the landline (255 093 487). */
  phone: {
    display: "913 628 058",
    href: "tel:+351913628058",
    note: {
      pt: "Chamada para a rede móvel nacional",
      en: "Call to a Portuguese mobile",
    } satisfies L<string>,
  },
  /** Landline: footer only (client 2026-12-11). */
  landline: {
    display: "255 093 487",
    href: "tel:+351255093487",
    note: {
      pt: "Chamada para a rede fixa nacional",
      en: "Call to a Portuguese landline",
    } satisfies L<string>,
  },
  /** The WhatsApp number also takes calls (client 2026-12-10: "o contacto do móvel"). */
  mobile: {
    display: "913 628 058",
    href: "tel:+351913628058",
    note: {
      pt: "Chamada para a rede móvel nacional",
      en: "Call to a Portuguese mobile",
    } satisfies L<string>,
  },
  whatsapp: {
    display: "913 628 058",
    number: "351913628058",
    defaultText: {
      pt: "Olá! Gostaria de marcar uma consulta.",
      en: "Hello! I would like to book an appointment.",
    } satisfies L<string>,
  },
  email: "fisiobrio2022@gmail.com",
  social: {
    instagram: { handle: "@fisio.brio", url: "https://www.instagram.com/fisio.brio/" },
    facebook: { handle: "FISIOBRIO", url: "https://www.facebook.com/FISIOBRIO/" },
  },
  /** Google Business profile (reviews). */
  googleProfileUrl: "[CONFIRMAR link do perfil]",
  complaintsBookUrl: "https://www.livroreclamacoes.pt/Inicio/",
  ersRegistration: "E161766", // client 2026-12-07
  modalities: {
    pt: ["Presencial na clínica", "Ao domicílio"],
    en: ["At the clinic", "At home"],
  } satisfies L<string[]>,
  insurance: {
    pt: "Não temos acordos com seguradoras.",
    en: "We have no agreements with insurance companies.",
  } satisfies L<string>,
};

/**
 * Opening hours. `day` follows JS getDay(): 0 = Sunday … 6 = Saturday.
 * Times are local Portugal time (Europe/Lisbon).
 */
export const openingHours: { day: number; open: string; close: string }[] = [
  { day: 1, open: "09:00", close: "20:00" },
  { day: 2, open: "09:00", close: "20:00" },
  { day: 3, open: "09:00", close: "20:00" },
  { day: 4, open: "09:00", close: "20:00" },
  { day: 5, open: "09:00", close: "20:00" },
  { day: 6, open: "09:00", close: "13:00" },
];

/** Human-readable summary of the hours, used in the top bar, footer and CTA blocks. */
export const hoursSummary: L<{ label: string; value: string }[]> = {
  pt: [
    { label: "Segunda a Sexta", value: "9h00 – 20h00" },
    { label: "Sábado", value: "9h00 – 13h00" },
    { label: "Domingo", value: "Encerrado" },
  ],
  en: [
    { label: "Monday to Friday", value: "9am – 8pm" },
    { label: "Saturday", value: "9am – 1pm" },
    { label: "Sunday", value: "Closed" },
  ],
};

export const fullAddress = `${contact.address.street}, ${contact.address.postalCode} ${contact.address.locality}, ${contact.address.municipality}`;

export function whatsappUrl(text?: string): string {
  const message = text ?? contact.whatsapp.defaultText.pt;
  return `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `Fisio Brio, ${fullAddress}`,
)}&output=embed`;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  fullAddress,
)}`;

/** WhatsApp chat widget (WhatsAppFloat): greeting and quick replies. */
export const whatsappChat = {
  pt: {
    name: "Fisio Brio",
    sub: "WhatsApp",
    greet: "Olá. Em que podemos ajudar?",
    placeholder: "Escreva a sua mensagem…",
    send: "Enviar",
    close: "Fechar",
    quick: [
      { label: "Marcar consulta", text: "Olá! Gostaria de marcar uma consulta." },
      { label: "Saber preços", text: "Olá! Gostaria de saber os preços das consultas." },
      { label: "Tenho outra questão", text: "Olá! Tenho uma questão." },
    ],
  },
  en: {
    name: "Fisio Brio",
    sub: "WhatsApp",
    greet: "Hello. How can we help?",
    placeholder: "Type your message…",
    send: "Send",
    close: "Close",
    quick: [
      { label: "Book an appointment", text: "Hello! I would like to book an appointment." },
      { label: "Prices", text: "Hello! I would like to know your prices." },
      { label: "Another question", text: "Hello! I have a question." },
    ],
  },
} as const;
