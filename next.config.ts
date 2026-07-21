import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" }, // sementara izinkan semua host gambar produk (dummy)
    ],
  },
};

export default nextConfig;
