import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/professional-german",
        destination: "/professional-german/technical-german",
        permanent: true,
      },
      {
        source: "/de/deutsch-fuer-den-beruf",
        destination: "/de/deutsch-fuer-den-beruf/technisches-deutsch",
        permanent: true,
      },
      {
        source: "/for-companies",
        destination: "https://nalex.net/#unternehmen",
        permanent: true,
      },
    ];
  },
  // Keep dev assets out of the production build directory so a running
  // development server cannot serve stale or missing production assets.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};
export default nextConfig;
