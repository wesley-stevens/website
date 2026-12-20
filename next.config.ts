import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // 404 page for the whole app (src/app/global-not-found.tsx), needed because the
  // site and the /keystatic editor use separate root layouts.
  experimental: { globalNotFound: true },
  images: {
    // Serve AVIF (sharper at the same file size) with WebP as the fallback.
    formats: ["image/avif", "image/webp"],
    // Allowed quality levels: 75 is Next's default, 90 is used for photos
    // where detail matters (banners, project cards, project page images).
    qualities: [75, 90],
  },
  // The resume was renamed so browsers save it as WesleyStevens_resume.pdf; keep
  // old links to /resume.pdf working.
  async redirects() {
    return [{ source: "/resume.pdf", destination: "/WesleyStevens_resume.pdf", permanent: false }];
  },
  // Ten Minutes Back, the daily history lessons in public/tenminutesback/. It's a
  // self-contained static page: serve its index.html at /tenminutesback.
  async rewrites() {
    return [
      { source: "/tenminutesback", destination: "/tenminutesback/index.html" },
      // World Weekly and Science Weekly, the Sunday issues in public/news/.
      { source: "/news", destination: "/news/index.html" },
    ];
  },
  // Keep Ten Minutes Back and the news pages out of search engines. Nothing on the
  // site links to them, so the only way in is typing the URL.
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }];
    return [
      { source: "/tenminutesback", headers: noindex },
      { source: "/tenminutesback/:path*", headers: noindex },
      { source: "/news", headers: noindex },
      { source: "/news/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
