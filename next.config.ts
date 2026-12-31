import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // English lives at "/" (served from the internal /en segment); Uzbek at "/uz".
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/work/:slug", destination: "/work/:slug", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/work/:slug", destination: "/en/work/:slug" },
      { source: "/kalit", destination: "/en/kalit" },
    ];
  },
};

export default nextConfig;
