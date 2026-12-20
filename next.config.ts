import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const apiUrl = process.env.API_URL;
    return apiUrl
      ? [{ source: "/crs/:path*", destination: `${apiUrl}/:path*` }]
      : [];
  },
};

export default nextConfig;
