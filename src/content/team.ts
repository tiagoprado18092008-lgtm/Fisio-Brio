import type { ImageSlot, L } from "./types";

export interface TeamMember {
  slug: string;
  name: string;
  role: L<string>;
  /** [CONFIRMAR] Provisional bios (true to each role, nothing invented); final bios come from the client. Not marked in the text, patients read it. */
  bio: L<string>;
  /** Professional licence number (cédula). Optional, filled later. */
  cedula: string;
  founder?: boolean;
  photo: ImageSlot;
}

const photo = (slug: string, name: string, ready = false): ImageSlot => ({
  src: `/images/equipa/${slug}.jpg`,
  alt: { pt: `Fotografia de ${name}`, en: `Photo of ${name}` },
  ready,
});

/**
 * Only the clinic’s own staff are shown. Freelance professionals (paediatric
 * osteopathy, psychology, and others) asked not to be listed by name or photo.
 */
export const team: TeamMember[] = [
  {
    slug: "joana-mota",
    name: "Joana Mota",
    role: { pt: "Fundadora · Fisioterapeuta e Osteopata", en: "Founder · Physiotherapist and Osteopath" },
    bio: {
      pt: "Fundadora da Fisio Brio, é fisioterapeuta e osteopata. Acompanha pessoas com dor e limitações do movimento, combinando o exercício terapêutico com a terapia manual.",
      en: "Founder of Fisio Brio, she is a physiotherapist and osteopath. She works with people living with pain and movement limitations, combining therapeutic exercise with manual therapy.",
    },
    cedula: "3721",
    founder: true,
    photo: photo("joana-mota", "Joana Mota", true),
  },
  {
    slug: "daniela-moreira",
    name: "Daniela Moreira",
    role: { pt: "Fisioterapeuta", en: "Physiotherapist" },
    bio: {
      pt: "Fisioterapeuta na Fisio Brio. Avalia e trata alterações do movimento e da dor, com planos de tratamento ajustados a cada pessoa.",
      en: "Physiotherapist at Fisio Brio. She assesses and treats movement problems and pain, with treatment plans tailored to each person.",
    },
    cedula: "13414",
    photo: photo("daniela-moreira", "Daniela Moreira", true),
  },
];

export function getMember(slug: string) {
  return team.find((m) => m.slug === slug);
}

/** Initials for the photo placeholder ("Joana Mota" → "JM"). */
export function initials(name: string) {
  const parts = name.split(" ").filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}
