"use client";

import React, { useEffect, useState } from "react";
import { Instagram, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const COOKIE_NAME = "avik_follow_popup_dismissed";

function hasDismissedCookie(): boolean {
  if (typeof document === "undefined") return true;
  return document.cookie.split(";").some((c) => c.trim().startsWith(`${COOKIE_NAME}=`));
}

function setDismissedCookie() {
  const maxAge = 60 * 60 * 24 * 30; // 30 days
  document.cookie = `${COOKIE_NAME}=1; max-age=${maxAge}; path=/; SameSite=Lax`;
}

export default function FollowPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hasDismissedCookie()) return;

    const timer = window.setTimeout(() => {
      if (!hasDismissedCookie()) setVisible(true);
    }, 15000);

    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setDismissedCookie();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Follow Miles With Avik"
      className="fixed bottom-24 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-sm z-[900] rounded-2xl border border-amber-400/35 bg-slate-950/95 backdrop-blur-xl p-4 shadow-2xl"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss follow reminder"
        className="absolute top-3 right-3 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="pr-6 space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
          {siteConfig.rider.dailyReelTime}
        </div>
        <h3 className="text-sm font-bold text-white">
          Enjoying the code &amp; Himalayan 450 miles?
        </h3>
        <p className="text-xs text-gray-300">
          Follow {siteConfig.links.instagramHandle} for daily 7 PM reels from
          Durgapur across India.
        </p>

        <div className="flex items-center gap-2 pt-1">
          <a
            href={siteConfig.links.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("follow_click", {
                platform: "instagram",
                source: "one_time_popup",
              });
              dismiss();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 text-xs font-bold"
          >
            <Instagram className="w-3.5 h-3.5" />
            Follow {siteConfig.links.instagramHandle}
          </a>
          <button
            type="button"
            onClick={dismiss}
            className="px-3 py-2 rounded-xl text-xs text-gray-400 hover:text-white"
          >
            Maybe later
          </button>
        </div>
      </div>
    </aside>
  );
}
