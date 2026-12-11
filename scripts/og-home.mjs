/**
 * Home link preview (client 2026-12-11): the full clinic logo, sharp, sized to fill the
 * centred 630×630 square WhatsApp crops its small preview to (so nothing is cut).
 * Light shell ground, thin cyan bar. Run: node scripts/og-home.mjs → public/og/inicio-logo.jpg
 * (rename the file when it changes: WhatsApp caches previews by URL).
 */
import sharp from "sharp";

const W = 1200, H = 630, BAR = 10;
const logo = await sharp("public/brand/logo-xl.png").trim().resize({ width: 600 }).toBuffer();
const l = await sharp(logo).metadata();

await sharp({ create: { width: W, height: H, channels: 3, background: "#F4F9F9" } })
  .composite([
    { input: logo, left: Math.round((W - l.width) / 2), top: Math.round((H - BAR - l.height) / 2) },
    { input: { create: { width: W, height: BAR, channels: 3, background: "#00B4C2" } }, left: 0, top: H - BAR },
  ])
  .jpeg({ quality: 92, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toFile("public/og/inicio-logo.jpg");
console.log("public/og/inicio-logo.jpg");
