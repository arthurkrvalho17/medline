import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/medline",
  images: { unoptimized: true },
};

export default nextConfig;
