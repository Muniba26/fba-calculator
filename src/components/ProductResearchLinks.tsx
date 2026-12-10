import Link from "next/link";

const researchPages = [
  {
    title: "How to Find Winning Products for Amazon UAE",
    href: "/blog/how-to-find-winning-products-for-amazon-uae",
    description:
      "Practical rules to identify profitable Amazon products before investing.",
  },
  {
    title: "How to Find a Supplier for Amazon UAE",
    href: "/blog/how-to-find-supplier-for-amazon-uae",
    description:
      "Find reliable suppliers with Alibaba sourcing, negotiation and quality checks.",
  },
  {
    title: "Amazon UAE Price Strategy",
    href: "/blog/amazon-uae-price-strategy",
    description:
      "Build a profitable pricing strategy that survives Amazon fees and competition.",
  },
  {
    title: "Amazon FBA Fees UAE (2026)",
    href: "/blog/amazon-fba-fees-uae",
    description:
      "Complete breakdown of referral, fulfillment, storage and hidden costs.",
  },
  {
    title: "How to Run PPC on Amazon UAE",
    href: "/blog/how-to-run-ppc-amazon-uae",
    description:
      "Run Amazon PPC campaigns in UAE to increase visibility, traffic and sales.",
  },
  {
    title: "Amazon UAE Startup Budget 2026",
    href: "/blog/amazon-uae-startup-budget-2026",
    description:
      "Realistic startup costs, inventory, PPC, hidden expenses and profit planning.",
  },
];


export default function ProductResearchLinks() {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">
        Product Research Blog Articles for Amazon UAE
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {researchPages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="block rounded-2xl border border-neutral-200 p-6 hover:shadow-md transition"
          >
            <h3 className="text-xl font-semibold text-neutral-900 mb-4 leading-snug">
              {page.title}
            </h3>
            <p className="text-neutral-700 leading-7">
              {page.description}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start gap-4">
        <p className="text-neutral-700 max-w-2xl">
          A simple path that saves beginners from common mistakes — check profit first, then learn, then decide.
        </p>

        <Link
          href="/blog"
          className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-white font-semibold hover:opacity-90 transition"
        >
          Browse Blog
        </Link>
      </div>
    </section>
  );
}