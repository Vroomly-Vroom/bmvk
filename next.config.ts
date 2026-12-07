import type { NextConfig } from "next";

// Set BASE_PATH=/bmvk when serving from vroomly-vroom.github.io/bmvk/.
// Leave it empty when the site has its own (sub)domain.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
