import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shared types/validation live in packages/shared as TypeScript source.
  transpilePackages: ["@aspiration/shared"],
  images: {
    // 85 keeps the photos as crisp as on the approved design.
    qualities: [75, 85],
  },
};

export default nextConfig;
