import type { NextConfig } from "next";

const backendUrl = (
  process.env.SAFEMIGRATE_BACKEND_URL ||
  process.env.NEXT_PUBLIC_SAFEMIGRATE_API_URL ||
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: `${backendUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
