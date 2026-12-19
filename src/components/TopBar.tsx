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
        className={`px-4 py-2 rounded-full transition-all duration-200 font-semibold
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
  src="/icon-512.png"
  alt="FBA Calculator UAE"
  width={40}
  height={40}
  className="rounded-xl shadow-sm"
/>
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight text-gray-900">FBA Calculator <span className="text-orange-600">UAE</span></div>
            <div className="text-xs text-black/70">UAE • KSA</div>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navItem("/", "Home")}
          {navItem("/calculator", "Calculator")}
          {navItem("/blog", "Blog")}
          {navItem("/about", "About")}
          {navItem("/contact", "Contact")}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <Link
            href="/blog"
            className={`md:hidden px-4 py-2 rounded-full font-semibold transition ${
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
            className={`px-5 py-2.5 rounded-full bg-orange-500 text-white font-semibold shadow-sm hover:bg-orange-600 hover:shadow transition ${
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
