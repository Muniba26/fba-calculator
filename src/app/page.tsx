import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CalculatorPreview from "@/components/CalculatorPreview";
import HomeProductResearchSection from "@/components/HomeProductResearchSection";
import HomeFaqSection from "@/components/HomeFaqSection";

export const metadata: Metadata = {
  title: "Amazon FBA Calculator UAE 2026 | Free Profit & ROI Calculator",
  description:
    "Use our free Amazon FBA Calculator UAE to estimate Amazon.ae referral fees, FBA fees, profit margin and ROI in AED. Simple calculator for UAE and KSA sellers.",
  alternates: { canonical: "https://www.fbacalculatoruae.com" },
  openGraph: {
    title: "Amazon FBA Calculator UAE 2026 | Free Profit & ROI Calculator",
    description:
      "Free Amazon FBA profit calculator for UAE & KSA sellers: referral fees, FBA fees, net profit, margin, ROI and Smart Starting Price.",
    url: "https://www.fbacalculatoruae.com",
    siteName: "FBA Calculator UAE & KSA",
    images: [{ url: "/og-image-1200x630.png", width: 1200, height: 630, alt: "Amazon FBA Calculator UAE & KSA" }],
    locale: "en_US",
    type: "website",
  },
};
export default function HomePage() {
  return (
    <main className="px-4 sm:px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto w-full">
      {/* HERO */}
      <section className="hero-animated relative overflow-hidden mt-4 sm:mt-6 rounded-[1.75rem] sm:rounded-[2rem] border border-orange-100 px-5 py-8 sm:px-6 sm:py-10 md:px-12 md:py-14 shadow-sm">
        <span aria-hidden="true" className="hero-orb h-40 w-40 bg-orange-300/40 -top-10 -left-10" />
        <span aria-hidden="true" className="hero-orb h-24 w-24 bg-amber-300/50 top-1/3 right-[8%]" style={{ animationDelay: "-3s" }} />
        <span aria-hidden="true" className="hero-orb h-16 w-16 bg-orange-400/30 bottom-6 left-[42%]" style={{ animationDelay: "-6s" }} />
        <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-6">
          {/* TEXT */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-orange-200 px-3 py-1 text-xs font-semibold text-orange-700 shadow-sm">
              <span className="hero-badge-dot h-2 w-2 rounded-full bg-green-500" />
              Amazon fees updated 1 December 2026 · UAE &amp; KSA
            </span>
            <h1 className="mt-4 text-[2.05rem] leading-[1.08] sm:text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900">
              Amazon FBA profit calculator for <span className="hero-gradient-text">UAE &amp; KSA</span> sellers
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-gray-600 leading-relaxed">
              Calculate Amazon referral fees, FBA fulfillment fees, net
              profit, margin and ROI in seconds — before you buy inventory.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/calculator"
                className="inline-flex min-h-12 w-full items-center justify-center bg-orange-500 text-white font-semibold px-7 py-3.5 rounded-full shadow-md shadow-orange-500/25 hover:bg-orange-600 transition sm:w-auto"
              >
                Calculate FBA Profit Now
              </Link>

              <Link
                href="/product-hunting"
                className="inline-flex min-h-12 w-full items-center justify-center text-center bg-orange-100 text-orange-800 font-bold px-7 py-3.5 rounded-full border-2 border-orange-400 shadow-md shadow-orange-500/15 hover:bg-orange-200 hover:border-orange-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/20 transition sm:w-auto"
              >
                Find Winning Products
              </Link>
            </div>
            <Link
              href="/blog"
              className="mt-4 inline-flex min-h-11 items-center font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-800"
            >
              Read the Blog: Amazon UAE &amp; KSA Selling
            </Link>

            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-medium text-gray-700">
              {["Free · No signup", "AED + SAR", "Profit · Margin · ROI", "Fees checked Dec 2026"].map((chip) => (
                <li key={chip} className="rounded-full bg-white/80 border border-orange-100 px-3 py-1.5 shadow-sm">
                  {chip}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-500">
              Independent tool — not affiliated with Amazon. Always confirm
              final fees in Seller Central.
            </p>
          </div>

          {/* IMAGE */}
          <div className="flex justify-center lg:justify-start">
            <div className="hero-visual relative w-full max-w-[340px] md:max-w-[380px] lg:max-w-[420px] lg:-ml-10">
              <div className="absolute -inset-8 rounded-full bg-orange-300/30 blur-3xl"></div>

              <Image
  src="/hero-image.webp"
  alt="Amazon FBA profit calculator for UAE and KSA sellers — delivery boxes"
  width={600}
  height={600}
  priority
  fetchPriority="high"
  quality={70}
  sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 420px"
  className="hero-image-float relative w-full h-auto bg-transparent object-contain drop-shadow-2xl"
/>
            </div>
          </div>
        </div>

        {/* ANIMATED DEALS BAR */}
        <div className="relative mt-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-700">
            Trending product ideas — tap one to check its profit
          </p>
          <div className="deals-ticker">
            <div className="deals-ticker-track">
                <Link key={`deal-$0`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-40%</span>Wireless Earbuds · <span className="font-bold text-gray-900">AED 79</span></Link>
                <Link key={`deal-$1`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-35%</span>Smart Watch · <span className="font-bold text-gray-900">AED 129</span></Link>
                <Link key={`deal-$2`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Trending</span>Stanley-Style Bottle · <span className="font-bold text-gray-900">AED 65</span></Link>
                <Link key={`deal-$3`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Best Seller</span>Period Pads XL · 32 pcs · <span className="font-bold text-gray-900">AED 32</span></Link>
                <Link key={`deal-$4`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-25%</span>Gym Towel Set · <span className="font-bold text-gray-900">AED 45</span></Link>
                <Link key={`deal-$5`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Trending</span>Kids Water Bottle · <span className="font-bold text-gray-900">AED 39</span></Link>
                <Link key={`deal-$6`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-30%</span>Skincare Serum · <span className="font-bold text-gray-900">SAR 89</span></Link>
                <Link key={`deal-$7`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Hot Deal</span>Kitchen Organizer · <span className="font-bold text-gray-900">AED 55</span></Link>
                <Link key={`deal-$8`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-20%</span>Phone Stand · <span className="font-bold text-gray-900">SAR 49</span></Link>
                <Link key={`deal-$9`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Trending</span>Yoga Mat · <span className="font-bold text-gray-900">AED 89</span></Link>
                <Link key={`deal-copy-$0`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-40%</span>Wireless Earbuds · <span className="font-bold text-gray-900">AED 79</span></Link>
                <Link key={`deal-copy-$1`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-35%</span>Smart Watch · <span className="font-bold text-gray-900">AED 129</span></Link>
                <Link key={`deal-copy-$2`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Trending</span>Stanley-Style Bottle · <span className="font-bold text-gray-900">AED 65</span></Link>
                <Link key={`deal-copy-$3`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Best Seller</span>Period Pads XL · 32 pcs · <span className="font-bold text-gray-900">AED 32</span></Link>
                <Link key={`deal-copy-$4`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-25%</span>Gym Towel Set · <span className="font-bold text-gray-900">AED 45</span></Link>
                <Link key={`deal-copy-$5`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Trending</span>Kids Water Bottle · <span className="font-bold text-gray-900">AED 39</span></Link>
                <Link key={`deal-copy-$6`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-30%</span>Skincare Serum · <span className="font-bold text-gray-900">SAR 89</span></Link>
                <Link key={`deal-copy-$7`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Hot Deal</span>Kitchen Organizer · <span className="font-bold text-gray-900">AED 55</span></Link>
                <Link key={`deal-copy-$8`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">-20%</span>Phone Stand · <span className="font-bold text-gray-900">SAR 49</span></Link>
                <Link key={`deal-copy-$9`} href="/calculator" className="flex shrink-0 items-center gap-2 rounded-full bg-white border border-orange-100 min-h-11 px-4 py-2 text-sm font-medium text-gray-800 shadow-sm hover:border-orange-300 hover:text-orange-700 transition"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">Trending</span>Yoga Mat · <span className="font-bold text-gray-900">AED 89</span></Link>
            </div>
          </div>
        </div>
      </section>
      {/* CALCULATOR PREVIEW */}
      <CalculatorPreview />

      {/* HOOK SECTION */}
      <HomeProductResearchSection />

      <section aria-labelledby="how-we-check" className="mt-12 sm:mt-16">
        <h2 id="how-we-check" className="text-center text-2xl md:text-3xl font-bold text-gray-900">
          Built for UAE &amp; KSA sellers, checked against Amazon&apos;s own fee pages
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Fees checked 10 December 2026",
              text: "Referral and FBA tables checked against Amazon.ae and Amazon.sa official pricing pages, including the new UAE FBA column above AED 50.",
              href: "/blog/amazon-uae-fees-december-2026-update",
              cta: "See what changed",
            },
            {
              title: "Real profit, not just price minus cost",
              text: "Product cost, shipping to Amazon and PPC are included, so net profit, margin and ROI show what you really keep per unit.",
              href: "/calculator",
              cta: "Calculate your profit",
            },
            {
              title: "Smart Starting Price",
              text: "Market-entry, healthy-profit and premium prices from your own costs — start low to win space, then raise as reviews grow.",
              href: "/calculator",
              cta: "Try Smart Starting Price",
            },
          ].map((card) => (
            <article key={card.title} className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">{card.text}</p>
              <Link href={card.href} className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-orange-700 hover:text-orange-800">
                {card.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-gray-500">
          Independent tool — not affiliated with Amazon. Fees exclude VAT, storage
          and returns; always confirm final fees in Seller Central.
        </p>
      </section>

      <section aria-labelledby="product-hunting-home" className="mt-12 sm:mt-16 rounded-3xl border border-orange-100 bg-white p-6 sm:p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-700">New free tool</p>
        <h2 id="product-hunting-home" className="mt-2 text-2xl md:text-3xl font-bold text-gray-900">Product Hunting for Amazon UAE &amp; KSA</h2>
        <p className="mt-3 max-w-3xl text-gray-600 leading-relaxed">Not sure what to sell? Get ranked product ideas for the Gulf market that fit your budget, then analyze any product with honest scoring — Buy, Test Small or Avoid — before you buy stock. No fake sales data.</p>
        <Link href="/product-hunting" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-orange-500 px-7 py-3 font-semibold text-white shadow-md shadow-orange-500/25 hover:bg-orange-600 transition">Find my product idea</Link>
      </section>

      <HomeFaqSection />
      {/* HOMEPAGE SEO AUTHORITY SECTION */}
<section className="mt-12 sm:mt-16 rounded-3xl bg-white p-5 sm:p-6 md:p-10 shadow-sm border border-gray-100 space-y-8">
  <div>
    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
      Amazon FBA Calculator UAE & KSA for Real Seller Profit
    </h2>
    <p className="mt-4 text-gray-700 leading-7">
      Selling on Amazon UAE or Amazon Saudi Arabia is not only about finding a
      product and listing it online. Before you send stock to Amazon FBA, you
      need to understand your real selling cost, Amazon referral fee, fulfillment
      fee, product cost, shipping cost, VAT impact, advertising cost and final
      profit margin. This Amazon FBA calculator is made for UAE and KSA sellers
      who want to check profit before buying inventory.
    </p>
    <p className="mt-4 text-gray-700 leading-7">
      Many new sellers make the mistake of checking only the sale price and
      product cost. In reality, Amazon fees, delivery charges, storage fees,
      returns and PPC advertising can reduce profit very quickly. A product that
      looks profitable at first can become weak after all costs are added. That
      is why using an Amazon UAE profit calculator before launching a product is
      important.
    </p>
  </div>

  <div>
    <h2 className="text-2xl font-bold text-gray-900">
      How Amazon UAE FBA Fees Work
    </h2>
    <p className="mt-4 text-gray-700 leading-7">
      Amazon UAE sellers usually deal with two major types of fees. The first is
      the referral fee, which is a percentage Amazon charges from the selling
      price. The second is the FBA fulfillment fee, which depends on product
      size, weight and fulfillment method. Some products may also have storage
      costs, return costs or other selling expenses depending on the category and
      business model.
    </p>
    <p className="mt-4 text-gray-700 leading-7">
      For example, if you sell a product for AED 100, your real profit is not
      simply AED 100 minus product cost. You also need to subtract Amazon
      referral fee, FBA fee, shipping cost, packaging cost, VAT effect and any
      advertising spend. This is why calculating net profit, ROI and margin
      before ordering stock can protect you from bad product decisions.
    </p>
  </div>

  <div>
    <h2 className="text-2xl font-bold text-gray-900">
      How to Calculate Amazon Profit in UAE and Saudi Arabia
    </h2>
    <p className="mt-4 text-gray-700 leading-7">
      To calculate Amazon profit properly, start with your selling price. Then
      subtract your product cost, supplier shipping cost, Amazon referral fee,
      FBA fulfillment fee, packaging cost and expected advertising cost. The
      remaining amount is your estimated net profit. From that number, you can
      calculate your profit margin and ROI.
    </p>
    <p className="mt-4 text-gray-700 leading-7">
      Profit margin shows how much profit you keep from the selling price. ROI
      shows how much return you make compared with your investment. Both numbers
      are important. A product can have good margin but weak ROI, or good ROI but
      low total profit. Serious Amazon UAE and KSA sellers should check both
      before launching any product.
    </p>
  </div>

  <div>
    <h2 className="text-2xl font-bold text-gray-900">
      Amazon UAE vs Amazon KSA: Why Sellers Should Calculate Separately
    </h2>
    <p className="mt-4 text-gray-700 leading-7">
      Amazon UAE and Amazon Saudi Arabia are different marketplaces. Product
      demand, competition, delivery costs, customer behavior and category fees
      can be different in each country. A product that works well in UAE may not
      always give the same profit in KSA. This is why sellers should calculate
      UAE and Saudi profit separately before sending inventory.
    </p>
    <p className="mt-4 text-gray-700 leading-7">
      From practical selling experience, UAE can be easier for testing products
      because the market is smaller and faster to understand. KSA has bigger
      demand in many categories, but logistics, competition and pricing pressure
      can be different. Before expanding from UAE to Saudi Arabia, always compare
      landed cost, Amazon fees, expected selling price and advertising budget.
    </p>
  </div>

  <div>
    <h2 className="text-2xl font-bold text-gray-900">
      Common Mistakes New Amazon UAE Sellers Make
    </h2>
    <ul className="mt-4 list-disc pl-6 text-gray-700 leading-7 space-y-2">
      <li>Choosing products only because they look popular.</li>
      <li>Ignoring Amazon referral fees and FBA fulfillment fees.</li>
      <li>Not calculating PPC advertising cost before launch.</li>
      <li>Buying inventory before checking real net profit.</li>
      <li>Copying product ideas from competitors without checking demand.</li>
      <li>Forgetting return cost, storage cost and price competition.</li>
    </ul>
    <p className="mt-4 text-gray-700 leading-7">
      The safest approach is to calculate every product before ordering stock.
      Even a simple calculation can save you from losing money on slow-moving or
      low-margin products.
    </p>
  </div>

  <div>
    <h2 className="text-2xl font-bold text-gray-900">
      Why Use This Amazon FBA Calculator Before Selling?
    </h2>
    <p className="mt-4 text-gray-700 leading-7">
      This calculator is designed for sellers who want a quick estimate before
      making a product decision. It helps you understand whether a product has
      enough room for profit after Amazon fees and selling costs. It is useful
      for beginners starting on Amazon UAE, sellers comparing UAE and KSA
      marketplaces, and anyone checking product ideas before buying inventory.
    </p>
    <p className="mt-4 text-gray-700 leading-7">
      The calculator gives an estimate, not a final guaranteed result. Actual
      profit can change because of Amazon fee updates, promotion discounts,
      returns, exchange rates, VAT treatment, shipping cost and advertising
      performance. Always use the calculator as a planning tool and confirm final
      numbers inside your Amazon Seller Central account.
    </p>
  </div>
</section>
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Amazon FBA Profit Calculator UAE & Saudi",
      url: "https://www.fbacalculatoruae.com",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "Free Amazon FBA profit calculator for UAE and Saudi sellers. Calculate Amazon referral fees, fulfillment fees, and profit margins instantly.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "AED",
      },
    }),
  }}
  />
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Amazon FBA calculator UAE?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It helps UAE sellers calculate Amazon fees, profit and margins before selling.",
          },
        },
        {
          "@type": "Question",
          name: "Does this work for Saudi Arabia (KSA)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, this calculator supports both UAE and KSA marketplaces.",
          },
        },
        {
          "@type": "Question",
          name: "Is this calculator free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, it is completely free with no signup required.",
          },
        },
      ],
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
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.fbacalculatoruae.com",
        },
      ],
    }),
  }}
/>
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Amazon FBA Calculator UAE & KSA",
      url: "https://www.fbacalculatoruae.com/",
      description:
        "Free Amazon FBA calculator for UAE and KSA sellers. Calculate referral fees, fulfillment fees, profit and margins instantly.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        name: "FBA Calculator UAE",
        url: "https://www.fbacalculatoruae.com",
      },
      about: {
        "@type": "Thing",
        name: "Amazon FBA Calculator for UAE and KSA sellers",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.fbacalculatoruae.com/og-image-1200x630.png",
      },
    }),
  }}
/>
    </main>
  );
}