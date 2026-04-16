import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empty turbopack config satisfies the Turbopack/webpack conflict check
  // GLB files in /public are served as static assets — no custom loader needed
  turbopack: {},
};

export default nextConfig;
