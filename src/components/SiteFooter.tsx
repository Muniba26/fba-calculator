"use client";

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-[#232f3e] text-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        {/* Left side */}
        <div>
  <p className="text-sm text-white font-semibold">
    © {new Date().getFullYear()}{" "}FBA Calculator UAE. All rights reserved.
  </p>
  <p className="mt-1 text-sm text-gray-300">
    Tools and blog articles for Amazon sellers in the UAE and Saudi Arabia.
  </p>
  <p className="mt-2 text-xs text-gray-400 max-w-md">
    Independent tool — not affiliated with Amazon. Fee estimates only;
    always confirm final fees in Seller Central.
  </p>
</div>

        {/* Right side links – SAME style as TopBar */}
        <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-100 font-semibold">
          <Link
            href="/about"
            className="hover:bg-white/10 hover:text-orange-300 px-3 py-1.5 rounded-full transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="hover:bg-white/10 hover:text-orange-300 px-3 py-1.5 rounded-full transition"
          >
            Contact
          </Link>
          <Link
            href="/privacy"
            className="hover:bg-white/10 hover:text-orange-300 px-3 py-1.5 rounded-full transition"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:bg-white/10 hover:text-orange-300 px-3 py-1.5 rounded-full transition"
          >
            Terms
          </Link>
        </nav>

      </div>
    </footer>
  );
}
