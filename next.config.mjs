
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "access.wakeupsolution.in",
        port: "",
        pathname: "/api/public/media/**",
      },
    ],
  },
};

export default nextConfig;
