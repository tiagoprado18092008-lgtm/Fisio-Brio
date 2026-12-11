import type { L } from "./types";

/*
 * Share images (og:image) — what WhatsApp, Facebook, LinkedIn and X show above
 * a shared link. 1200×630 JPEGs in /public/og/, made from the clinic's own
 * photos by `node scripts/og-images.mjs` (photo + logo card + cyan bar; the
 * subject kept central because WhatsApp's small preview is a centred square).
 * One per page, never the same photo twice. Pages not listed (legal pages)
 * and home physiotherapy, whose page has no photos, use the brand card.
 * When an image changes, give the file a new name: WhatsApp and Facebook cache
 * previews by URL.
 */

export interface ShareImage {
  src: string;
  alt: L<string>;
}

const img = (src: string, pt: string, en: string): ShareImage => ({ src, alt: { pt, en } });

/** The brand card: logo on the light ground, no photo. */
export const brandShareImage = img(
  "/og/marca.jpg",
  "Logótipo da Fisio Brio — fisioterapia, saúde, bem-estar",
  "Fisio Brio logo — physiotherapy, health, wellbeing",
);

/** Share image by page path (as in `pageMetadata`'s `path`). */
export const shareImages: Record<string, ShareImage> = {
  "/": img(
    "/og/inicio-logo.jpg", // client 2026-12-11: whole logo inside the square WhatsApp crops (scripts/og-home.mjs)
    "Logótipo da Fisio Brio: fisioterapia, saúde, bem-estar",
    "The Fisio Brio logo: physiotherapy, health, wellbeing",
  ),
  "/servicos": img("/og/servicos.jpg", "Sala de exercício da Fisio Brio, com bolas e espaldar", "The Fisio Brio exercise room, with balls and wall bars"),
  "/fisioterapia": img("/og/fisioterapia.jpg", "Fisioterapia com ultrassom na coxa", "Physiotherapy with ultrasound on the thigh"),
  "/rpg": img("/og/rpg.jpg", "Fisioterapeuta a avaliar a postura da coluna de um paciente", "A physiotherapist assessing a patient's spinal posture"),
  "/osteopatia": img("/og/osteopatia-maos.jpg", "Osteopatia: mãos sob a cabeça de um paciente deitado", "Osteopathy: hands under the head of a patient lying down"),
  "/osteopatia-pediatrica": img("/og/osteopatia-pediatrica.jpg", "Osteopatia pediátrica suave num bebé", "Gentle paediatric osteopathy with a baby"),
  "/fisioterapia-ao-domicilio": brandShareImage,
  "/pilates-clinico": img(
    "/og/pilates-clinico-v2.jpg",
    "Fisioterapeuta a orientar um agachamento no pilates clínico",
    "A physiotherapist guiding a squat in clinical pilates",
  ),
  "/psicologia": img("/og/psicologia-consulta.jpg", "Consulta de psicologia na Fisio Brio", "A psychology appointment at Fisio Brio"),
  "/fisioterapia/musculo-esqueletica": img(
    "/og/musculo-esqueletica-v2.jpg",
    "Fisioterapeuta a tratar o ombro e o pescoço de um paciente",
    "A physiotherapist treating a patient's shoulder and neck",
  ),
  "/fisioterapia/desportiva": img(
    "/og/desportiva.jpg",
    "Elásticos, rolos e espaldar para o regresso ao treino",
    "Resistance bands, foam rollers and wall bars for returning to training",
  ),
  "/fisioterapia/neurologica": img("/og/neurologica.jpg", "Sala de exercício da Fisio Brio, ampla e luminosa", "The spacious, bright Fisio Brio exercise room"),
  "/fisioterapia/pos-operatoria": img("/og/pos-operatoria-exercicio.jpg", "Exercício orientado pela fisioterapeuta na recuperação", "An exercise guided by the physiotherapist during recovery"),
  "/fisioterapia/equipamentos": img(
    "/og/equipamentos.jpg",
    "Sala de terapias da Fisio Brio com os equipamentos",
    "The Fisio Brio therapy room and its equipment",
  ),
  "/equipa": img("/og/equipa-v2.jpg", "Joana Mota e Daniela Moreira, a equipa da Fisio Brio", "Joana Mota and Daniela Moreira, the Fisio Brio team"),
  "/sobre": img("/og/clinica.jpg", "Interior da Fisio Brio, em Oldrões, Penafiel", "Inside Fisio Brio in Oldrões, Penafiel"),
  "/contactos": img("/og/contactos.jpg", "Entrada da Fisio Brio, em Oldrões, Penafiel", "The Fisio Brio entrance in Oldrões, Penafiel"),
};
