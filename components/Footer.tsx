"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  Instagram,
  Facebook,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "rider", label: "Rider" },
  { id: "social", label: "Social" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
      setScrolled(scrollTop > 40);

      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 140 && r.bottom >= 140) {
          setActive(s.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const onMove = (e: MouseEvent) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.15}px, ${dy * 0.15}px)`;
    };
    const reset = () => {
      btn.style.transform = "translate(0,0)";
    };
    btn.addEventListener("mousemove", onMove);
    btn.addEventListener("mouseleave", reset);
    return () => {
      btn.removeEventListener("mousemove", onMove);
      btn.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <footer
      className="relative mt-24 px-4 sm:px-6 pb-8"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-6xl mx-auto rounded-2xl border border-white/10 bg-slate-950/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
        <div
          className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden mb-6"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-400 transition-[width]"
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Brand */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400/30 to-blue-400/20 border border-cyan-400/40">
                <span className="text-white font-black text-base">AM</span>
              </div>
              <div>
                <div className="text-white font-bold">{siteConfig.brand.name}</div>
                <div className="text-xs text-cyan-300">
                  Web Developer &amp; Himalayan 450 Rider • {siteConfig.rider.tagline}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 pt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                {siteConfig.brand.location}
              </span>
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="text-cyan-300 hover:underline"
              >
                {siteConfig.brand.email}
              </a>
              <Link href="/links" className="text-amber-300 hover:underline">
                avikmandal.online/links
              </Link>
              <Link href="/blog" className="text-cyan-300 hover:underline">
                Blog &amp; Journal
              </Link>
            </div>
          </div>

          {/* Section Dots */}
          <nav aria-label="Footer section navigation" className="flex gap-2.5">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() =>
                  document
                    .getElementById(s.id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                aria-label={`Jump to ${s.label}`}
                title={s.label}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  active === s.id
                    ? "bg-cyan-400 scale-125 shadow-[0_0_10px_rgba(59,243,255,0.9)]"
                    : "bg-white/20 hover:bg-cyan-400/60"
                }`}
              />
            ))}
          </nav>

          {/* Social + Back to Top */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {[
              {
                href: siteConfig.links.instagramUrl,
                label: "Instagram",
                icon: <Instagram className="w-4 h-4" />,
              },
              {
                href: siteConfig.links.facebookUrl,
                label: "Facebook",
                icon: <Facebook className="w-4 h-4" />,
              },
              {
                href: siteConfig.links.githubUrl,
                label: "GitHub",
                icon: <Github className="w-4 h-4" />,
              },
              {
                href: siteConfig.links.linkedinUrl,
                label: "LinkedIn",
                icon: <Linkedin className="w-4 h-4" />,
              },
              {
                href: `mailto:${siteConfig.brand.email}`,
                label: "Email",
                icon: <Mail className="w-4 h-4" />,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                onClick={() =>
                  trackEvent("follow_click", { platform: item.label, source: "footer" })
                }
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:bg-white/10 transition"
              >
                {item.icon}
              </a>
            ))}

            <button
              ref={btnRef}
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className={`ml-1 p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 shadow-lg hover:scale-105 transition ${
                scrolled ? "opacity-100" : "opacity-85"
              }`}
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {siteConfig.brand.name} • Durgapur, West Bengal •{" "}
        {siteConfig.brand.email}
      </p>
    </footer>
  );
}
