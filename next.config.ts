import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.bbci.co.uk" },
      { protocol: "https", hostname: "**.theguardian.com" },
      { protocol: "https", hostname: "**.skysports.com" },
      { protocol: "https", hostname: "**.espn.com" },
      { protocol: "https", hostname: "**.eurosport.com" },
      { protocol: "https", hostname: "**.thesportsdb.com" },
    ],
  },
  experimental: {
    serverActions: {
      allowedOrigins: ["sportbox.info", "localhost:3000"],
    },
  },
}

export default nextConfig
