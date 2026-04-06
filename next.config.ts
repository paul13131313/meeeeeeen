import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/meeeeeeen",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: "/meeeeeeen",
  },
};

export default nextConfig;
