"use client";

import React, { useMemo, useState } from "react";
import { Calculator, MessageCircle, ArrowRight, Check } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

type BaseType = {
  id: string;
  label: string;
  basePrice: number;
  baseDays: number;
};

const BASE_TYPES: BaseType[] = [
  { id: "landing", label: "Landing Page", basePrice: 7999, baseDays: 4 },
  { id: "business", label: "Business Website", basePrice: 14999, baseDays: 8 },
  { id: "ecommerce", label: "E-Commerce Store", basePrice: 29999, baseDays: 16 },
  { id: "webapp", label: "Web App / Dashboard", basePrice: 34999, baseDays: 24 },
];

const ADDONS = [
  { id: "seo", label: "Technical SEO + Schema Pack", price: 3500, days: 2 },
  { id: "auth", label: "Auth + Database (MongoDB/Postgres)", price: 7500, days: 4 },
  { id: "payment", label: "Razorpay / Stripe Payments", price: 5000, days: 3 },
  { id: "motion", label: "Cinematic Framer Motion UI", price: 4000, days: 2 },
  { id: "urgent", label: "Priority Fast Delivery", price: 4500, days: -3 },
];

export default function CostEstimatorWidget() {
  const [baseId, setBaseId] = useState("business");
  const [pages, setPages] = useState(5);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(["seo"]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const base = BASE_TYPES.find((b) => b.id === baseId) ?? BASE_TYPES[1];
    const extraPages = Math.max(0, pages - (base.id === "landing" ? 1 : 4));
    const pagesCost = extraPages * 1500;

    const addonSum = selectedAddons.reduce((acc, id) => {
      const a = ADDONS.find((x) => x.id === id);
      return acc + (a ? a.price : 0);
    }, 0);

    const addonDays = selectedAddons.reduce((acc, id) => {
      const a = ADDONS.find((x) => x.id === id);
      return acc + (a ? a.days : 0);
    }, 0);

    const minTotal = base.basePrice + pagesCost + addonSum;
    const maxTotal = Math.round((minTotal * 1.2) / 500) * 500;
    const days = Math.max(3, base.baseDays + Math.ceil(extraPages / 2) + addonDays);

    return { base, minTotal, maxTotal, days };
  }, [baseId, pages, selectedAddons]);

  const addonNames = selectedAddons
    .map((id) => ADDONS.find((a) => a.id === id)?.label)
    .filter(Boolean)
    .join(", ");

  const whatsappMessage = `Hi Avik, I used your Website Cost Estimator:
• Type: ${estimate.base.label}
• Pages: ${pages}
• Add-ons: ${addonNames || "None"}
• Estimated Budget: ₹${estimate.minTotal.toLocaleString("en-IN")} – ₹${estimate.maxTotal.toLocaleString("en-IN")} (~${estimate.days} days)
Can we discuss this?`;

  const prefillQuoteForm = () => {
    trackEvent("hire_me_click", { source: "cost_estimator_prefill" });
    const event = new CustomEvent("avik:prefill-quote", {
      detail: {
        projectType: estimate.base.label,
        budget:
          estimate.minTotal < 12000
            ? "₹5,000 – ₹10,000"
            : estimate.minTotal < 30000
              ? "₹15,000 – ₹30,000"
              : estimate.minTotal < 60000
                ? "₹30,000 – ₹60,000"
                : "₹60,000+ / International",
        message: `Estimated via Website Cost Calculator: ${estimate.base.label}, ${pages} pages, Add-ons: ${
          addonNames || "None"
        }. Estimated range: ₹${estimate.minTotal.toLocaleString(
          "en-IN"
        )} – ₹${estimate.maxTotal.toLocaleString("en-IN")}.`,
      },
    });
    window.dispatchEvent(event);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-slate-900/95 via-cyan-950/15 to-slate-900/95 p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1">
            <Calculator className="w-4 h-4" />
            Instant Cost Estimator
          </div>
          <h3 className="text-2xl font-bold text-white">
            Calculate Your Website Cost in Seconds
          </h3>
        </div>
        <span className="text-xs text-gray-400">
          Transparent INR pricing • No hidden fees
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="lg:col-span-2 space-y-5">
          {/* Base Type */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              1. Project Type
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {BASE_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setBaseId(t.id)}
                  className={`p-3 rounded-xl border text-left transition ${
                    baseId === t.id
                      ? "bg-cyan-500/20 border-cyan-400 text-white"
                      : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                  }`}
                >
                  <div className="text-xs font-bold">{t.label}</div>
                  <div className="text-[11px] text-cyan-300 mt-0.5">
                    from ₹{t.basePrice.toLocaleString("en-IN")}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Pages Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="estimator-pages"
                className="text-xs font-semibold uppercase tracking-wider text-gray-400"
              >
                2. Number of Pages / Screens
              </label>
              <span className="text-sm font-bold text-cyan-300">
                {pages} {pages === 1 ? "Page" : "Pages"}
              </span>
            </div>
            <input
              id="estimator-pages"
              type="range"
              min={1}
              max={15}
              value={pages}
              onChange={(e) => setPages(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Add-ons */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              3. Features &amp; Add-ons
            </span>
            <div className="flex flex-wrap gap-2">
              {ADDONS.map((a) => {
                const active = selectedAddons.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleAddon(a.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition ${
                      active
                        ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200"
                        : "bg-white/5 border-white/10 text-gray-300 hover:bg-white/10"
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                    {a.label} (+₹{a.price.toLocaleString("en-IN")})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Result Card */}
        <div className="rounded-2xl border border-cyan-400/30 bg-black/50 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Estimated Investment
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white">
              ₹{estimate.minTotal.toLocaleString("en-IN")} – ₹
              {estimate.maxTotal.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-cyan-300 font-semibold">
              Estimated Delivery: ~{estimate.days} days
            </div>
            <p className="text-[11px] text-gray-400 pt-1">
              Includes mobile-first UI, Lighthouse 90+ optimization, and basic
              deployment setup.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { source: "cost_estimator" })
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition"
            >
              <MessageCircle className="w-4 h-4" />
              Send Estimate on WhatsApp
            </a>

            <button
              type="button"
              onClick={prefillQuoteForm}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-200 font-semibold text-xs sm:text-sm hover:bg-cyan-500/20 transition"
            >
              Pre-fill Quote Form <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
