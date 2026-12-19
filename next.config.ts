import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Cap generated widths at what the layout actually displays
    // (hero ~420px, blog cards ~400px, article hero ~820px, x2 retina).
    // Previously srcsets went to 1536w for ~400px cards, so phones and
    // desktops downloaded far larger images than shown.
    deviceSizes: [360, 480, 640, 800, 1080],
    imageSizes: [64, 96, 128, 256, 384],
    qualities: [60, 65, 70, 75],
    // Optimised variants are immutable per source image; cache them
    // for 31 days so repeat visits never wait on re-optimisation.
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      // Blog is the single home for articles (SEO consolidation).
      // Old /guides URLs permanently redirect to their /blog twins.
      { source: "/guides", destination: "/blog", permanent: true },
      { source: "/guides/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/articles", destination: "/blog", permanent: true },
      // Thin duplicate landing pages redirect to the full blog article.
      {
        source: "/product-research/:slug",
        destination: "/blog/how-to-find-winning-products-for-amazon-uae",
        permanent: true,
      },
      {
        source: "/start-selling/:slug",
        destination: "/blog/how-to-start-amazon-uae-2026",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
