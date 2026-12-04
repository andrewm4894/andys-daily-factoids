import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Jest test files are not type-checked during the build.
  typescript: { tsconfigPath: "tsconfig.build.json" },
};

export default nextConfig;
