/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: ["*"],
      bodySizeLimit: "12mb",
    },
  },
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;


