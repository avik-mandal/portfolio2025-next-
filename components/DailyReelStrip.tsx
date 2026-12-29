"use client";

import React from "react";
import { Instagram, Play, Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function DailyReelStrip() {
  const latestReel = siteConfig.fallbackReels[0];

  return (
    <section
      aria-label="Daily Reel Highlight"
      className="px-4 sm:px-6 pb-8 -mt-4"
    >
      <div className="max-w-6xl mx-auto rounded-2xl border border-amber-400/25 bg-gradient-to-r from-slate-900/95 via-amber-950/20 to-slate-900/95 p-4 sm:p-5 backdrop-blur-xl shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="#social"
              className="relative w-14 h-20 rounded-xl overflow-hidden border border-amber-400/40 shrink-0 group"
              aria-label="Watch latest Daily Reel"
            >
              <img
                src={latestReel.thumbnail}
                alt={latestReel.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <span className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Play className="w-5 h-5 text-white fill-white" />
              </span>
            </a>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                {siteConfig.rider.dailyReelTime} • {siteConfig.rider.bike}
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {latestReel.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-300">
                Follow{" "}
                <span className="text-amber-200 font-semibold">
                  {siteConfig.links.instagramHandle}
                </span>{" "}
                — {siteConfig.rider.dailyReelTime} • {siteConfig.rider.km2026} across{" "}
                {siteConfig.rider.cities}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <a
              href="#social"
              className="px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-gray-200 hover:bg-white/10 transition inline-flex items-center gap-1.5"
            >
              Watch Reels <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={siteConfig.links.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("follow_click", {
                  platform: "instagram",
                  source: "daily_reel_strip",
                })
              }
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 text-sm font-bold hover:scale-105 transition inline-flex items-center gap-2 shrink-0"
            >
              <Instagram className="w-4 h-4" />
              Follow {siteConfig.links.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
