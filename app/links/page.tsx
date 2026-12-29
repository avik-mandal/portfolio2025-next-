import type { Metadata } from "next";
import LinksClient from "@/components/LinksClient";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Links — Avik Mandal | @miles.with.avik",
  description:
    "Official links for Avik Mandal — Latest Himalayan 450 Reel, Instagram @miles.with.avik, Facebook, GitHub, LinkedIn, Hire Me & WhatsApp.",
  alternates: {
    canonical: "/links",
  },
  openGraph: {
    title: "Avik Mandal — Official Links & Reels",
    description:
      "Latest Reel, Instagram @miles.with.avik, GitHub, LinkedIn, Hire Me & WhatsApp.",
    url: `${siteConfig.brand.domain}/links`,
    images: [siteConfig.brand.ogImage],
  },
};

export default function LinksPage() {
  return <LinksClient />;
}
