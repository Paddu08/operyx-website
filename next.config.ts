import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  output: "export",
  // `next build` uses .next/ and dist/. Dev needs its own folder or a build breaks the running dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : "dist",
  // Export /page/index.html so Apache serves direct loads and refreshes.
  trailingSlash: true,
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

