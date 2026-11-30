import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
  },
  turbopack: {
    rules: {
      "*.css": {
        // Tailwind first, then viewport-unit fallbacks for older phones (loaders run last to first)
        loaders: ["./scripts/cq-fallback.cjs", "@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
