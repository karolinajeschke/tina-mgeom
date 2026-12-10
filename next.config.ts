import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to out/, deployable anywhere.
// trailingSlash false keeps project pages at /subpages/<slug>.html like the old site.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
