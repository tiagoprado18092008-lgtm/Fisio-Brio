/**
 * Home link preview (client 2026-12-11): the client's own banner logo
 * (public/brand/logo-banner.png, 4072×1202, transparent), centred on white, thin cyan bar.
 * Run: node scripts/og-home.mjs → public/og/inicio-banner.jpg (rename when it changes).
 */
import sharp from "sharp";

const W = 1200, H = 630, BAR = 10, LOGO_W = 1100;
const logo = await sharp("public/brand/logo-banner.png").trim().resize({ width: LOGO_W, kernel: "lanczos3" }).png().toBuffer();
const l = await sharp(logo).metadata();

await sharp({ create: { width: W, height: H, channels: 3, background: "#FFFFFF" } })
  .composite([
    { input: logo, left: Math.round((W - l.width) / 2), top: Math.round((H - BAR - l.height) / 2) },
    { input: { create: { width: W, height: BAR, channels: 3, background: "#00B4C2" } }, left: 0, top: H - BAR },
  ])
  .jpeg({ quality: 95, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toFile("public/og/inicio-banner.jpg");
console.log("ok", l.width, l.height);
