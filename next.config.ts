import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Old Ora Sempre paths, so existing links keep working after the domain moves.
  async redirects() {
    return [
      { source: "/face", destination: "/treatments", permanent: true },
      { source: "/package", destination: "/packages", permanent: true },
      { source: "/contat-us", destination: "/contact", permanent: true },
      { source: "/cancellation-no-showpolicy", destination: "/policies#cancellation", permanent: true },
      { source: "/latearrivalpolicy", destination: "/policies#late-arrivals", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
    ];
  },
};

export default nextConfig;
