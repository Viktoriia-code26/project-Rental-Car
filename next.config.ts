// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { NextConfig } from "next";


const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ac.goit.global",
      },
    ],
  },
};

module.exports = nextConfig;