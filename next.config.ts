import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Projekt zmienił nazwę i slug (2026-07-31) — stary adres był już w sitemapie.
      {
        source: '/projekty/rejestracja-zawodow',
        destination: '/projekty/system-obslugi-zawodow',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
