import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";

const BASE = "https://www.fbacalculatoruae.com";

const FEE_CATEGORIES = [
  "electronics",
  "books",
  "fashion",
  "beauty",
  "toys",
  "home",
  "kitchen",
  "baby",
  "pet",
  "sports",
  "office",
  "tools",
  "grocery",
  "personal-care",
  "automotive",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/calculator",
    "/product-hunting",
    "/blog",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));

  // Blog is the single home for articles; every article is listed once.
  const blogArticles = GUIDES.map((guide) => ({
    url: `${BASE}/blog/${guide.slug}`,
    lastModified: new Date(),
  }));

  const feePages = FEE_CATEGORIES.map((category) => ({
    url: `${BASE}/fees/${category}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...blogArticles, ...feePages];
}
