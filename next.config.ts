import type { NextConfig } from "next";

// Tamamen statik çıktı: `npm run build` sonrası `out/` klasörü herhangi bir
// hostinge (Vercel, Netlify, cPanel, S3...) doğrudan yüklenebilir.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
