import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Amazon FBA UAE Blog | Seller Tips, Fees & Marketplace Guides",
  description:
    "Read practical Amazon FBA articles for UAE and KSA sellers covering fees, profit calculation, VAT, product research, pricing, PPC, logistics and marketplace growth.",
  alternates: { canonical: "https://www.fbacalculatoruae.com/blog" },
  openGraph: {
    title: "Amazon FBA UAE Blog | Seller Tips, Fees & Marketplace Guides",
    description:
      "Practical Amazon UAE and KSA seller guides: fees, profit, pricing, PPC and logistics.",
    url: "https://www.fbacalculatoruae.com/blog",
    siteName: "FBA Calculator UAE & KSA",
    images: [{ url: "/og-image-1200x630.png", width: 1200, height: 630, alt: "Amazon FBA UAE Blog" }],
    locale: "en_US",
    type: "website",
  },
};

// Articles keep their original published order: the latest article
// (#20) at the top, then descending to #1. Refreshing an article's
// updatedAt date (for example the January 2027 update) must not move
// it above newer articles. A future article not listed here appears
// on top with the new highest serial number; add its slug to the top
// of this list when publishing it.
const ARTICLE_ORDER = [
  "smart-starting-price-amazon-uae-ksa", // #20
  "amazon-uae-fees-december-2026-update", // #19
  "alexa-for-shopping-amazon-uae-ksa-sellers", // #18
  "amazon-uae-vat-corporate-tax-2026-guide", // #17
  "amazon-fba-vs-easy-ship-self-ship-uae", // #16
  "how-expats-can-open-amazon-uae-seller-account", // #15
  "how-to-start-amazon-ksa-2026", // #14
  "amazon-fba-fees-uae", // #13
  "amazon-uae-startup-budget-2026", // #12
  "how-to-start-amazon-uae-2026", // #11
  "how-to-optimize-listing-amazon-uae", // #10
  "how-to-send-products-amazon-warehouse", // #9
  "how-to-rank-product-amazon-uae", // #8
  "amazon-uae-price-strategy", // #7
  "how-to-find-winning-products-for-amazon-uae", // #6
  "amazon-uae-vs-noon-uae", // #5
  "how-to-find-supplier-for-amazon-uae", // #4
  "how-to-get-reviews-on-amazon-uae", // #3
  "how-to-run-ppc-amazon-uae", // #2
  "how-to-use-social-media-for-product-sell", // #1
];

const ORDER_INDEX = new Map(ARTICLE_ORDER.map((slug, index) => [slug, index]));

const SORTED_GUIDES = [...GUIDES].sort((a, b) => {
  const aIndex = ORDER_INDEX.get(a.slug);
  const bIndex = ORDER_INDEX.get(b.slug);
  if (aIndex === undefined && bIndex === undefined) return 0;
  if (aIndex === undefined) return -1;
  if (bIndex === undefined) return 1;
  return aIndex - bIndex;
});

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-neutral-500">
        <Link href="/" className="hover:text-orange-700">Home</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page" className="font-semibold text-neutral-800">Blog</span>
      </nav>
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Seller guides · UAE &amp; KSA</p>
        <h1 className="mt-2 text-[2rem] font-bold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
          Amazon FBA UAE Blog
        </h1>
        <p className="mx-auto mt-4 max-w-3xl text-base text-neutral-600 md:text-lg">
          Practical articles for Amazon UAE and KSA sellers covering FBA fees,
          profit calculation, product research, pricing, PPC, logistics and
          marketplace growth.
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-medium text-neutral-700">
          {["Fees checked Dec 2026", "Real AED / SAR examples", "Free calculator in every guide"].map((chip) => (
            <li key={chip} className="rounded-full border border-orange-200 bg-white px-3 py-1.5 shadow-sm">{chip}</li>
          ))}
        </ul>
      </div>

      <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
        {SORTED_GUIDES.map((guide, index) => (
          // Serial: latest article gets the highest number, oldest is #1.
          // (computed below as SORTED_GUIDES.length - index)
          <Link
            key={guide.slug}
            href={`/blog/${guide.slug}`}
            aria-label={`Read article: ${guide.title}`}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-orange-50">
              <Image
                src={guide.ogImage || guide.heroImage}
                alt=""
                width={800}
                height={450}
                quality={65}
                sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1280px) calc(50vw - 2rem), 400px"
                loading={index < 3 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="h-full w-full bg-orange-100 object-cover transition duration-300 group-hover:scale-[1.03]"
              />
              <span
                aria-label={`Article number ${SORTED_GUIDES.length - index} of ${SORTED_GUIDES.length}`}
                className="absolute left-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 text-xs font-bold text-white shadow-md shadow-orange-500/30"
              >
                #{SORTED_GUIDES.length - index}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
                  Amazon UAE &amp; KSA
                </span>
                {guide.updatedAt ? (
                  <span className="text-xs text-neutral-500">Updated {guide.updatedAt}</span>
                ) : null}
              </div>
              <h2 className="text-xl font-semibold leading-snug text-neutral-900 group-hover:text-orange-800">
                {guide.title}
              </h2>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
                {guide.excerpt}
              </p>
              <span className="mt-auto pt-5 text-sm font-bold text-orange-700">
                Read article <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-14 rounded-3xl border border-orange-200 bg-orange-50 p-6 text-center md:p-10">
        <h2 className="text-2xl font-bold text-neutral-900">Check your product profit before you buy stock</h2>
        <p className="mx-auto mt-3 max-w-2xl text-neutral-700">
          Free Amazon UAE &amp; KSA calculator with referral and FBA fees checked
          December 2026. Net profit, margin, ROI and Smart Starting Price in seconds.
        </p>
        <Link href="/calculator" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-orange-500 px-7 py-3.5 font-semibold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600">
          Use the free calculator
        </Link>
      </section>
    </main>
  );
}
