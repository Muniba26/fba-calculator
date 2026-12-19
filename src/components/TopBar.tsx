"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function TopBar() {
  const pathname = usePathname();

  const navItem = (href: string, label: string) => {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(`${href}/`);
    return (
      <Link
        href={href}
        className={`inline-flex min-h-11 items-center px-4 py-2 rounded-full transition-all duration-200 font-semibold
${
  isActive
    ? "bg-orange-500 text-white shadow-sm"
    : "text-gray-800 hover:bg-orange-100"
}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-orange-100 shadow-[0_1px_12px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
        {/* Logo */}
        <Link href="/" aria-label="FBA Calculator UAE home" className="flex min-h-11 min-w-0 items-center gap-2 sm:gap-3">
          <Image
  src="/icon-512.png"
  alt="FBA Calculator UAE"
  width={40}
  height={40}
  quality={70}
  sizes="40px"
  loading="eager"
  className="h-10 w-10 shrink-0 rounded-xl bg-orange-50 shadow-sm"
/>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-[15px] font-extrabold tracking-tight text-gray-900 sm:text-base">FBA Calculator <span className="text-orange-600">UAE</span></div>
            <div className="text-xs text-black/70">UAE • KSA</div>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navItem("/", "Home")}
          {navItem("/blog", "Blog")}
          {navItem("/about", "About")}
          {navItem("/contact", "Contact")}
        </nav>

        {/* CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/product-hunting"
            aria-current={pathname === "/product-hunting" ? "page" : undefined}
            className={`hidden lg:inline-flex min-h-11 items-center whitespace-nowrap px-4 py-2 rounded-full font-bold transition border-2 ${
              pathname === "/product-hunting"
                ? "bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/25 ring-2 ring-orange-300 ring-offset-2"
                : "bg-orange-100 border-orange-500 text-orange-800 shadow-sm hover:bg-orange-500 hover:text-white"
            }`}
          >
            Find Winning Products
          </Link>
          <Link
            href="/blog"
            className={`md:hidden inline-flex min-h-11 items-center px-3.5 py-2 rounded-full font-semibold transition ${
              pathname === "/blog" || pathname.startsWith("/blog/")
                ? "bg-orange-500 text-white shadow-sm"
                : "text-gray-800 hover:bg-orange-100"
            }`}
          >
            Blog
          </Link>
          <Link
            href="/calculator"
            aria-current={pathname === "/calculator" ? "page" : undefined}
            className={`inline-flex min-h-11 items-center whitespace-nowrap px-4 sm:px-5 py-2.5 rounded-full bg-orange-500 text-white font-semibold shadow-sm hover:bg-orange-600 hover:shadow transition ${
              pathname === "/calculator"
                ? "ring-2 ring-orange-300 ring-offset-2"
                : ""
            }`}
          >
            Use Calculator
          </Link>
        </div>
      </div>
    </header>
  );
}
