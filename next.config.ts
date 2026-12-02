import type { NextConfig } from "next";

const flightguardHostedApi = "https://flightguard-ai-api.onrender.com";
const flightguardHostedWeb = "https://flightguard-ai-enterprise.onrender.com";
const useHostedProxy = process.env.NEXT_PUBLIC_API_URL === flightguardHostedApi;

const nextConfig: NextConfig = {
  ...(useHostedProxy ? {
    env: {
      NEXT_PUBLIC_API_URL: flightguardHostedWeb,
      FLIGHTGUARD_SERVER_API_URL: flightguardHostedApi,
    },
    async rewrites() {
      return [{
        source: "/api/:path*",
        destination: flightguardHostedApi + "/api/:path*",
      }];
    },
  } : {}),
  /* config options here */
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
};

export default nextConfig;
