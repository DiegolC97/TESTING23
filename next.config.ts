import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* ------------------------------------------------------------------ */
  /*  General                                                             */
  /* ------------------------------------------------------------------ */
  reactStrictMode: true,

  /* ------------------------------------------------------------------ */
  /*  Images                                                              */
  /* ------------------------------------------------------------------ */
  images: {
    // Add external domains here when needed:
    // remotePatterns: [
    //   { protocol: "https", hostname: "example.com" },
    // ],
  },

  /* ------------------------------------------------------------------ */
  /*  Logging                                                             */
  /* ------------------------------------------------------------------ */
  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV === "development",
    },
  },
};

export default nextConfig;
