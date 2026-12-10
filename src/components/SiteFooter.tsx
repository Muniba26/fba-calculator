"use client";

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-white border-t border-orange-100 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-sm text-gray-900 font-semibold">
          \u00a9 {new Date().getFullYear()} FBA Calculator UAE
          <span className="ml-2 hidden sm:inline text-xs font-normal text-gray-500">
            Independent tool \u2014 not affiliated with Amazon.
          </span>
        </p>

        <nav className="flex items-center gap-1 text-sm text-gray-800 font-semibold">
          <Link href="/about" className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">About</Link>
          <Link href="/contact" className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">Contact</Link>
          <Link href="/privacy" className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">Privacy</Link>
          <Link href="/terms" className="hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
