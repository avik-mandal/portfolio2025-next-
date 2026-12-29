"use client";

import React from "react";
import { Linkedin, ExternalLink, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function LinkedInConnectCard() {
  return (
    <div className="rounded-2xl border border-blue-400/25 bg-gradient-to-r from-blue-950/40 via-slate-900/90 to-cyan-950/30 p-5 sm:p-6 backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
      <div className="flex items-center gap-4">
        <img
          src={siteConfig.brand.avatarImage}
          alt="Avik Mandal LinkedIn profile avatar"
          width={64}
          height={64}
          loading="lazy"
          className="w-16 h-16 rounded-2xl object-cover border border-blue-400/40 shrink-0"
        />
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300">
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn Profile
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">
            Avik Mandal — Web Developer | React, Next.js | MCA
          </h3>
          <p className="text-xs sm:text-sm text-gray-300">
            Durgapur, West Bengal • MCA (7.89 CGPA) • BCA (79%) • NCC SUO
          </p>
        </div>
      </div>

      <a
        href={siteConfig.links.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("follow_click", {
            platform: "linkedin",
            source: "linkedin_connect_card",
          })
        }
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-bold text-sm transition shrink-0"
      >
        <Linkedin className="w-4 h-4" />
        Connect on LinkedIn
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
