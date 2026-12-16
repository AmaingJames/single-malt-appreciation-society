import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the pages are built into out/ and served by the Cloudflare Worker (worker/index.ts).
  output: "export",
  images: { unoptimized: true },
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
