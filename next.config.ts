import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Strona to czyste pliki statyczne (folder out/), serwowane przez Cloudflare.
  // Przekierowania są w public/_redirects, bo eksport statyczny nie obsługuje redirects().
  output: 'export',
};

export default nextConfig;
