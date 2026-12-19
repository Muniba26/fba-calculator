import "./globals.css";
import type { Metadata, Viewport } from "next";
import TopBar from "@/components/TopBar";
import SiteFooter from "@/components/SiteFooter";
import Script from "next/script";

export const viewport: Viewport = {
  themeColor: "#f97316",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  alternates: { canonical: "https://www.fbacalculatoruae.com" },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://www.fbacalculatoruae.com"),
  title: {
  default: "FBA Calculator UAE & KSA",
  template: "%s | FBA Calculator UAE",
},
  description:
    "Free tools and guides for Amazon UAE and KSA sellers. Calculate FBA fees, profit and margins, and learn how to sell on Amazon in the UAE and Saudi Arabia.",
  keywords: [
    "amazon fba calculator uae",
    "amazon fba calculator saudi arabia",
    "amazon seller fees uae",
    "amazon seller fees saudi",
    "amazon profit calculator uae",
    "amazon fba calculator gcc",
  ],

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Amazon FBA Profit Calculator UAE & KSA",
    description:
      "Calculate Amazon fees, margins and profits for UAE & Saudi sellers.",
    url: "https://www.fbacalculatoruae.com",
    siteName: "FBA Calculator UAE & KSA",
    images: [
      {
        url: "/og-image-1200x630.png",
        width: 1200,
        height: 630,
        alt: "Amazon FBA Profit Calculator UAE & KSA",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Amazon FBA Profit Calculator UAE & KSA",
    description:
      "Calculate Amazon fees, margins and profits for UAE & Saudi sellers.",
    images: ["/og-image-1200x630.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
       <head>
    <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
    <link rel="preconnect" href="https://googleads.g.doubleclick.net" />
    <Script
  src="https://www.googletagmanager.com/gtag/js?id=G-RFFB858MTE"
  strategy="afterInteractive"
/>

<Script id="google-analytics" strategy="afterInteractive">
 {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', 'G-RFFB858MTE');
  `}
</Script>
  </head>
      <Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6375973173510379"
  crossOrigin="anonymous"
  strategy="lazyOnload"
/>
      <body className="bg-[#FFF7ED] min-h-screen flex flex-col">
        <TopBar />

        {/* 🔒 GLOBAL CONTENT WRAPPER */}
        <div className="flex-1 flex justify-center"> 
          <div className="w-full max-w-[1440px]">
            {children}
          </div>
        </div>
<Script
  id="website-schema"
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "FBA Calculator UAE",
      url: "https://www.fbacalculatoruae.com"
    }),
  }}
/>

<Script
  id="organization-schema"
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "FBA Calculator UAE",
      url: "https://www.fbacalculatoruae.com",
      logo: "https://www.fbacalculatoruae.com/icon-512.png",
      email: "contact@fbacalculatoruae.com",
      contactPoint: {
        "@type": "ContactPoint",
        email: "contact@fbacalculatoruae.com",
        contactType: "customer support",
        availableLanguage: ["en"],
      },
    }),
  }}
/>
        <SiteFooter />
      </body>
    </html>
  );
}
