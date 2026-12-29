"use client";

import React, { useState } from "react";
import { Download, QrCode, Instagram } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function QrFollowCard() {
  const [downloading, setDownloading] = useState(false);

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&format=png&margin=12&data=${encodeURIComponent(
    siteConfig.links.instagramUrl
  )}`;

  const handleDownload = async () => {
    setDownloading(true);
    trackEvent("follow_click", { platform: "instagram_qr_download", source: "social" });
    try {
      const res = await fetch(qrImageUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "miles-with-avik-instagram-qr.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.open(qrImageUrl, "_blank", "noopener,noreferrer");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-pink-500/25 bg-gradient-to-br from-pink-500/10 via-slate-900 to-amber-500/10 p-6 flex flex-col sm:flex-row items-center gap-6">
      <div className="w-32 h-32 rounded-2xl bg-white p-2 shrink-0 flex items-center justify-center shadow-lg">
        <img
          src={qrImageUrl}
          alt="QR code to follow @miles.with.avik on Instagram"
          width={120}
          height={120}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="space-y-2.5 text-center sm:text-left">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-300">
          <QrCode className="w-3.5 h-3.5" />
          Scan or Download QR
        </div>
        <h3 className="text-xl font-bold text-white">
          Follow {siteConfig.links.instagramHandle}
        </h3>
        <p className="text-xs sm:text-sm text-gray-300">
          Share this QR at rider meetups or save it to jump straight to{" "}
          <span className="text-pink-200 font-medium">
            instagram.com/miles.with.avik
          </span>
          .
        </p>

        <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs hover:bg-pink-200 transition"
          >
            <Download className="w-3.5 h-3.5" />
            {downloading ? "Preparing..." : "Download QR Code"}
          </button>

          <a
            href={siteConfig.links.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-pink-400/40 text-pink-200 font-semibold text-xs hover:bg-pink-500/15 transition"
          >
            <Instagram className="w-3.5 h-3.5" />
            Open Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
