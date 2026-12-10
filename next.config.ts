import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
