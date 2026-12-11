import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Doxygen site lives in public/mbz; its relative links need the index.html URL.
  async redirects() {
    return [{ source: "/mbz", destination: "/mbz/index.html", permanent: false }];
  },
};

export default nextConfig;
