"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  XCircle,
  MessageCircle,
  Mail,
  Calendar,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE || "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE || "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_KEY || "";

type FormData = {
  name: string;
  contact: string;
  projectType: string;
  budget: string;
  message: string;
  honey: string;
};

type Toast = {
  id: number;
  type: "success" | "error";
  title: string;
  message?: string;
};

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const mountedAt = useRef<number>(Date.now());
  const toastId = useRef(0);

  const [form, setForm] = useState<FormData>({
    name: "",
    contact: "",
    projectType: "Business Website",
    budget: "₹15,000 – ₹30,000",
    message: "",
    honey: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [sending, setSending] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{
          projectType?: string;
          budget?: string;
          message?: string;
        }>
      ).detail;
      if (!detail) return;
      setForm((prev) => ({
        ...prev,
        projectType: detail.projectType || prev.projectType,
        budget: detail.budget || prev.budget,
        message: detail.message || prev.message,
      }));
    };
    window.addEventListener("avik:prefill-quote", onPrefill);
    return () => window.removeEventListener("avik:prefill-quote", onPrefill);
  }, []);

  const pushToast = (toast: Omit<Toast, "id">, ttl = 5000) => {
    const id = ++toastId.current;
    setToasts((t) => [{ id, ...toast }, ...t]);
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, ttl);
  };

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.contact.trim()) e.contact = "Email or WhatsApp number is required";
    if (!form.message.trim()) e.message = "Please describe your project";
    if (form.honey.trim()) e.honey = "Bot detected";
    if (Date.now() - mountedAt.current < 2000) e.honey = "Too fast";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onChange =
    (key: keyof FormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setErrors((err) => ({ ...err, [key]: undefined }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || !formRef.current) return;

    setSending(true);
    trackEvent("quote_form_submit", {
      project_type: form.projectType,
      budget: form.budget,
    });

    const whatsappSummary = `Hi Avik, I'm ${form.name} (${form.contact}).
Project Type: ${form.projectType}
Budget: ${form.budget}
Details: ${form.message}`;

    const waUrl = getWhatsAppUrl(whatsappSummary);

    try {
      if (SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY) {
        await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      }

      pushToast({
        type: "success",
        title: "Quote request ready!",
        message: `Sent to ${siteConfig.brand.email} & opening WhatsApp.`,
      });

      window.open(waUrl, "_blank", "noopener,noreferrer");

      setForm({
        name: "",
        contact: "",
        projectType: "Business Website",
        budget: "₹15,000 – ₹30,000",
        message: "",
        honey: "",
      });
    } catch {
      pushToast({
        type: "success",
        title: "Opening WhatsApp with your quote",
        message: `You can also email ${siteConfig.brand.email} directly.`,
      });
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Get a Free Quote"
      className="relative py-20 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        <SectionHeading
          title="Get a Free"
          highlight="Quote"
          subtitle={`Send your project details to ${siteConfig.brand.email} and continue instantly on WhatsApp`}
          headingLevel="h2"
          titleSize="lg"
          highlightColor="gradient-cyan"
        />

        <form
          ref={formRef}
          onSubmit={onSubmit}
          noValidate
          className="p-6 md:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl space-y-5"
        >
          {/* Honeypot */}
          <input
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            value={form.honey}
            onChange={onChange("honey")}
          />

          <input
            type="hidden"
            name="to_email"
            value={siteConfig.brand.email}
          />
          <input
            type="hidden"
            name="subject"
            value={`New Quote: ${form.projectType} (${form.budget})`}
          />

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quote-name"
                className="block text-xs font-semibold text-gray-300 mb-1.5"
              >
                Your Name *
              </label>
              <input
                id="quote-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={onChange("name")}
                placeholder="e.g. Rahul Sharma"
                aria-invalid={!!errors.name}
                className={`w-full px-4 py-3 rounded-xl bg-black/50 border ${
                  errors.name ? "border-rose-500" : "border-white/15"
                } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="quote-contact"
                className="block text-xs font-semibold text-gray-300 mb-1.5"
              >
                Email or WhatsApp Number *
              </label>
              <input
                id="quote-contact"
                name="email"
                type="text"
                required
                value={form.contact}
                onChange={onChange("contact")}
                placeholder="you@domain.com or +91 98..."
                aria-invalid={!!errors.contact}
                className={`w-full px-4 py-3 rounded-xl bg-black/50 border ${
                  errors.contact ? "border-rose-500" : "border-white/15"
                } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50`}
              />
              {errors.contact && (
                <p className="mt-1 text-xs text-rose-400">{errors.contact}</p>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="quote-type"
                className="block text-xs font-semibold text-gray-300 mb-1.5"
              >
                Project Type
              </label>
              <select
                id="quote-type"
                name="project_type"
                value={form.projectType}
                onChange={onChange("projectType")}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
              >
                <option value="Landing Page">Landing Page (₹7,999+)</option>
                <option value="Business Website">
                  Business Website (₹14,999+)
                </option>
                <option value="E-Commerce Store">
                  E-Commerce Store (₹29,999+)
                </option>
                <option value="Web App / Dashboard">
                  Web App / Dashboard (₹34,999+)
                </option>
                <option value="UI/UX Redesign">UI/UX Redesign (₹9,999+)</option>
                <option value="Speed & SEO Fix">
                  Speed &amp; SEO Fix (₹5,999+)
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="quote-budget"
                className="block text-xs font-semibold text-gray-300 mb-1.5"
              >
                Budget Range
              </label>
              <select
                id="quote-budget"
                name="budget"
                value={form.budget}
                onChange={onChange("budget")}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/15 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
              >
                <option value="₹5,000 – ₹10,000">₹5,000 – ₹10,000</option>
                <option value="₹15,000 – ₹30,000">₹15,000 – ₹30,000</option>
                <option value="₹30,000 – ₹60,000">₹30,000 – ₹60,000</option>
                <option value="₹60,000+ / International">
                  ₹60,000+ / International
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="quote-message"
              className="block text-xs font-semibold text-gray-300 mb-1.5"
            >
              Project Details *
            </label>
            <textarea
              id="quote-message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={onChange("message")}
              placeholder="Tell me about your business, goals, and target launch date..."
              aria-invalid={!!errors.message}
              className={`w-full px-4 py-3 rounded-xl bg-black/50 border ${
                errors.message ? "border-rose-500" : "border-white/15"
              } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50`}
            />
            {errors.message && (
              <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={sending}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:opacity-95 transition"
            >
              {sending ? "Submitting..." : "Get Free Quote & Open WhatsApp"}
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-300">
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:underline"
              >
                <Mail className="w-4 h-4" />
                {siteConfig.brand.email}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "contact_form_link" })
                }
                className="inline-flex items-center gap-1.5 text-emerald-300 hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Direct
              </a>
              <a
                href={siteConfig.links.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("calendly_click", { source: "contact_section" })
                }
                className="inline-flex items-center gap-1.5 text-amber-300 hover:underline"
              >
                <Calendar className="w-4 h-4" />
                15-min Call
              </a>
            </div>
          </div>
        </form>
      </div>

      {/* Toasts */}
      <div
        aria-live="polite"
        className="fixed right-4 bottom-20 z-[9999] flex flex-col gap-3"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`min-w-[260px] max-w-sm p-4 rounded-xl border shadow-xl backdrop-blur-md ${
              t.type === "success"
                ? "bg-emerald-600/95 border-emerald-400 text-slate-950"
                : "bg-rose-600/95 border-rose-400 text-white"
            }`}
          >
            <div className="flex gap-3">
              {t.type === "success" ? (
                <CheckCircle className="w-5 h-5 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0" />
              )}
              <div className="flex-1">
                <div className="font-bold text-sm">{t.title}</div>
                {t.message && <p className="text-xs mt-1">{t.message}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
