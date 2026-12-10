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
];


export default function HomeProductResearchSection() {
  return (
    <section className="mt-1 rounded-[28px] border border-neutral-200  p-8 md:p-10">
      <p className="text-2xl font-semibold text-neutral-900 mb-8">
        New to Amazon FBA? Start here.
      </p>

      <h2 className="text-3xl font-bold text-neutral-900 mb-3">
        Popular Amazon Product Research Blog Articles
      </h2>

      <p className="text-neutral-700 mb-8 max-w-4xl text-base md:text-lg">
        Learn how to find profitable products for Amazon UAE using real demand,
        competition analysis, and profit calculations.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {researchPages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="block rounded-2xl border border-neutral-200 p-6 hover:shadow-md transition bg-white"
          >
            <h3 className="text-2xl font-semibold text-neutral-900 mb-4 leading-snug">
              {page.title}
            </h3>
            <p className="text-neutral-700 text-lg leading-8">
              {page.description}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-col items-start gap-4">
        <p className="text-neutral-700 text-base md:text-lg max-w-3xl">
          A simple path that saves beginners from common mistakes — check profit first, then learn, then decide.
        </p>

        <Link
          href="/blog"
          className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 text-white font-semibold hover:opacity-90 transition"
        >
          View All Blog Articles
        </Link>
      </div>
    </section>
  );
}