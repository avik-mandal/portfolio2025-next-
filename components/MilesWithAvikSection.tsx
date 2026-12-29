"use client";

import React from "react";
import Link from "next/link";
import { Compass, MapPin, Flame, Clock, ArrowRight, Instagram } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ShareButtons from "@/components/ShareButtons";
import RideRouteMap from "@/components/RideRouteMap";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function MilesWithAvikSection() {
  const stats = [
    { label: "Ridden in 2026", value: siteConfig.rider.km2026, icon: Compass },
    { label: "Cities Explored", value: siteConfig.rider.cities, icon: MapPin },
    { label: "Total Rides", value: siteConfig.rider.rides, icon: Flame },
    { label: "Reels Schedule", value: siteConfig.rider.dailyReelTime, icon: Clock },
  ];

  return (
    <section
      id="rider"
      aria-label="Miles With Avik Rider Section"
      className="relative py-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Mountain / Sunset Cinematic Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(245,158,11,0.22), transparent 50%), radial-gradient(circle at 15% 80%, rgba(6,182,212,0.16), transparent 50%)",
        }}
      />

      <div className="max-w-6xl mx-auto space-y-12">
        <SectionHeading
          title="Miles With"
          highlight="Avik"
          subtitle={`${siteConfig.rider.bike} • ${siteConfig.brand.location} • "${siteConfig.rider.tagline}"`}
          headingLevel="h2"
          highlightColor="gradient-orange"
          titleSize="lg"
        />

        {/* Hero Rider Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-amber-400/25 bg-slate-950/90 shadow-2xl">
          <div className="grid lg:grid-cols-5 items-center">
            <div className="lg:col-span-3 relative aspect-video lg:aspect-auto lg:h-full min-h-[260px]">
              <img
                src="/images/himalayan-og.svg"
                alt="Avik Mandal on Royal Enfield Himalayan 450 — Bike. Sapne. Miles."
                loading="lazy"
                width={1200}
                height={630}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950 via-slate-950/35 to-transparent" />
            </div>

            <div className="lg:col-span-2 p-6 sm:p-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold uppercase tracking-wider">
                {siteConfig.rider.bike}
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white">
                {siteConfig.rider.tagline}
              </h3>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                From early-morning NH-19 sprints out of Durgapur to 1,940 km
                highway runs to Mumbai, every mile fuels creativity, resilience,
                and daily 7 PM moto-reels.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("follow_click", {
                      platform: "instagram",
                      source: "rider_banner",
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-sm hover:scale-105 transition"
                >
                  <Instagram className="w-4 h-4" />
                  Follow {siteConfig.links.instagramHandle}
                </a>
                <a
                  href="#social"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-white/5 text-white font-semibold text-sm hover:bg-white/10 transition"
                >
                  Watch Reels <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Rider Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="rounded-2xl border border-amber-400/20 bg-white/[0.03] p-5 flex items-center gap-4 backdrop-blur-md"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-black text-white">
                    {s.value}
                  </div>
                  <div className="text-xs text-gray-400">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive India Ride Route Map (Timeline.json) */}
        <RideRouteMap />

        {/* Miles & Stories Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Miles &amp; Stories
              </h3>
              <p className="text-sm text-gray-400">
                Ride logs, highway routes, and stories from Durgapur across India
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {siteConfig.rideStories.map((ride) => (
              <article
                key={ride.slug}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-amber-400/40 hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={ride.coverImage}
                      alt={`${ride.title} — ${ride.bike}`}
                      loading="lazy"
                      width={640}
                      height={360}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/85 border border-amber-400/30 text-amber-300">
                      {ride.distanceKm}
                    </span>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="text-xs text-amber-300 font-semibold">
                      {ride.route}
                    </div>
                    <h4 className="text-lg font-bold text-white line-clamp-2">
                      {ride.title}
                    </h4>
                    <p className="text-sm text-gray-300 line-clamp-3">
                      {ride.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-white/5 space-y-3">
                  <Link
                    href={`/rides/${ride.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs font-bold hover:bg-amber-500/25 transition"
                  >
                    Read Ride Story <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <ShareButtons
                    title={ride.title}
                    urlPath={`/rides/${ride.slug}`}
                    compact
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
