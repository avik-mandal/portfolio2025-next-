"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Sparkles,
  Send,
  Github,
  Linkedin,
  Instagram,
  Facebook,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const MENU = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Rider", href: "#rider" },
  { name: "Social", href: "#social" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const sections = useMemo(() => MENU.map((m) => m.href.slice(1)), []);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);

      if (!isHome) return;
      const found = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 140 && r.bottom >= 140;
      });
      if (found) setActive(found);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections, isHome]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }> = [];

    const init = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const colors = ["#3bf3ff", "#6dd5ed", "#f59e0b"];
      particles = Array.from({ length: 32 }).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.y < 0) p.y = h;
        if (p.x > w) p.x = 0;
        if (p.y > h) p.y = 0;
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      rafRef.current = requestAnimationFrame(frame);
    };

    init();
    rafRef.current = requestAnimationFrame(frame);
    window.addEventListener("resize", init);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", init);
    };
  }, [prefersReducedMotion]);

  const handleNavClick = useCallback(
    (href: string) => {
      setOpen(false);
      if (isHome) {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [isHome]
  );

  const socialIcons = [
    {
      href: siteConfig.links.instagramUrl,
      label: "Instagram @miles.with.avik",
      icon: Instagram,
    },
    {
      href: siteConfig.links.facebookUrl,
      label: "Facebook Avik Mandal",
      icon: Facebook,
    },
    {
      href: siteConfig.links.githubUrl,
      label: "GitHub avik-mandal",
      icon: Github,
    },
    {
      href: siteConfig.links.linkedinUrl,
      label: "LinkedIn Avik Mandal",
      icon: Linkedin,
    },
  ];

  return (
    <header className="fixed top-3 left-3 right-3 z-[999]">
      <div className="max-w-7xl mx-auto relative">
        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] overflow-hidden rounded-t-2xl z-20">
          <div
            className="h-full transition-[width] duration-150"
            style={{
              width: `${progress}%`,
              background:
                "linear-gradient(90deg, rgba(34,211,238,0.95), rgba(245,158,11,0.9))",
            }}
          />
        </div>

        <div
          className="relative rounded-2xl border px-4 py-2.5 flex items-center justify-between gap-3"
          style={{
            background: scrolled
              ? "rgba(8,12,20,0.95)"
              : "rgba(8,12,20,0.82)",
            backdropFilter: "blur(16px)",
            borderColor: scrolled
              ? "rgba(34,211,238,0.22)"
              : "rgba(255,255,255,0.09)",
            boxShadow: "0 10px 36px rgba(0,0,0,0.45)",
          }}
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl"
          />

          {/* Brand */}
          <Link
            href="/"
            className="relative z-10 flex items-center gap-2.5 font-black text-white text-base sm:text-lg tracking-tight shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-400/40 flex items-center justify-center text-xs font-black text-cyan-300">
              AM
            </span>
            <span>Avik Mandal</span>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary"
            className="relative z-10 hidden lg:flex items-center gap-1"
          >
            {MENU.map((item) => {
              const id = item.href.slice(1);
              const isActive = isHome && active === id;
              const target = isHome ? item.href : `/${item.href}`;
              return isHome ? (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${
                    isActive
                      ? "text-cyan-300 bg-cyan-400/15"
                      : "text-gray-200 hover:text-cyan-300 hover:bg-white/5"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <Sparkles size={11} className="inline ml-1" aria-hidden="true" />
                  )}
                </button>
              ) : (
                <Link
                  key={id}
                  href={target}
                  className="px-3 py-1.5 rounded-full text-sm font-semibold text-gray-200 hover:text-cyan-300 hover:bg-white/5 transition"
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Social Icons + Hire Me + Mobile Toggle */}
          <div className="relative z-10 flex items-center gap-2">
            <div className="hidden xl:flex items-center gap-1.5 mr-1">
              {socialIcons.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    onClick={() =>
                      trackEvent("follow_click", { platform: s.label, source: "navbar" })
                    }
                    className="p-2 rounded-lg text-gray-300 hover:text-cyan-300 hover:bg-white/10 transition"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <Link
              href={isHome ? "#contact" : "/#contact"}
              onClick={(e) => {
                trackEvent("hire_me_click", { source: "navbar" });
                if (isHome) {
                  e.preventDefault();
                  handleNavClick("#contact");
                }
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-md shadow-cyan-500/20 hover:scale-105 transition"
            >
              Hire Me <Send size={13} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpen((s) => !s)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="mt-2 rounded-2xl overflow-hidden bg-slate-950/95 backdrop-blur-xl border border-white/10 lg:hidden p-3 space-y-1">
            {MENU.map((item) =>
              isHome ? (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-white hover:bg-white/10"
                >
                  {item.name}
                </button>
              ) : (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  onClick={() => setOpen(false)}
                  className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-white hover:bg-white/10"
                >
                  {item.name}
                </Link>
              )
            )}

            <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                {socialIcons.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="p-2 rounded-lg bg-white/5 text-gray-300 hover:text-cyan-300"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>

              <Link
                href={isHome ? "#contact" : "/#contact"}
                onClick={(e) => {
                  trackEvent("hire_me_click", { source: "mobile_menu" });
                  if (isHome) {
                    e.preventDefault();
                    handleNavClick("#contact");
                  } else {
                    setOpen(false);
                  }
                }}
                className="px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950"
              >
                Hire Me
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
