/**
 * Share images (Open Graph) for WhatsApp, Facebook, LinkedIn and X:
 * one 1200×630 JPEG per page in public/og/, from the clinic's own photos.
 *
 *   node scripts/og-images.mjs
 *
 * Photo cards: the photo full-bleed, the logo on a white card in one corner,
 * a thin cyan bar along the bottom. Brand card (no photo — home physiotherapy,
 * whose page has no photos, and the legal pages): the logo centred on shell.
 * The subject stays in the middle third, because WhatsApp's small preview is a
 * centred square crop. Files stay small (WhatsApp skips heavy images).
 * When a file's content changes, give it a new name (caches key on the URL).
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const W = 1200;
const H = 630;
const BAR = 10;
const CYAN = "#00B4C2";
const SHELL = "#F4F9F9";
const OUT = "public/og";
const LOGO = "public/brand/logo.png";

/** name → source photo; y = vertical crop (0 top … 1 bottom); corner of the logo card. */
const cards = [
  { name: "inicio", src: "public/images/servicos/rpg.jpg", y: 0.5, corner: "left" },
  { name: "servicos", src: "public/images/clinica/ginasio.jpg", y: 0.55, corner: "left" },
  { name: "fisioterapia", src: "public/images/servicos/fisioterapia.jpg", y: 0.5, corner: "right" },
  { name: "rpg", src: "public/images/detalhe/rpg.jpg", y: 0.45, corner: "left" },
  { name: "osteopatia-maos", src: "public/images/servicos/osteopatia-maos.jpg", y: 0.5, corner: "left" },
  { name: "osteopatia-pediatrica", src: "public/images/servicos/osteopatia-pediatrica.jpg", y: 0.7, corner: "left" },
  { name: "pilates-clinico-v2", src: "public/images/servicos/hero-pilates-v2.jpg", y: 0.2, corner: "left" },
  { name: "psicologia-consulta", src: "public/images/servicos/psicologia-consulta.jpg", y: 0.5, corner: "right" },
  { name: "musculo-esqueletica-v2", src: "public/images/servicos/mobilizacao.jpg", y: 0.5, corner: "left" },
  { name: "desportiva", src: "public/images/clinica/elasticos.jpg", y: 0.45, corner: "left" },
  { name: "pos-operatoria-exercicio", src: "public/images/detalhe/pilates.jpg", y: 0.55, corner: "right" },
  { name: "neurologica", src: "public/images/clinica/sala-exercicio.jpg", y: 0.5, corner: "left" },
  { name: "equipamentos", src: "public/images/clinica/sala-equipamento.jpg", y: 0.55, corner: "left" },
  { name: "equipa-v2", src: "public/images/clinica/equipa-v2.jpg", y: 0.2, corner: "left" },
  { name: "clinica", src: "public/images/clinica/espaco.jpg", y: 0.55, corner: "left" },
  { name: "contactos", src: "public/images/clinica/fachada-frente.jpg", y: 0.5, corner: "right" },
];

const bar = () => ({
  input: Buffer.from(`<svg width="${W}" height="${BAR}"><rect width="${W}" height="${BAR}" fill="${CYAN}"/></svg>`),
  left: 0,
  top: H - BAR,
});

async function logoAt(width) {
  return sharp(LOGO).resize({ width }).png().toBuffer({ resolveWithObject: true });
}

async function photoCard({ name, src, y, corner }) {
  const meta = await sharp(src).metadata();
  const scaledH = Math.round((meta.height * W) / meta.width);
  const top = Math.round((scaledH - H) * y);
  const photo = await sharp(src).resize({ width: W }).extract({ left: 0, top, width: W, height: H }).toBuffer();

  const { data: logo, info } = await logoAt(250);
  const padX = 28;
  const padY = 22;
  const cw = info.width + padX * 2;
  const ch = info.height + padY * 2;
  const m = 40;
  const x = corner === "right" ? W - cw - m : m;
  const yCard = H - BAR - ch - m;
  const card = Buffer.from(
    `<svg width="${cw + 40}" height="${ch + 40}"><defs><filter id="s" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#0B0F10" flood-opacity="0.22"/></filter></defs><rect x="20" y="14" width="${cw}" height="${ch}" rx="20" fill="#fff" filter="url(#s)"/></svg>`,
  );

  await sharp(photo)
    .composite([
      { input: card, left: x - 20, top: yCard - 14 },
      { input: logo, left: x + padX, top: yCard + padY },
      bar(),
    ])
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(`${OUT}/${name}.jpg`);
}

async function brandCard(name) {
  const { data: logo, info } = await logoAt(760);
  await sharp({ create: { width: W, height: H, channels: 3, background: SHELL } })
    .composite([{ input: logo, left: Math.round((W - info.width) / 2), top: Math.round((H - BAR - info.height) / 2) }, bar()])
    .jpeg({ quality: 85, mozjpeg: true, progressive: true })
    .toFile(`${OUT}/${name}.jpg`);
}

await mkdir(OUT, { recursive: true });
for (const c of cards) await photoCard(c);
await brandCard("marca");
console.log(`${cards.length + 1} share images in ${OUT}/`);
