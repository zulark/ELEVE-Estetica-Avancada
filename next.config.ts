import type { NextConfig } from "next";

const basePath = "/ELEVE-Estetica-Avancada";

const nextConfig: NextConfig = {
  /* config options here */

  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  experimental: {
    agentFeedback: true,
  },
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
