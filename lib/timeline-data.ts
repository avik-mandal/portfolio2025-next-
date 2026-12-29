export interface TimelineCity {
  id: string;
  name: string;
  state: string;
  lat: number;
  lng: number;
  visits: number;
  tag: string;
  corridor: "bengal" | "north" | "west";
  storySlug?: string;
}

export interface TimelineRoute {
  id: string;
  label: string;
  corridor: "bengal" | "north" | "west";
  cityIds: string[];
  color: string;
  distanceLabel: string;
}

/**
 * Anonymized city & route summary extracted from Google Maps Timeline.json
 * (4,399 timeline entries • 2025–2026 footprint across India).
 */
export const timelineSummary = {
  totalEntriesAnalyzed: 4399,
  uniqueGridRegions: 79,
  citiesMapped: 13,
  topCorridors: [
    "Durgapur ↔ Kharagpur / Kolkata (WB)",
    "Durgapur → Varanasi → Prayagraj (NH-19)",
    "Durgapur → Nagpur → Mumbai (Cross-India)",
  ],
};

export const timelineCities: TimelineCity[] = [
  {
    id: "durgapur",
    name: "Durgapur",
    state: "West Bengal",
    lat: 23.54,
    lng: 87.31,
    visits: 1031,
    tag: "Home Base & Studio",
    corridor: "bengal",
    storySlug: "durgapur-to-mumbai-himalayan-450",
  },
  {
    id: "asansol",
    name: "Asansol",
    state: "West Bengal",
    lat: 23.68,
    lng: 87.01,
    visits: 5,
    tag: "NH-19 Gateway",
    corridor: "north",
  },
  {
    id: "dhanbad",
    name: "Dhanbad",
    state: "Jharkhand",
    lat: 23.79,
    lng: 86.42,
    visits: 3,
    tag: "Coal Belt Highway",
    corridor: "north",
  },
  {
    id: "gaya",
    name: "Gaya",
    state: "Bihar",
    lat: 24.81,
    lng: 85.0,
    visits: 4,
    tag: "Grand Trunk Stretch",
    corridor: "north",
  },
  {
    id: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    lat: 25.31,
    lng: 83.0,
    visits: 25,
    tag: "Ganga Ghats Dawn Run",
    corridor: "north",
    storySlug: "durgapur-to-varanasi-ghats-ride",
  },
  {
    id: "prayagraj",
    name: "Prayagraj",
    state: "Uttar Pradesh",
    lat: 25.45,
    lng: 81.83,
    visits: 7,
    tag: "Sangam Highway Stop",
    corridor: "north",
  },
  {
    id: "bankura",
    name: "Bankura",
    state: "West Bengal",
    lat: 23.22,
    lng: 87.08,
    visits: 9,
    tag: "Red-Soil Backroads",
    corridor: "bengal",
  },
  {
    id: "bishnupur",
    name: "Bishnupur",
    state: "West Bengal",
    lat: 23.09,
    lng: 87.28,
    visits: 13,
    tag: "Terracotta Trails",
    corridor: "bengal",
  },
  {
    id: "kharagpur",
    name: "Kharagpur & Midnapore",
    state: "West Bengal",
    lat: 22.34,
    lng: 87.34,
    visits: 177,
    tag: "BCA Alma Mater Route",
    corridor: "bengal",
    storySlug: "durgapur-to-digha-coastal-escape",
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    lat: 22.58,
    lng: 88.34,
    visits: 6,
    tag: "Metro Tech & Meetups",
    corridor: "bengal",
  },
  {
    id: "jamshedpur",
    name: "Jamshedpur",
    state: "Jharkhand",
    lat: 22.77,
    lng: 86.2,
    visits: 4,
    tag: "Steel City Transit",
    corridor: "west",
  },
  {
    id: "nagpur",
    name: "Nagpur–Jalgaon",
    state: "Maharashtra",
    lat: 20.74,
    lng: 78.4,
    visits: 6,
    tag: "Central India Expressway",
    corridor: "west",
    storySlug: "durgapur-to-mumbai-himalayan-450",
  },
  {
    id: "mumbai",
    name: "Mumbai & Navi Mumbai",
    state: "Maharashtra",
    lat: 19.11,
    lng: 73.01,
    visits: 37,
    tag: "Arabian Sea Finish",
    corridor: "west",
    storySlug: "durgapur-to-mumbai-himalayan-450",
  },
];

export const timelineRoutes: TimelineRoute[] = [
  {
    id: "north-corridor",
    label: "NH-19 North Run (Durgapur → Prayagraj)",
    corridor: "north",
    cityIds: ["durgapur", "asansol", "dhanbad", "gaya", "varanasi", "prayagraj"],
    color: "#22d3ee",
    distanceLabel: "660+ km",
  },
  {
    id: "west-corridor",
    label: "Cross-India West (Durgapur → Mumbai)",
    corridor: "west",
    cityIds: ["durgapur", "jamshedpur", "nagpur", "mumbai"],
    color: "#f59e0b",
    distanceLabel: "1,940 km",
  },
  {
    id: "bengal-circuit",
    label: "Bengal Circuit (Durgapur → Kharagpur / Kolkata)",
    corridor: "bengal",
    cityIds: ["durgapur", "bankura", "bishnupur", "kharagpur", "kolkata"],
    color: "#ec4899",
    distanceLabel: "420+ km",
  },
];
