import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   turbopack: {
    // No options needed – just declaring an empty object disables Turbopack's non‑default features?
    // Actually, we need to set `enabled: false`:
    enabled: false,
  },
};

export default nextConfig;
