import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shared types/validation live in packages/shared as TypeScript source.
  transpilePackages: ["@aspiration/shared"],
};

export default nextConfig;
