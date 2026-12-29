"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Instagram,
  Facebook,
  Code2,
  Compass,
  Award,
  MapPin,
  Clock,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = () => setIsDesktop(window.innerWidth >= 768);
    setPrefersReducedMotion(motion.matches);
    resize();

    const onMotion = () => setPrefersReducedMotion(motion.matches);
    motion.addEventListener("change", onMotion);
    window.addEventListener("resize", resize);
    return () => {
      motion.removeEventListener("change", onMotion);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setMouse({ x: e.clientX, y: e.clientY }));
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [isDesktop, prefersReducedMotion]);

  const roles = useMemo(
    () => [
      "Web Developer (React, Next.js & TypeScript)",
      "Full-Stack Builder (Node.js, Laravel, Docker)",
      "Himalayan 450 Rider — Bike. Sapne. Miles.",
      "Freelance Web Developer in Durgapur, India",
    ],
    []
  );

  const [typedText, setTypedText] = useState(roles[0]);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(roles[0]);
      return;
    }

    const full = roles[roleIndex];
    let timeout: number;

    if (typedText.length < full.length) {
      timeout = window.setTimeout(() => {
        setTypedText(full.slice(0, typedText.length + 1));
      }, 55);
    } else {
      timeout = window.setTimeout(() => {
        setTypedText("");
        setRoleIndex((i) => (i + 1) % roles.length);
      }, 1900);
    }

    return () => clearTimeout(timeout);
  }, [typedText, roleIndex, roles, prefersReducedMotion]);

  const stats = [
    {
      icon: <Code2 className="w-5 h-5" />,
      value: siteConfig.developerStats.projectsCompleted,
      label: "Projects Shipped",
    },
    {
      icon: <Clock className="w-5 h-5" />,
      value: siteConfig.developerStats.experience,
      label: "Experience",
    },
    {
      icon: <Compass className="w-5 h-5 text-amber-400" />,
      value: siteConfig.rider.km2026,
      label: "Ridden in 2026",
    },
    {
      icon: <Award className="w-5 h-5" />,
      value: "NCC SUO",
      label: "A, B & C Certified",
    },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Hero section"
      className="relative min-h-[92vh] flex items-center justify-center px-4 sm:px-6 pt-28 pb-16 overflow-hidden"
    >
      {/* Cinematic dual-identity glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute w-[520px] h-[520px] rounded-full blur-3xl opacity-25 transition-transform duration-300"
          style={{
            background:
              "radial-gradient(circle, rgba(59,243,255,0.38), transparent 70%)",
            transform:
              prefersReducedMotion || !isDesktop
                ? "translate(5%, 5%)"
                : `translate(${mouse.x / 40}px, ${mouse.y / 40}px)`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 w-[480px] h-[480px] rounded-full blur-3xl opacity-25 transition-transform duration-300"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.34), transparent 70%)",
            transform:
              prefersReducedMotion || !isDesktop
                ? "translate(-5%, -5%)"
                : `translate(${-mouse.x / 45}px, ${-mouse.y / 45}px)`,
          }}
        />
      </div>

      <div className="w-full max-w-6xl mx-auto text-center relative z-10">
        {/* Availability + Location Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-cyan-500/25 mb-6 backdrop-blur-sm">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {siteConfig.developerStats.availabilityText}
          </span>
          <span className="text-white/20">•</span>
          <span className="inline-flex items-center gap-1 text-xs sm:text-sm text-gray-300">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            {siteConfig.brand.location}
          </span>
        </div>

        {/* Single Page H1 */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-4 text-white">
          <span className="bg-gradient-to-r from-white via-cyan-200 to-amber-200 bg-clip-text text-transparent">
            Avik Mandal
          </span>
        </h1>

        <div className="min-h-[2.75rem] md:min-h-[3.25rem] mb-4 flex items-center justify-center">
          <p
            className="text-lg sm:text-xl md:text-2xl font-bold text-cyan-200"
            aria-live="polite"
          >
            {typedText}
            {!prefersReducedMotion && (
              <span className="inline-block w-0.5 h-6 bg-cyan-400 ml-1 align-middle animate-pulse" />
            )}
          </p>
        </div>

        <p className="text-gray-300 max-w-3xl mx-auto mb-8 text-base md:text-lg px-2 leading-relaxed">
          Web Developer in Durgapur (MCA {siteConfig.developerStats.mcaCgpa}, BCA{" "}
          {siteConfig.developerStats.bcaPercent}, NCC SUO) crafting fast{" "}
          <strong className="text-white">React, Next.js &amp; Full-Stack</strong>{" "}
          products — and{" "}
          <strong className="text-amber-300">Royal Enfield Himalayan 450</strong>{" "}
          rider behind{" "}
          <span className="text-amber-200 font-semibold">
            {siteConfig.rider.brandName}
          </span>
          .{" "}
          <span className="italic text-gray-400">
            &ldquo;{siteConfig.rider.tagline}&rdquo;
          </span>
        </p>

        {/* Unified Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto mb-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-cyan-500/35 transition-all"
            >
              <div className="text-cyan-400 shrink-0">{stat.icon}</div>
              <div className="text-left">
                <div className="text-base sm:text-lg font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-[11px] sm:text-xs text-gray-400">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Primary Dual CTAs */}
        <div className="flex flex-col sm:flex-row gap-3.5 justify-center mb-8">
          <a
            href="#projects"
            className="group px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold flex items-center justify-center gap-2 hover:scale-[1.03] transition-transform shadow-lg shadow-cyan-500/25"
          >
            Explore Dev Projects
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            onClick={() => trackEvent("hire_me_click", { source: "hero" })}
            className="px-7 py-3.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 hover:bg-cyan-500/20 transition-all text-white font-semibold"
          >
            Hire Me / Free Quote
          </a>

          <a
            href="#rider"
            className="px-7 py-3.5 rounded-xl border border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20 transition-all text-amber-200 font-semibold"
          >
            Miles With Avik 🏍️
          </a>
        </div>

        {/* Social Row */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {[
            {
              href: siteConfig.links.instagramUrl,
              label: "Instagram @miles.with.avik",
              icon: Instagram,
              hover: "hover:border-pink-500/50 hover:text-pink-400",
            },
            {
              href: siteConfig.links.facebookUrl,
              label: "Facebook",
              icon: Facebook,
              hover: "hover:border-blue-500/50 hover:text-blue-400",
            },
            {
              href: siteConfig.links.githubUrl,
              label: "GitHub",
              icon: Github,
              hover: "hover:border-cyan-500/50 hover:text-cyan-400",
            },
            {
              href: siteConfig.links.linkedinUrl,
              label: "LinkedIn",
              icon: Linkedin,
              hover: "hover:border-blue-400/50 hover:text-blue-300",
            },
            {
              href: `mailto:${siteConfig.brand.email}`,
              label: "Email social@avikmandal.online",
              icon: Mail,
              hover: "hover:border-purple-500/50 hover:text-purple-400",
            },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                onClick={() =>
                  trackEvent("follow_click", { platform: s.label, source: "hero" })
                }
                className={`p-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 transition ${s.hover}`}
              >
                <Icon className="w-5 h-5" />
              </a>
            );
          })}
        </div>

        {/* Core Tech Stack Pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            "React",
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "PHP / Laravel",
            "MongoDB",
            "PostgreSQL",
            "Docker",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-gray-300 hover:text-cyan-300 hover:border-cyan-500/30 transition"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
