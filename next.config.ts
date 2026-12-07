import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Cache Components is off on purpose: every page is static content
  // (generateStaticParams + setRequestLocale), which is the path next-intl
  // documents and supports. Revisit if a page ever needs per-request data.
  cacheComponents: false,
  // Merged pages. 2026-12-04 (client): gallery, reviews and careers live on
  // the clinic page (/sobre); the FAQ page is gone (a short FAQ stays on the
  // home page); /equipa is a page again.
  async redirects() {
    const moved: [string, string][] = [
      ["/galeria", "/sobre#galeria"],
      ["/testemunhos", "/sobre#testemunhos"],
      ["/recrutamento", "/sobre#recrutamento"],
      ["/perguntas-frequentes", "/#perguntas"],
    ];
    return moved.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `/en${from}`, destination: to.startsWith("/#") ? `/en${to.slice(1)}` : `/en${to}`, permanent: true },
    ]);
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Every photo is served at quality 90 (client 2026-12-07: photos at maximum
    // quality). 90 is the only allowed value, so next/image's default of 75 is
    // coerced to it — no `quality` prop needed on each <Image>. Above 90 files
    // grow fast with no visible gain.
    qualities: [90],
    // Instagram posts and Google reviewers' photos (Phase 5 integrations).
    remotePatterns: [
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
