import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About FBA Calculator UAE | Amazon Seller Profit Tool",
  description:
    "Learn about FBA Calculator UAE, a simple Amazon seller fee and profit estimation tool built for UAE and KSA marketplace sellers.",
};

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">About Us</h1>

        <Link
          href="/"
          className="px-4 py-2 rounded-full bg-orange-500 font-semibold text-white shadow-sm hover:bg-orange-600 transition"
        >
          Back to Home
        </Link>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4 text-slate-700 leading-relaxed">
  <p>
    FBA Calculator UAE is built to help Amazon sellers in the UAE and KSA quickly estimate selling fees,
    FBA charges, profit margin, and ROI before launching or pricing products.
  </p>

  <p>
    Our goal is to keep the calculator simple, fast, and useful for everyday Amazon sellers. The calculations
    are designed for estimation purposes only, and sellers should always verify final fees inside Amazon
    Seller Central before making business decisions.
  </p>

  <p>
    The content and tools on this website are maintained by the FBA Calculator UAE team and updated to support
    sellers who want clearer visibility on Amazon marketplace costs.
  </p>
</div>

      <section className="mt-6 grid gap-5 md:grid-cols-3">
        {[
          ["How fees are checked", "Referral and FBA fee tables are checked against Amazon.ae and Amazon.sa official pricing pages. Last full check: 10 December 2026, including the UAE FBA column above AED 50."],
          ["Independent tool", "FBA Calculator UAE is independent and not affiliated with Amazon. Estimates exclude VAT, storage and returns — confirm final fees in Seller Central."],
          ["Made for this region", "Built specifically for UAE (AED) and Saudi Arabia (SAR) sellers, with Smart Starting Price for market-entry, healthy-profit and premium pricing."],
        ].map(([title, text]) => (
          <article key={title} className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-gray-900">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </article>
        ))}
      </section>
      <p className="mt-6 text-center">
        <Link href="/calculator" className="inline-block rounded-full bg-orange-500 px-7 py-3.5 font-semibold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600">
          Use the free calculator
        </Link>
      </p>

    </main>
  );
}
