import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    optimizePackageImports: ["@solana/wallet-adapter-react-ui"],
  },
};

export default nextConfig;
