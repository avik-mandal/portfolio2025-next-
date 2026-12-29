import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SchemaPerson from "@/components/SchemaPerson";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FollowPopup from "@/components/FollowPopup";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.domain),
  title: {
    default: siteConfig.brand.title,
    template: "%s | Avik Mandal",
  },
  description: siteConfig.brand.description,
  keywords: [
    "Avik Mandal",
    "Web Developer in Durgapur",
    "Freelance React Developer India",
    "Next.js Developer Durgapur",
    "Miles With Avik",
    "Himalayan 450 Rider",
    "Bike Sapne Miles",
    "MCA Web Developer West Bengal",
  ],
  authors: [{ name: siteConfig.brand.name, url: siteConfig.brand.domain }],
  creator: siteConfig.brand.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.brand.domain,
    siteName: "Avik Mandal — avikmandal.online",
    title: siteConfig.brand.title,
    description: siteConfig.brand.description,
    images: [
      {
        url: siteConfig.brand.ogImage,
        width: 1200,
        height: 630,
        alt: "Avik Mandal — Web Developer & Himalayan 450 Rider | Bike. Sapne. Miles.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.brand.title,
    description: siteConfig.brand.description,
    images: [siteConfig.brand.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-gray-200 overflow-x-hidden">
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-slate-950 focus:font-bold"
        >
          Skip to main content
        </a>

        <SchemaPerson />
        <AnalyticsScripts />

        <Header />
        <main id="main-content" className="w-full">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <FollowPopup />
      </body>
    </html>
  );
}
