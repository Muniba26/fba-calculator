import type { Metadata } from "next";
import Link from "next/link";
import ProductHunting from "@/components/ProductHunting";

export const metadata: Metadata = {
  title: "Product Hunting Tool for Amazon UAE & KSA | Opportunity Finder & Analyzer",
  description:
    "Free product hunting tool for Amazon.ae and Amazon.sa sellers: ranked product ideas for the Gulf market and an honest product analyzer with real fee maths, score and Buy / Test Small / Avoid verdict.",
  alternates: { canonical: "https://www.fbacalculatoruae.com/product-hunting" },
  openGraph: {
    title: "Product Hunting for Amazon UAE & KSA Sellers",
    description:
      "Find product ideas that fit your budget, then analyze any product with honest scoring and UAE/KSA fee maths. No fake sales data.",
    url: "https://www.fbacalculatoruae.com/product-hunting",
    siteName: "FBA Calculator UAE & KSA",
    images: [{ url: "/og-image-1200x630.png", width: 1200, height: 630, alt: "Product Hunting Tool UAE & KSA" }],
    locale: "en_US",
    type: "website",
  },
};

const FAQS = [
  {
    q: "Is this product hunting tool free?",
    a: "Yes. The Opportunity Finder and Product Analyzer are completely free, with no signup, for Amazon UAE and Saudi Arabia sellers.",
  },
  {
    q: "Are the sales estimates official Amazon data?",
    a: "No. Amazon does not publish exact sales for other sellers' products. The BSR sales range here is a rough estimate to guide decisions, clearly labelled as an estimate. Profit, margin and ROI use the same checked UAE/KSA fee tables as our calculator.",
  },
  {
    q: "How is this different from Jungle Scout or SellerApp?",
    a: "Those tools estimate sales from public listing data like price, reviews and Best Sellers Rank, plus models trained on seller data. Their sales numbers are also estimates, and UAE/KSA coverage is thinner than the USA. This tool is built only for the Gulf market: regional product ideas, honest scoring with visible reasons, and exact fee maths before you buy stock.",
  },
  {
    q: "What score means a product is worth testing?",
    a: "As a guide: 70+ means buy and test with confidence, 50–69 means test small with a limited first order, and below 50 means avoid for now unless you can improve cost, price or differentiation. Always validate with samples and live listings.",
  },
];

export default function ProductHuntingPage() {
  return (
    <main className="min-h-screen bg-[#fff7ed]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
          <Link href="/" className="hover:text-orange-700">Home</Link> / <span className="font-semibold text-gray-800">Product Hunting</span>
        </nav>

        <header className="mt-6 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Free tool · Amazon UAE &amp; KSA</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Product Hunting for Amazon <span className="text-orange-600">UAE &amp; KSA</span> sellers
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            Find product ideas that fit your budget and the Gulf market — heat, Ramadan &amp; Eid,
            back-to-school, travel and expat living — then analyze any product before you buy stock.
          </p>
          <p className="mt-4 rounded-2xl border border-orange-200 bg-white px-4 py-3 text-sm leading-6 text-gray-700">
            <strong className="text-gray-900">Honest promise:</strong> estimates here are guidance, not official
            Amazon sales data. Amazon does not publish exact sales for other sellers, so any tool claiming
            exact numbers is guessing. We show our scoring reasons openly and use checked UAE/KSA fee tables
            for profit maths.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2 text-sm font-medium text-gray-700">
            {["Free · No signup", "28 Gulf product ideas", "Buy / Test Small / Avoid", "Fees checked Dec 2026"].map((chip) => (
              <li key={chip} className="rounded-full border border-orange-100 bg-white px-3 py-1.5 shadow-sm">{chip}</li>
            ))}
          </ul>
        </header>

        <div className="mt-10">
          <ProductHunting />
        </div>

        <section className="mt-12 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm sm:mt-16 sm:p-8 md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">How product hunting tools really get their data</h2>
          <div className="mt-4 space-y-4 leading-7 text-gray-700">
            <p>
              Tools like Jungle Scout and SellerApp combine <strong>public Amazon data</strong> — price, reviews,
              rating, Best Sellers Rank and category — with <strong>sales estimate models</strong> trained on data
              from sellers who connect their accounts and browser-extension users. The public numbers are real;
              the monthly sales and keyword volumes are educated estimates, and they can be wrong, especially
              in smaller marketplaces like UAE and KSA.
            </p>
            <p>
              This tool takes the honest route for the Gulf: curated regional ideas with transparent scoring,
              an analyzer that uses the public numbers <em>you</em> can see on a listing, and profit maths from
              the same fee tables as our{" "}
              <Link href="/calculator" className="font-bold text-orange-700 underline">FBA profit calculator</Link>.
              No scraping, no invented sales, no fake precision.
            </p>
            <p>
              It is built from practical selling experience in this region — by a UAE seller who built a brand
              on Amazon.ae and Noon.ae over almost four years, choosing products without a mentor. The lesson
              behind every score here: demand, margin after fees, competition you can actually beat, and
              validation with samples before big stock.
            </p>
          </div>

          <h2 className="mt-10 text-2xl font-bold text-gray-900">Keep learning before you order</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              ["/blog/how-to-find-winning-products-for-amazon-uae", "How to find winning products for Amazon UAE"],
              ["/blog/amazon-uae-startup-budget-2026", "Amazon UAE startup budget guide"],
              ["/blog/how-to-find-supplier-for-amazon-uae", "How to find a supplier for Amazon UAE"],
              ["/blog/amazon-uae-price-strategy", "Amazon UAE price strategy"],
              ["/blog/amazon-uae-fees-december-2026-update", "Amazon UAE fees December 2026 update"],
              ["/calculator", "FBA profit calculator — check exact profit"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center font-bold text-orange-700 hover:text-orange-800">
                  {label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-bold text-gray-900">Frequently asked questions</h2>
          <div className="mt-5 space-y-6">
            {FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                <p className="mt-1.5 leading-7 text-gray-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Product Hunting Tool for Amazon UAE & KSA",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: "https://www.fbacalculatoruae.com/product-hunting",
            description:
              "Free product opportunity finder and product analyzer for Amazon.ae and Amazon.sa sellers with honest scoring and checked fee maths.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "AED" },
            provider: { "@type": "Organization", name: "FBA Calculator UAE", url: "https://www.fbacalculatoruae.com" },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.fbacalculatoruae.com" },
              { "@type": "ListItem", position: 2, name: "Product Hunting", item: "https://www.fbacalculatoruae.com/product-hunting" },
            ],
          }),
        }}
      />
    </main>
  );
}
