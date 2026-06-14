import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/medline",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: "/medline",
  },
};

export default nextConfig;
