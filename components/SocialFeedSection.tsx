"use client";

import React, { useEffect, useState } from "react";
import {
  Instagram,
  Facebook,
  Play,
  Users,
  Eye,
  ExternalLink,
  CheckCircle2,
  Send,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ShareButtons from "@/components/ShareButtons";
import QrFollowCard from "@/components/QrFollowCard";
import {
  siteConfig,
  SocialReelItem,
  FacebookPostItem,
} from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function SocialFeedSection() {
  const [reels, setReels] = useState<SocialReelItem[]>(siteConfig.fallbackReels);
  const [fbPosts, setFbPosts] = useState<FacebookPostItem[]>(
    siteConfig.fallbackFacebookPosts
  );
  const [activeReelEmbed, setActiveReelEmbed] = useState<string | null>(null);
  const [activeFbEmbed, setActiveFbEmbed] = useState<string | null>(null);

  // "Join the ride" signup state
  const [rideContact, setRideContact] = useState("");
  const [rideJoined, setRideJoined] = useState(false);

  // Optional live Instagram Graph API fetch when token is pasted in siteConfig
  useEffect(() => {
    const token = siteConfig.tokens.instagramAccessToken;
    if (!token) return;

    fetch(
      `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url&limit=6&access_token=${encodeURIComponent(
        token
      )}`
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.data?.length) return;
        const mapped: SocialReelItem[] = data.data
          .filter((m: { media_type: string }) => m.media_type === "VIDEO" || m.media_type === "REELS")
          .slice(0, 3)
          .map(
            (m: {
              id: string;
              caption?: string;
              permalink: string;
              thumbnail_url?: string;
              media_url?: string;
            }) => ({
              id: m.id,
              title: (m.caption || "Miles With Avik Reel").slice(0, 56),
              caption: m.caption || "Daily reel 7 PM — Bike. Sapne. Miles.",
              views: "Live",
              duration: "Reel",
              permalink: m.permalink,
              embedUrl: `${m.permalink.replace(/\/$/, "")}/embed`,
              thumbnail: m.thumbnail_url || m.media_url || "/images/rides/durgapur-mumbai.svg",
              location: "Instagram Reel",
            })
          );
        if (mapped.length > 0) setReels(mapped);
      })
      .catch(() => {
        // Keep fallback cards on network/token error
      });
  }, []);

  // Optional live Facebook Graph API fetch when pageId + token are pasted in siteConfig
  useEffect(() => {
    const { facebookPageId, facebookPageAccessToken } = siteConfig.tokens;
    if (!facebookPageId || !facebookPageAccessToken) return;

    fetch(
      `https://graph.facebook.com/v19.0/${facebookPageId}/posts?fields=id,message,created_time,permalink_url,full_picture&limit=4&access_token=${encodeURIComponent(
        facebookPageAccessToken
      )}`
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.data?.length) return;
        const mapped: FacebookPostItem[] = data.data.slice(0, 2).map(
          (p: {
            id: string;
            message?: string;
            created_time: string;
            permalink_url: string;
            full_picture?: string;
          }) => ({
            id: p.id,
            title: (p.message || "Update from Avik Mandal").slice(0, 64),
            excerpt: p.message || "Follow Avik Mandal on Facebook.",
            date: new Date(p.created_time).toLocaleDateString("en-IN", {
              month: "short",
              year: "numeric",
            }),
            permalink: p.permalink_url,
            embedUrl: `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(
              p.permalink_url
            )}&show_text=true&width=500`,
            image: p.full_picture || "/images/rides/varanasi.svg",
          })
        );
        if (mapped.length > 0) setFbPosts(mapped);
      })
      .catch(() => {
        // Keep fallback cards
      });
  }, []);

  const handleJoinRide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rideContact.trim()) return;
    trackEvent("follow_click", {
      platform: "join_the_ride",
      source: "social_section",
    });
    setRideJoined(true);
    setRideContact("");
  };

  const followerCards = [
    {
      label: "Instagram Followers",
      value: siteConfig.followerCounts.instagram,
      sub: siteConfig.links.instagramHandle,
      icon: Instagram,
      color: "text-pink-400",
    },
    {
      label: "Facebook Community",
      value: siteConfig.followerCounts.facebook,
      sub: "avik.mandal.9210",
      icon: Facebook,
      color: "text-blue-400",
    },
    {
      label: "Monthly Reel Views",
      value: siteConfig.followerCounts.monthlyViews,
      sub: siteConfig.rider.dailyReelTime,
      icon: Eye,
      color: "text-amber-300",
    },
    {
      label: "GitHub Network",
      value: siteConfig.followerCounts.github,
      sub: `@${siteConfig.links.githubUsername}`,
      icon: Users,
      color: "text-cyan-300",
    },
  ];

  return (
    <section id="social" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-14">
        <SectionHeading
          title="Social"
          highlight="Feed"
          subtitle="Daily 7 PM Himalayan 450 reels, highway stories & developer updates"
          headingLevel="h2"
          highlightColor="gradient-pink"
          titleSize="lg"
        />

        {/* Follower Counter Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {followerCards.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md"
              >
                <Icon className={`w-5 h-5 ${c.color} mb-2`} />
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {c.value}
                </div>
                <div className="text-xs font-semibold text-gray-300 mt-0.5">
                  {c.label}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">{c.sub}</div>
              </div>
            );
          })}
        </div>

        {/* Instagram 9:16 Vertical Reels */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Instagram className="w-6 h-6 text-pink-400" />
                Latest Instagram Reels ({siteConfig.links.instagramHandle})
              </h3>
              <p className="text-sm text-gray-400">
                Vertical 9:16 reels — lazy-loaded for fast Lighthouse performance
              </p>
            </div>
            <a
              href={siteConfig.links.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("follow_click", {
                  platform: "instagram",
                  source: "reels_header",
                })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-amber-400 text-slate-950 font-bold text-sm hover:scale-105 transition self-start sm:self-auto"
            >
              <Instagram className="w-4 h-4" />
              Follow {siteConfig.links.instagramHandle}
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reels.map((reel) => {
              const showEmbed = activeReelEmbed === reel.id && reel.embedUrl;
              return (
                <article
                  key={reel.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-[9/16] bg-slate-900 overflow-hidden">
                    {showEmbed ? (
                      <iframe
                        src={reel.embedUrl}
                        title={reel.title}
                        loading="lazy"
                        className="w-full h-full border-0"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                      />
                    ) : (
                      <>
                        <img
                          src={reel.thumbnail}
                          alt={reel.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-black/25 to-transparent" />
                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/70 text-amber-300 border border-amber-400/30">
                          {reel.location}
                        </div>
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/70 text-white">
                          {reel.views} views
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          {reel.embedUrl ? (
                            <button
                              type="button"
                              onClick={() => setActiveReelEmbed(reel.id)}
                              aria-label={`Play reel ${reel.title}`}
                              className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:scale-110 transition"
                            >
                              <Play className="w-6 h-6 fill-white ml-0.5" />
                            </button>
                          ) : (
                            <a
                              href={reel.permalink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Watch ${reel.title} on Instagram`}
                              className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:scale-110 transition"
                            >
                              <Play className="w-6 h-6 fill-white ml-0.5" />
                            </a>
                          )}
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 space-y-1">
                          <h4 className="font-bold text-white text-base">
                            {reel.title}
                          </h4>
                          <p className="text-xs text-gray-200 line-clamp-2">
                            {reel.caption}
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-4 space-y-3 border-t border-white/5">
                    <div className="flex items-center justify-between">
                      <a
                        href={reel.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-300 hover:underline"
                      >
                        Open on Instagram <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-[11px] text-gray-400">
                        {reel.duration}
                      </span>
                    </div>
                    <ShareButtons title={reel.title} urlPath="/#social" compact />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Facebook Posts */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Facebook className="w-6 h-6 text-blue-400" />
                Latest Facebook Updates
              </h3>
              <p className="text-sm text-gray-400">
                Ride dispatches, tech tips &amp; community milestones
              </p>
            </div>
            <a
              href={siteConfig.links.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("follow_click", {
                  platform: "facebook",
                  source: "fb_header",
                })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-bold text-sm transition self-start sm:self-auto"
            >
              <Facebook className="w-4 h-4" />
              Follow on Facebook
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {fbPosts.map((post) => {
              const showEmbed = activeFbEmbed === post.id && post.embedUrl;
              return (
                <article
                  key={post.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden flex flex-col justify-between"
                >
                  {showEmbed ? (
                    <iframe
                      src={post.embedUrl}
                      title={post.title}
                      loading="lazy"
                      className="w-full min-h-[380px] border-0 bg-white"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                    />
                  ) : (
                    <div>
                      <div className="aspect-video bg-slate-900 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <div className="text-xs font-semibold text-blue-300">
                          {post.date}
                        </div>
                        <h4 className="text-lg font-bold text-white">
                          {post.title}
                        </h4>
                        <p className="text-sm text-gray-300">{post.excerpt}</p>
                      </div>
                    </div>
                  )}

                  <div className="px-5 pb-5 pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/5">
                    <div className="flex items-center gap-3">
                      <a
                        href={post.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 hover:underline"
                      >
                        View Post <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {post.embedUrl && !showEmbed && (
                        <button
                          type="button"
                          onClick={() => setActiveFbEmbed(post.id)}
                          className="text-xs text-gray-300 hover:text-white underline"
                        >
                          Load Embed
                        </button>
                      )}
                    </div>
                    <ShareButtons title={post.title} urlPath="/#social" compact />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* QR Code + Join the Ride Signup */}
        <div className="grid lg:grid-cols-2 gap-6">
          <QrFollowCard />

          <div className="rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-blue-500/10 p-6 flex flex-col justify-center space-y-4">
            <h3 className="text-xl font-bold text-white">
              Join the Ride — Get Weekly Stories &amp; Dev Drops
            </h3>
            <p className="text-xs sm:text-sm text-gray-300">
              Drop your email or WhatsApp number to get notified about new ride
              routes, Himalayan 450 vlogs, and web dev resources.
            </p>

            {rideJoined ? (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-200 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                Welcome aboard! See you at 7 PM on {siteConfig.links.instagramHandle}.
              </div>
            ) : (
              <form
                onSubmit={handleJoinRide}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="join-ride-input" className="visually-hidden">
                  Email or WhatsApp number
                </label>
                <input
                  id="join-ride-input"
                  type="text"
                  required
                  value={rideContact}
                  onChange={(e) => setRideContact(e.target.value)}
                  placeholder="Enter email or WhatsApp number"
                  className="flex-1 px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:opacity-95 transition shrink-0"
                >
                  Join the Ride <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
