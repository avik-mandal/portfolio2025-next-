"use client";

import React from "react";
import Link from "next/link";
import {
  Play,
  Instagram,
  Facebook,
  Github,
  Linkedin,
  Briefcase,
  MessageCircle,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import QrFollowCard from "@/components/QrFollowCard";
import ShareButtons from "@/components/ShareButtons";

export default function LinksClient() {
  const buttons = [
    {
      label: "Watch Latest Reel (Daily 7 PM)",
      sub: `${siteConfig.rider.km2026} • ${siteConfig.rider.tagline}`,
      href: "/#social",
      icon: Play,
      external: false,
      style:
        "bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-black border-transparent",
      event: () =>
        trackEvent("follow_click", { platform: "latest_reel", source: "links_page" }),
    },
    {
      label: `Instagram (${siteConfig.links.instagramHandle})`,
      sub: `${siteConfig.followerCounts.instagram} followers • Himalayan 450 Reels`,
      href: siteConfig.links.instagramUrl,
      icon: Instagram,
      external: true,
      style: "bg-pink-500/15 border-pink-500/40 text-white hover:bg-pink-500/25",
      event: () =>
        trackEvent("follow_click", { platform: "instagram", source: "links_page" }),
    },
    {
      label: "Facebook (Avik Mandal)",
      sub: `${siteConfig.followerCounts.facebook} community • Ride & dev updates`,
      href: siteConfig.links.facebookUrl,
      icon: Facebook,
      external: true,
      style: "bg-blue-500/15 border-blue-500/40 text-white hover:bg-blue-500/25",
      event: () =>
        trackEvent("follow_click", { platform: "facebook", source: "links_page" }),
    },
    {
      label: `GitHub (@${siteConfig.links.githubUsername})`,
      sub: "React, Next.js, TypeScript, Laravel & MCA projects",
      href: siteConfig.links.githubUrl,
      icon: Github,
      external: true,
      style: "bg-white/5 border-white/15 text-white hover:bg-white/10",
      event: () =>
        trackEvent("follow_click", { platform: "github", source: "links_page" }),
    },
    {
      label: "LinkedIn — Connect",
      sub: "Web Developer | React, Next.js | MCA (7.89 CGPA)",
      href: siteConfig.links.linkedinUrl,
      icon: Linkedin,
      external: true,
      style: "bg-sky-500/15 border-sky-400/40 text-white hover:bg-sky-500/25",
      event: () =>
        trackEvent("follow_click", { platform: "linkedin", source: "links_page" }),
    },
    {
      label: "Hire Me — Build Your Website",
      sub: "Landing Pages, Business Sites, E-Commerce & Web Apps",
      href: "/#contact",
      icon: Briefcase,
      external: false,
      style:
        "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-black border-transparent",
      event: () => trackEvent("hire_me_click", { source: "links_page" }),
    },
    {
      label: "WhatsApp Me Directly",
      sub: "Hi Avik, I need a website",
      href: getWhatsAppUrl(),
      icon: MessageCircle,
      external: true,
      style:
        "bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/30",
      event: () => trackEvent("whatsapp_click", { source: "links_page" }),
    },
  ];

  return (
    <section className="max-w-xl mx-auto pt-28 pb-16 px-4 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <img
          src={siteConfig.brand.avatarImage}
          alt="Avik Mandal"
          width={96}
          height={96}
          className="w-24 h-24 rounded-full mx-auto border-2 border-cyan-400/60 shadow-xl"
        />
        <h1 className="text-3xl font-black text-white">{siteConfig.brand.name}</h1>
        <p className="text-sm text-cyan-300 font-semibold">
          Web Developer (React, Next.js) &amp; Himalayan 450 Rider
        </p>
        <p className="text-xs text-gray-400 inline-flex items-center gap-1 justify-center">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          {siteConfig.brand.location} • &ldquo;{siteConfig.rider.tagline}&rdquo;
        </p>
      </div>

      {/* Bio Links */}
      <div className="space-y-3">
        {buttons.map((b) => {
          const Icon = b.icon;
          const content = (
            <div className="flex items-center justify-between gap-3 w-full">
              <div className="flex items-center gap-3.5 text-left">
                <Icon className="w-5 h-5 shrink-0" />
                <div>
                  <div className="text-sm sm:text-base font-bold leading-snug">
                    {b.label}
                  </div>
                  <div className="text-xs opacity-80">{b.sub}</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 opacity-70" />
            </div>
          );

          return b.external ? (
            <a
              key={b.label}
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={b.event}
              className={`block w-full p-4 rounded-2xl border transition hover:scale-[1.01] ${b.style}`}
            >
              {content}
            </a>
          ) : (
            <Link
              key={b.label}
              href={b.href}
              onClick={b.event}
              className={`block w-full p-4 rounded-2xl border transition hover:scale-[1.01] ${b.style}`}
            >
              {content}
            </Link>
          );
        })}
      </div>

      <QrFollowCard />

      <div className="flex justify-center">
        <ShareButtons title="Avik Mandal — Official Links" urlPath="/links" />
      </div>
    </section>
  );
}
