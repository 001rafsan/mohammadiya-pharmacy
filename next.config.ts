import type { NextConfig } from "next";

const config: NextConfig = {
  // Product pictures are already sized and compressed by scripts/pictures.mjs.
  images: { unoptimized: true },
  devIndicators: false,
};
export default config;
