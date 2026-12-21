import type { NextConfig } from "next";

/**
 * This is a content site, so it is fully statically generated.
 * (Cache Components / partial prefetching from the starter template are not
 * needed and are left off to keep the build simple and predictable.)
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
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

export default nextConfig;
