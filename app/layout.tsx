import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "@/context/ModalContext";
import LayoutClientsLazy from "@/components/LayoutClientsLazy";
import Navigation from "@/components/Navigation";
import BookingModalLazy from "@/components/BookingModalLazy";
import { getLocalBusinessJsonLd } from "@/lib/structured-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Royal Appliance Services | Professional Repair Engineers",
  description: "Orange County's premier appliance repair service. Licensed, bonded, and trusted. Schedule your service today.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preload LCP image: mobile — smaller file, desktop — full */}
        <link
          rel="preload"
          href="/media/backgrounds/optimized/hero2-mobile.webp"
          as="image"
          type="image/webp"
          fetchPriority="high"
          media="(max-width: 768px)"
        />
        <link
          rel="preload"
          href="/media/backgrounds/optimized/hero2.webp"
          as="image"
          type="image/webp"
          fetchPriority="high"
          media="(min-width: 769px)"
        />
        <link rel="dns-prefetch" href="https://api.iconify.design" />
        <link rel="preconnect" href="https://api.iconify.design" crossOrigin="anonymous" />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="dns-prefetch"
          href="https://www.google.com"
        />
        <link
          rel="dns-prefetch"
          href="https://maps.googleapis.com"
        />
        <link
          rel="dns-prefetch"
          href="https://maps.gstatic.com"
        />
      </head>
      <body
        className={`${inter.variable} font-sans bg-slate-50 text-slate-800 antialiased selection:bg-service-red selection:text-white min-h-screen min-h-[100dvh] overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getLocalBusinessJsonLd()) }}
        />
        <LayoutClientsLazy />
        <ModalProvider>
          <Navigation />
          <div className="main-offset-below-header">
            {children}
          </div>
          <BookingModalLazy />
        </ModalProvider>
      </body>
    </html>
  );
}
