"use client";

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-white border-t border-orange-100 text-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        {/* Left side */}
        <div>
  <p className="text-sm text-gray-900 font-semibold">
    © {new Date().getFullYear()}{" "}FBA Calculator UAE. All rights reserved.
  </p>
  <p className="mt-1 text-sm text-gray-600">
    Tools and blog articles for Amazon sellers in the UAE and Saudi Arabia.
  </p>
  <p className="mt-2 text-xs text-gray-500 max-w-md">
    Independent tool — not affiliated with Amazon. Fee estimates only;
    always confirm final fees in Seller Central.
  </p>
</div>

        {/* Right side links – SAME style as TopBar */}
        <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-800 font-semibold">
          <Link
            href="/about"
            className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition"
          >
            Contact
          </Link>
          <Link
            href="/privacy"
            className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition"
          >
            Terms
          </Link>
        </nav>

      </div>
    </footer>
  );
}
