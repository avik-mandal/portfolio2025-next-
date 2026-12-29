"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Compass, ArrowRight, Navigation } from "lucide-react";
import {
  timelineCities,
  timelineRoutes,
  timelineSummary,
  TimelineCity,
} from "@/lib/timeline-data";

type FilterCorridor = "all" | "bengal" | "north" | "west";

// Geographic projection bounds for Central/East/West India corridor
const BOUNDS = {
  minLat: 17.5,
  maxLat: 26.8,
  minLng: 71.5,
  maxLng: 89.8,
  width: 800,
  height: 440,
};

function project(lat: number, lng: number) {
  const x =
    ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) *
      (BOUNDS.width - 80) +
    40;
  const y =
    ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) *
      (BOUNDS.height - 80) +
    40;
  return { x, y };
}

export default function RideRouteMap() {
  const [corridor, setCorridor] = useState<FilterCorridor>("all");
  const [selectedCity, setSelectedCity] = useState<TimelineCity>(
    timelineCities[0]
  );

  const cityById = useMemo(
    () => new Map(timelineCities.map((c) => [c.id, c])),
    []
  );

  const visibleRoutes =
    corridor === "all"
      ? timelineRoutes
      : timelineRoutes.filter((r) => r.corridor === corridor);

  const visibleCities =
    corridor === "all"
      ? timelineCities
      : timelineCities.filter(
          (c) => c.corridor === corridor || c.id === "durgapur"
        );

  return (
    <div className="rounded-3xl border border-amber-400/25 bg-slate-950/90 p-5 sm:p-8 space-y-6 shadow-2xl">
      {/* Header + Corridor Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-1">
            <Navigation className="w-3.5 h-3.5" />
            Google Maps Timeline Footprint ({timelineSummary.totalEntriesAnalyzed.toLocaleString()} points)
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Interactive India Ride Route Map
          </h3>
          <p className="text-xs sm:text-sm text-gray-400">
            Click any city pin across {timelineSummary.citiesMapped} mapped stops
            to inspect visits and ride logs.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Route corridor filter">
          {[
            { id: "all", label: "All 13 Cities" },
            { id: "west", label: "Mumbai Run" },
            { id: "north", label: "Varanasi NH-19" },
            { id: "bengal", label: "Bengal Circuit" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={corridor === tab.id}
              onClick={() => setCorridor(tab.id as FilterCorridor)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                corridor === tab.id
                  ? "bg-amber-400 text-slate-950"
                  : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map + Details Grid */}
      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-[#050812] p-3 relative overflow-hidden">
          <svg
            viewBox={`0 0 ${BOUNDS.width} ${BOUNDS.height}`}
            role="img"
            aria-label="Interactive ride route map from Durgapur to Mumbai, Varanasi, and Kolkata"
            className="w-full h-auto"
          >
            <defs>
              <radialGradient id="mapGlow" cx="70%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#050812" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width={BOUNDS.width} height={BOUNDS.height} fill="url(#mapGlow)" rx="16" />

            {/* Subtle lat/lng grid */}
            {[100, 200, 300, 400, 500, 600, 700].map((gx) => (
              <line
                key={`gx-${gx}`}
                x1={gx}
                y1={20}
                x2={gx}
                y2={BOUNDS.height - 20}
                stroke="rgba(255,255,255,0.04)"
                strokeDasharray="4 6"
              />
            ))}
            {[80, 160, 240, 320, 400].map((gy) => (
              <line
                key={`gy-${gy}`}
                x1={20}
                y1={gy}
                x2={BOUNDS.width - 20}
                y2={gy}
                stroke="rgba(255,255,255,0.04)"
                strokeDasharray="4 6"
              />
            ))}

            {/* Route polylines */}
            {visibleRoutes.map((route) => {
              const pts = route.cityIds
                .map((id) => cityById.get(id))
                .filter((c): c is TimelineCity => Boolean(c))
                .map((c) => {
                  const p = project(c.lat, c.lng);
                  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                })
                .join(" ");

              return (
                <polyline
                  key={route.id}
                  points={pts}
                  fill="none"
                  stroke={route.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="8 6"
                  opacity="0.85"
                />
              );
            })}

            {/* City pins */}
            {visibleCities.map((city) => {
              const { x, y } = project(city.lat, city.lng);
              const isSelected = selectedCity.id === city.id;
              const isHome = city.id === "durgapur";

              return (
                <g
                  key={city.id}
                  transform={`translate(${x}, ${y})`}
                  onClick={() => setSelectedCity(city)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${city.name}, ${city.state}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedCity(city);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      r="16"
                      fill={isHome ? "#22d3ee" : "#f59e0b"}
                      opacity="0.25"
                    />
                  )}
                  <circle
                    r={isHome ? 8 : isSelected ? 7 : 5.5}
                    fill={isHome ? "#22d3ee" : isSelected ? "#fbbf24" : "#ffffff"}
                    stroke="#050812"
                    strokeWidth="2"
                  />
                  <text
                    x="10"
                    y="4"
                    fontSize="11"
                    fontWeight={isSelected || isHome ? "800" : "600"}
                    fill={isSelected ? "#fbbf24" : "#e2e8f0"}
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Route Legend */}
          <div className="flex flex-wrap gap-3 px-2 pt-2 text-[11px] text-gray-300">
            {visibleRoutes.map((r) => (
              <span key={r.id} className="inline-flex items-center gap-1.5">
                <span
                  className="w-3 h-1 rounded-full"
                  style={{ backgroundColor: r.color }}
                />
                {r.label} ({r.distanceLabel})
              </span>
            ))}
          </div>
        </div>

        {/* Selected City Inspector */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
              <MapPin className="w-3.5 h-3.5" />
              {selectedCity.state}
            </div>

            <h4 className="text-2xl font-black text-white">
              {selectedCity.name}
            </h4>
            <p className="text-sm text-cyan-300 font-semibold">
              {selectedCity.tag}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                <div className="text-[11px] text-gray-400">Timeline Visits</div>
                <div className="text-lg font-bold text-white">
                  {selectedCity.visits}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                <div className="text-[11px] text-gray-400">Coordinates</div>
                <div className="text-xs font-mono text-gray-200 mt-1">
                  {selectedCity.lat.toFixed(2)}, {selectedCity.lng.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="pt-2 space-y-1.5">
              <div className="text-xs font-semibold text-gray-400 uppercase">
                Quick Jump
              </div>
              <div className="flex flex-wrap gap-1.5">
                {visibleCities.slice(0, 8).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCity(c)}
                    className={`px-2.5 py-1 rounded-lg text-xs transition ${
                      selectedCity.id === c.id
                        ? "bg-amber-400 text-slate-950 font-bold"
                        : "bg-white/5 text-gray-300 hover:bg-white/10"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {selectedCity.storySlug ? (
            <Link
              href={`/rides/${selectedCity.storySlug}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-xs sm:text-sm"
            >
              <Compass className="w-4 h-4" />
              Read {selectedCity.name} Ride Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <a
              href="#social"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-white/5 text-white font-semibold text-xs sm:text-sm hover:bg-white/10"
            >
              Watch Reels from this Route
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
