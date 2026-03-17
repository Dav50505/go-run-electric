import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  turbopack: {
    root: "/Users/davidginzburg/personal/Projects/Go Run Electric",
  },
  async redirects() {
    return [
      {
        source: "/services-1",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/about-5",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact-9",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/services/index",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
