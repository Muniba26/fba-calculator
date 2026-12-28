"use client";

import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-white border-t border-orange-100 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-sm text-gray-900 font-semibold">
          © {new Date().getFullYear()} FBA Calculator UAE
          <span className="ml-2 hidden sm:inline text-xs font-normal text-gray-500">
            Independent tool — not affiliated with Amazon.
          </span>
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-1 text-sm text-gray-800 font-semibold">
          <Link href="/product-hunting" className="inline-flex min-h-11 items-center hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">Product Hunting</Link>
          <Link href="/about" className="inline-flex min-h-11 items-center hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">About</Link>
          <Link href="/contact" className="inline-flex min-h-11 items-center hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">Contact</Link>
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">Privacy</Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center hover:bg-orange-100 hover:text-orange-700 px-3 py-1.5 rounded-full transition">Terms</Link>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <a href="https://launchbuck.com/p/fba-calculator-uae-ksa" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0">
            <img src="https://launchbuck.com/badges/card-light.png" alt="FBA Calculator UAE & KSA — Featured on LaunchBuck" width="190" height="58" className="h-auto w-[150px] max-w-full" loading="lazy" />
          </a>
          <a href="https://postyourstartup.com/startup/fba-calculator-uae-ksa?ref=badge" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0">
            <img src="https://postyourstartup.com/api/badge/fba-calculator-uae-ksa?theme=light" alt="Featured on PostYourStartup" width="212" height="55" className="h-auto w-[150px] max-w-full" loading="lazy" />
          </a>
        </div>
      </div>
    </footer>
  );
}
