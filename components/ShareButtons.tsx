"use client";

import React, { useState } from "react";
import { Share2, Check, Copy, Instagram, Facebook, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

interface ShareButtonsProps {
  title: string;
  urlPath: string;
  compact?: boolean;
}

export default function ShareButtons({
  title,
  urlPath,
  compact = false,
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const fullUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${urlPath}`
      : `${siteConfig.brand.domain}${urlPath}`;

  const encodedUrl = encodeURIComponent(fullUrl);
  const encodedText = encodeURIComponent(`${title} — Avik Mandal`);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      trackEvent("share_click", { platform: "copy", target: urlPath });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {!compact && (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 mr-1">
          <Share2 className="w-3.5 h-3.5 text-cyan-400" />
          Share:
        </span>
      )}

      <a
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${title} on WhatsApp`}
        onClick={() =>
          trackEvent("share_click", { platform: "whatsapp", target: urlPath })
        }
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium hover:bg-emerald-500/25 transition"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        {!compact && "WhatsApp"}
      </a>

      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${title} on Facebook`}
        onClick={() =>
          trackEvent("share_click", { platform: "facebook", target: urlPath })
        }
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-medium hover:bg-blue-500/25 transition"
      >
        <Facebook className="w-3.5 h-3.5" />
        {!compact && "Facebook"}
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share ${title} on X`}
        onClick={() =>
          trackEvent("share_click", { platform: "x", target: urlPath })
        }
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-gray-200 text-xs font-medium hover:bg-white/20 transition"
      >
        <span className="font-bold">𝕏</span>
        {!compact && "Post"}
      </a>

      <a
        href={siteConfig.links.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share or view on Instagram @miles.with.avik"
        onClick={() =>
          trackEvent("share_click", { platform: "instagram", target: urlPath })
        }
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-medium hover:bg-pink-500/25 transition"
      >
        <Instagram className="w-3.5 h-3.5" />
        {!compact && "Instagram"}
      </a>

      <button
        type="button"
        onClick={copyLink}
        aria-label={`Copy link for ${title}`}
        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-gray-300 text-xs font-medium hover:bg-white/15 transition"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            {!compact && "Copy Link"}
          </>
        )}
      </button>
    </div>
  );
}
