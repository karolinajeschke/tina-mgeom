import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Static export: `npm run build` writes plain HTML/CSS/JS to out/, deployable anywhere.
// trailingSlash false keeps project pages at /subpages/<slug>.html like the old site.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

// `next dev` serves public/admin/index.html only at its full path, so /admin is a 404 locally.
// This redirect exists only in dev: a static export has no redirects, and the live host
// (GitHub Pages) already serves /admin/index.html at /admin.
export default function config(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return nextConfig;
  return {
    ...nextConfig,
    async redirects() {
      return [{ source: "/admin", destination: "/admin/index.html", permanent: false }];
    },
  };
}
