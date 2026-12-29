"use client";

import { siteConfig } from "./site-config";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type TrackEventName =
  | "hire_me_click"
  | "whatsapp_click"
  | "quote_form_submit"
  | "follow_click"
  | "lead_magnet_download"
  | "calendly_click"
  | "share_click";

/**
 * Dispatches conversion events to Google Analytics 4 and Meta Pixel when configured.
 */
export function trackEvent(
  eventName: TrackEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  if (siteConfig.analytics.ga4MeasurementId && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  if (siteConfig.analytics.metaPixelId && typeof window.fbq === "function") {
    const pixelEvent =
      eventName === "quote_form_submit"
        ? "Lead"
        : eventName === "whatsapp_click" || eventName === "hire_me_click"
          ? "Contact"
          : "ViewContent";
    window.fbq("trackCustom", eventName, params);
    if (pixelEvent !== "ViewContent") {
      window.fbq("track", pixelEvent, params);
    }
  }
}
