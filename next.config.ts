import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
        port: "",
        pathname: "**/*",
      },
    ],
  },

  // Tell webpack not to bundle Prisma's native/wasm binaries
  // (they are loaded at runtime by the Node.js process, not by the bundler)
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : []),
        "@prisma/client",
        ".prisma/client",
      ];
    }
    return config;
  },
};

export default nextConfig;
