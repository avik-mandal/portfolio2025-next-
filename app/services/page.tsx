"use client";

import React, { useState } from "react";
import {
  Check,
  ArrowRight,
  Clock,
  Star,
  Calendar,
  FileDown,
  Award,
  Code2,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CostEstimatorWidget from "@/components/CostEstimatorWidget";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export default function Services() {
  const [guideEmail, setGuideEmail] = useState("");
  const [guideUnlocked, setGuideUnlocked] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleLeadMagnet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideEmail.trim()) return;
    trackEvent("lead_magnet_download", { guide: "website_cost_guide_2027" });
    setGuideUnlocked(true);
    setGuideEmail("");
  };

  return (
    <section id="services" className="relative py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Header + Trust Badges */}
        <div className="space-y-8">
          <SectionHeading
            title="Freelance"
            highlight="Packages"
            subtitle="Transparent starting prices, fast delivery, and Lighthouse 90+ quality for businesses in Durgapur & across India"
            headingLevel="h2"
            titleSize="lg"
            highlightColor="gradient-pink"
          />

          <div className="flex flex-wrap justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {siteConfig.developerStats.availabilityText}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-xs sm:text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              MCA ({siteConfig.developerStats.mcaCgpa})
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-xs sm:text-sm font-semibold">
              <Award className="w-4 h-4 text-amber-400" />
              {siteConfig.developerStats.nccRank}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 text-xs sm:text-sm font-semibold">
              <Code2 className="w-4 h-4 text-purple-400" />
              {siteConfig.developerStats.projectsCompleted} Projects
            </span>
          </div>
        </div>

        {/* 6 Service Packages */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((pkg) => (
            <article
              key={pkg.id}
              className="relative rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 p-6 flex flex-col justify-between transition-all hover:-translate-y-1"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${pkg.gradient} text-slate-950`}
                  >
                    {pkg.startingPrice}+
                  </span>
                  {pkg.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/10 text-cyan-300 border border-white/10">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-400 text-sm mb-5">{pkg.desc}</p>

                <ul className="space-y-2.5 mb-6">
                  {pkg.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2 text-gray-200 text-xs sm:text-sm"
                    >
                      <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <Clock className="w-4 h-4 text-pink-400" />
                  <span>Delivery:</span>
                  <strong className="text-white">{pkg.deliveryTime}</strong>
                </div>

                <a
                  href="#contact"
                  onClick={() =>
                    trackEvent("hire_me_click", {
                      source: `service_pkg_${pkg.id}`,
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:opacity-95 transition"
                >
                  Get a Quote <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Instant Website Cost Estimator */}
        <CostEstimatorWidget />

        {/* Book 15-min Call + Lead Magnet */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Calendly Placeholder */}
          <div className="rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-blue-500/10 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <Calendar className="w-4 h-4" />
                Free Discovery Call
              </div>
              <h3 className="text-2xl font-bold text-white">
                Book a free 15-minute call
              </h3>
              <p className="text-sm text-gray-300">
                Not sure which package fits? Let&apos;s discuss your website idea,
                timeline, and exact budget over a quick 15-minute call.
              </p>
            </div>

            <a
              href={siteConfig.links.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("calendly_click", { source: "services_section" })
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold text-sm hover:bg-cyan-300 transition self-start"
            >
              <Calendar className="w-4 h-4" />
              Schedule on Calendly
            </a>
          </div>

          {/* Website Cost Guide 2027 Lead Magnet */}
          <div className="rounded-3xl border border-amber-400/25 bg-gradient-to-br from-amber-500/10 via-slate-900 to-pink-500/10 p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <FileDown className="w-4 h-4" />
                Free PDF Guide
              </div>
              <h3 className="text-2xl font-bold text-white">
                Free &ldquo;Website Cost Guide 2027&rdquo;
              </h3>
              <p className="text-sm text-gray-300">
                Enter your email to unlock the 2027 Indian website pricing
                breakdown, hidden cost checklist, and timeline estimator.
              </p>
            </div>

            {guideUnlocked ? (
              <div className="space-y-3">
                <p className="text-sm text-emerald-300 font-semibold">
                  Unlocked! Open or print/save as PDF below:
                </p>
                <a
                  href={siteConfig.links.costGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-sm"
                >
                  <FileDown className="w-4 h-4" />
                  Open Website Cost Guide 2027
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleLeadMagnet}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="lead-magnet-email" className="visually-hidden">
                  Your email address
                </label>
                <input
                  id="lead-magnet-email"
                  type="email"
                  required
                  value={guideEmail}
                  onChange={(e) => setGuideEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-sm shrink-0"
                >
                  Get Free Guide
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Testimonials */}
        <div className="space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-white text-center">
            Client &amp; Peer Testimonials
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {siteConfig.testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-3 border-t border-white/10">
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-xs text-gray-400">
                    {t.role}, {t.company} •{" "}
                    <span className="text-cyan-300">{t.project}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Client FAQ */}
        <div className="max-w-3xl mx-auto space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-white text-center mb-6">
            Frequently Asked Questions
          </h3>
          {siteConfig.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-white text-sm sm:text-base"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-cyan-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-gray-300 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
