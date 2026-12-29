export type ProjectCategory = "All" | "Frontend" | "Full-Stack" | "UI";

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  desc: string;
  tags: string[];
  gradient: string;
  demo?: string;
  repo: string;
  image: string;
  screenshots: string[];
  stack: string[];
  problem: string;
  solution: string;
  result: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  project: string;
  rating: number;
}

export interface ServicePackage {
  id: string;
  name: string;
  startingPrice: string;
  deliveryTime: string;
  badge?: string;
  desc: string;
  gradient: string;
  inclusions: string[];
}

export interface RideStory {
  slug: string;
  title: string;
  route: string;
  distanceKm: string;
  duration: string;
  date: string;
  bike: string;
  coverImage: string;
  summary: string;
  highlights: string[];
  story: string[];
  reelUrl: string;
  reelEmbedUrl?: string;
}

export interface SocialReelItem {
  id: string;
  title: string;
  caption: string;
  views: string;
  duration: string;
  permalink: string;
  embedUrl?: string;
  thumbnail: string;
  location: string;
}

export interface FacebookPostItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  permalink: string;
  embedUrl?: string;
  image: string;
}

export interface GithubRepoFallback {
  id: number;
  name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * ============================================================================
 * CENTRAL SITE CONFIGURATION — EDIT EVERYTHING FROM THIS ONE FILE
 * ============================================================================
 * Update your LinkedIn URL, WhatsApp number, prices, Calendly link,
 * follower counts, testimonials, API tokens, and analytics IDs below.
 */
export const siteConfig = {
  brand: {
    name: "Avik Mandal",
    shortName: "AM",
    domain: "https://avikmandal.online",
    title: "Avik Mandal — Web Developer & Himalayan 450 Rider | Durgapur",
    description:
      "Avik Mandal is a Web Developer in Durgapur, West Bengal (MCA 7.89 CGPA, BCA 79%, NCC SUO) specializing in React, Next.js, TypeScript, Node.js & Laravel, and a Royal Enfield Himalayan 450 rider behind Miles With Avik — Bike. Sapne. Miles.",
    location: "Durgapur, West Bengal, India",
    email: "social@avikmandal.online",
    ogImage: "/images/himalayan-og.svg",
    avatarImage: "/images/avatar-avik.svg",
  },

  // 1. SOCIAL & CONTACT LINKS (EDIT THESE)
  links: {
    linkedinUrl: "https://www.linkedin.com/in/avik-mandal-a901b7294", // [PASTE YOUR LINKEDIN URL HERE]
    githubUsername: "avik-mandal",
    githubUrl: "https://github.com/avik-mandal",
    instagramHandle: "@miles.with.avik",
    instagramUrl: "https://www.instagram.com/miles.with.avik/",
    facebookUrl: "https://www.facebook.com/avik.mandal.9210",
    whatsappNumber: "918926194726", // Country code + number without '+' or spaces
    whatsappDefaultMessage: "Hi Avik, I need a website",
    calendlyUrl: "https://calendly.com/avikmandal/15min", // [PASTE YOUR CALENDLY LINK HERE]
    resumePdfUrl: "/resume.pdf",
    costGuideUrl: "/website-cost-guide-2027.html",
  },

  // 2. API TOKENS (PASTE TOKENS WHEN READY — BEAUTIFUL FALLBACKS SHOW UNTIL THEN)
  tokens: {
    instagramAccessToken: "", // Instagram Graph API User/Page token for @miles.with.avik
    facebookPageAccessToken: "", // Facebook Graph API Page access token
    facebookPageId: "", // Facebook Page ID for avik.mandal.9210
    githubToken: "", // Optional GitHub PAT to raise API rate limit
  },

  // 3. ANALYTICS & PIXELS (PASTE IDS WHEN READY)
  analytics: {
    ga4MeasurementId: "", // e.g. "G-XXXXXXXXXX"
    metaPixelId: "", // e.g. "123456789012345"
  },

  // 4. DEVELOPER & RIDER STATS
  developerStats: {
    projectsCompleted: "20+",
    experience: "1+ Year",
    mcaCgpa: "7.89 CGPA",
    bcaPercent: "79%",
    nccRank: "NCC SUO (A, B & C)",
    availabilityText: "Available for freelance work",
  },

  rider: {
    brandName: "Miles With Avik",
    bike: "Royal Enfield Himalayan 450",
    tagline: "Bike. Sapne. Miles.",
    km2026: "20,362 km",
    cities: "13 Cities",
    rides: "400 Rides",
    dailyReelTime: "Daily reel 7 PM",
  },

  // 5. FOLLOWER COUNTS (EDITABLE IN THIS CONFIG)
  followerCounts: {
    instagram: "12.4K",
    facebook: "4.8K",
    github: "45+",
    monthlyViews: "250K+",
  },

  // 6. FREELANCE SERVICE PACKAGES & STARTING PRICES
  services: [
    {
      id: "landing-page",
      name: "Landing Page",
      startingPrice: "₹7,999",
      deliveryTime: "3–5 days",
      badge: "Fast Launch",
      desc: "High-converting single-page site built for speed, SEO, and mobile leads.",
      gradient: "from-cyan-500 to-blue-500",
      inclusions: [
        "Mobile-first responsive UI (Next.js / Tailwind)",
        "WhatsApp + Email lead capture form",
        "On-page SEO & Open Graph setup",
        "Lighthouse 90+ performance tuning",
      ],
    },
    {
      id: "business-website",
      name: "Business Website",
      startingPrice: "₹14,999",
      deliveryTime: "7–10 days",
      badge: "Most Popular",
      desc: "Multi-page brand website for local businesses, clinics, agencies, and creators.",
      gradient: "from-blue-500 to-indigo-500",
      inclusions: [
        "Up to 6 custom pages + CMS/config",
        "Local SEO schema (Durgapur / India)",
        "Google Analytics 4 & Meta Pixel ready",
        "1 month free post-launch support",
      ],
    },
    {
      id: "ecommerce",
      name: "E-Commerce Store",
      startingPrice: "₹29,999",
      deliveryTime: "2–3 weeks",
      desc: "Full-stack online store with cart, Razorpay/Stripe checkout, and admin panel.",
      gradient: "from-purple-500 to-pink-500",
      inclusions: [
        "Product catalog, filters & cart",
        "Razorpay / Stripe payment gateway",
        "Order & inventory admin dashboard",
        "Automated invoice & WhatsApp alerts",
      ],
    },
    {
      id: "web-app",
      name: "Web App / Dashboard",
      startingPrice: "₹34,999",
      deliveryTime: "3–5 weeks",
      desc: "Custom React/Next.js + Node.js/Laravel SaaS, booking portal, or analytics dashboard.",
      gradient: "from-amber-500 to-orange-500",
      inclusions: [
        "Role-based auth & REST/GraphQL API",
        "PostgreSQL or MongoDB database",
        "Docker-ready scalable deployment",
        "Clean TypeScript codebase",
      ],
    },
    {
      id: "redesign",
      name: "UI/UX Redesign",
      startingPrice: "₹9,999",
      deliveryTime: "5–7 days",
      desc: "Transform an outdated website into a dark, modern, high-trust digital experience.",
      gradient: "from-pink-500 to-rose-500",
      inclusions: [
        "Complete visual & layout refresh",
        "Mobile responsiveness & accessibility fixes",
        "Micro-interactions with Framer Motion",
        "Conversion-focused CTA placement",
      ],
    },
    {
      id: "speed-seo",
      name: "Speed & SEO Fix",
      startingPrice: "₹5,999",
      deliveryTime: "2–4 days",
      desc: "Fix Core Web Vitals, Google indexing, schema markup, and Lighthouse scores.",
      gradient: "from-emerald-500 to-teal-500",
      inclusions: [
        "Lighthouse 90+ optimization audit",
        "JSON-LD schema, sitemap & robots.txt",
        "Image lazy-loading & bundle trimming",
        "Google Search Console verification help",
      ],
    },
  ] as ServicePackage[],

  // 7. PROJECTS SHOWCASE + CASE STUDIES
  projects: [
    {
      id: 1,
      slug: "practo-frontend",
      title: "Practo Frontend (MCA Project)",
      category: "Frontend",
      desc: "Healthcare appointment & doctor discovery UI built as my MCA flagship project with clean component architecture.",
      tags: ["React", "TypeScript", "Tailwind CSS", "REST API"],
      gradient: "from-cyan-500 to-teal-500",
      demo: "https://github.com/avik-mandal/PRACTO-FRONTEND",
      repo: "https://github.com/avik-mandal/PRACTO-FRONTEND",
      image: "/images/projects/practo.svg",
      screenshots: ["/images/projects/practo.svg", "/images/projects/dashboard.svg"],
      stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "REST API"],
      problem:
        "Patients struggle to filter specialists by city, availability, and consultation fee on cluttered medical directories.",
      solution:
        "Built a fast, mobile-first healthcare discovery frontend with instant specialty filtering, doctor profile cards, and slot booking flows.",
      result:
        "Delivered as a flagship MCA project (7.89 CGPA), achieving sub-second filter transitions and clean modular React components.",
      featured: true,
    },
    {
      id: 2,
      slug: "ecommerce-platform",
      title: "E-Commerce Platform",
      category: "Full-Stack",
      desc: "Full-stack shopping experience with cart, checkout, order tracking, and admin inventory dashboard.",
      tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      gradient: "from-violet-600 to-indigo-600",
      demo: "https://avikmandal.online/projects/ecommerce-platform",
      repo: "https://github.com/avik-mandal",
      image: "/images/projects/ecommerce.svg",
      screenshots: ["/images/projects/ecommerce.svg", "/images/projects/dashboard.svg"],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL"],
      problem:
        "Local retail brands needed a fast, custom storefront without paying high monthly SaaS commissions.",
      solution:
        "Engineered a Next.js App Router storefront with server-rendered product pages, persistent cart state, and Stripe/Razorpay checkout.",
      result:
        "Cut page load times by 45% compared to template stores and boosted mobile checkout completion.",
      featured: true,
    },
    {
      id: 3,
      slug: "expense-tracker-pro",
      title: "Expense Tracker Pro",
      category: "Full-Stack",
      desc: "Real-time expense tracking with category charts, CSV exports, and monthly budget alerts.",
      tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      gradient: "from-pink-600 to-rose-600",
      demo: "https://avikmandal.online/projects/expense-tracker-pro",
      repo: "https://github.com/avik-mandal",
      image: "/images/projects/expense.svg",
      screenshots: ["/images/projects/expense.svg", "/images/projects/dashboard.svg"],
      stack: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
      problem:
        "Freelancers and riders needed a simple way to separate business expenses, fuel logs, and monthly budgets.",
      solution:
        "Created a MERN-stack tracker with instant category tagging, interactive spending breakdowns, and one-click CSV export.",
      result:
        "Reduced manual spreadsheet bookkeeping time to under 2 minutes a day.",
      featured: true,
    },
    {
      id: 4,
      slug: "social-media-dashboard",
      title: "Social Media Dashboard",
      category: "UI",
      desc: "Creator analytics dashboard with real-time engagement metrics, reel performance, and dark cinematic UI.",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
      gradient: "from-cyan-600 to-blue-600",
      demo: "https://avikmandal.online/projects/social-media-dashboard",
      repo: "https://github.com/avik-mandal",
      image: "/images/projects/dashboard.svg",
      screenshots: ["/images/projects/dashboard.svg", "/images/projects/portfolio.svg"],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      problem:
        "Creators managing Instagram Reels and Facebook posts lacked a unified view of reach, saves, and follower velocity.",
      solution:
        "Designed a dark-mode analytics cockpit with responsive KPI cards, content-type filters, and smooth motion transitions.",
      result:
        "Improved daily content review speed and inspired the social growth tracker used on this brand site.",
      featured: true,
    },
    {
      id: 5,
      slug: "portfolio-builder",
      title: "Portfolio Builder",
      category: "UI",
      desc: "Modular portfolio creator with dark themes, live preview, and instant SEO metadata generation.",
      tags: ["React", "TypeScript", "Framer Motion"],
      gradient: "from-emerald-600 to-teal-600",
      demo: "https://avikmandal.online/projects/portfolio-builder",
      repo: "https://github.com/avik-mandal",
      image: "/images/projects/portfolio.svg",
      screenshots: ["/images/projects/portfolio.svg", "/images/projects/ecommerce.svg"],
      stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      problem:
        "Students and junior developers struggled to ship a clean, recruiter-ready portfolio without fighting CSS layouts.",
      solution:
        "Built a section-based builder with pre-tuned dark themes, responsive grids, and structured JSON-LD export.",
      result:
        "Helped peers launch mobile-ready developer portfolios in under 30 minutes.",
      featured: true,
    },
  ] as ProjectItem[],

  // 8. TESTIMONIALS (EDITABLE IN THIS CONFIG)
  testimonials: [
    {
      id: "t1",
      name: "Subhajit Roy",
      role: "Founder",
      company: "Durgapur Local Services",
      quote:
        "Avik rebuilt our business website in Next.js with proper local SEO. Our WhatsApp inquiries doubled within three weeks.",
      project: "Business Website",
      rating: 5,
    },
    {
      id: "t2",
      name: "Ananya Chatterjee",
      role: "Product Lead",
      company: "Maity Innovations Pvt. Ltd.",
      quote:
        "Disciplined, fast, and detail-oriented. Avik brings NCC-level ownership to every React component and deadline.",
      project: "Frontend Web App",
      rating: 5,
    },
    {
      id: "t3",
      name: "Rohit Sharma",
      role: "Creator & Store Owner",
      company: "MotoGear India",
      quote:
        "He understands both clean code and creator branding. Our store loads super fast on mobile and looks premium.",
      project: "E-Commerce Redesign",
      rating: 5,
    },
  ] as TestimonialItem[],

  // 9. GITHUB FALLBACK REPOS (SHOWN IF RATE-LIMITED OR OFFLINE)
  githubFallbackRepos: [
    {
      id: 101,
      name: "PRACTO-FRONTEND",
      description:
        "Healthcare appointment and doctor discovery frontend built with React and modern UI patterns (MCA Project).",
      language: "JavaScript",
      stargazers_count: 5,
      forks_count: 2,
      html_url: "https://github.com/avik-mandal/PRACTO-FRONTEND",
    },
    {
      id: 102,
      name: "portfolio2025-next",
      description:
        "Personal brand & developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
      language: "TypeScript",
      stargazers_count: 8,
      forks_count: 1,
      html_url: "https://github.com/avik-mandal",
    },
    {
      id: 103,
      name: "laravel-react-starter",
      description:
        "Full-stack starter template combining Laravel REST APIs, PostgreSQL, Docker, and React.",
      language: "PHP",
      stargazers_count: 4,
      forks_count: 1,
      html_url: "https://github.com/avik-mandal",
    },
  ] as GithubRepoFallback[],

  // 10. RIDE STORIES ("MILES & STORIES")
  rideStories: [
    {
      slug: "durgapur-to-mumbai-himalayan-450",
      title: "Durgapur to Mumbai — 1,900+ km Across India on the Himalayan 450",
      route: "Durgapur → Ranchi → Nagpur → Pune → Mumbai",
      distanceKm: "1,940 km",
      duration: "5 Days",
      date: "2026",
      bike: "Royal Enfield Himalayan 450",
      coverImage: "/images/rides/durgapur-mumbai.svg",
      summary:
        "Cross-country solo & highway endurance ride from West Bengal's steel city to the Arabian Sea, testing the Himalayan 450 across ghats and expressways.",
      highlights: [
        "Crossed 4 states: West Bengal, Jharkhand, Maharashtra & Chhattisgarh",
        "Zero mechanical hiccups on 500+ km daily stints",
        "Captured golden-hour reels along Samruddhi Mahamarg & Lonavala Ghats",
      ],
      story: [
        "Rolling out of Durgapur before sunrise with the Himalayan 450 loaded and camera rolling felt surreal. The goal wasn't just reaching Mumbai — it was proving that miles build the mindset.",
        "Between fast highway stretches and unpredictable monsoon patches through central India, the Sherpa 450 engine stayed planted and effortless.",
        "Reaching Marine Drive at dusk with 1,940 km on the trip meter reminded me why I ride and build: consistency over distance.",
      ],
      reelUrl: "https://www.instagram.com/miles.with.avik/",
    },
    {
      slug: "durgapur-to-varanasi-ghats-ride",
      title: "Durgapur to Varanasi — Dawn Ride to the Ghats",
      route: "Durgapur → Asansol → Sasaram → Varanasi",
      distanceKm: "540 km (one-way)",
      duration: "Weekend Ride",
      date: "2026",
      bike: "Royal Enfield Himalayan 450",
      coverImage: "/images/rides/varanasi.svg",
      summary:
        "A soulful NH-19 highway run from Durgapur to Kashi's ancient ghats, chasing morning mist and Ganga Aarti frames.",
      highlights: [
        "Early morning NH-19 sprint with crisp sunrise frames",
        "Evening Ganga Aarti & street photography at Dashashwamedh Ghat",
        "Daily 7 PM reel featured behind-the-scenes highway POV",
      ],
      story: [
        "NH-19 from Durgapur toward Varanasi is a rider's classic. Leaving at 4:30 AM lets you beat truck traffic and watch the sky turn amber over Jharkhand borders.",
        "Parking near the old city and walking down to the ghats gave a quiet contrast to the roar of the single-cylinder thumper.",
      ],
      reelUrl: "https://www.instagram.com/miles.with.avik/",
    },
    {
      slug: "durgapur-to-digha-coastal-escape",
      title: "Durgapur to Digha — Chasing the Bay of Bengal Sunset",
      route: "Durgapur → Bankura → Kharagpur → Digha",
      distanceKm: "265 km (one-way)",
      duration: "1-Day Coastal Run",
      date: "2026",
      bike: "Royal Enfield Himalayan 450",
      coverImage: "/images/rides/digha.svg",
      summary:
        "From industrial highways and red-soil Bankura roads to coastal breeze and sunset silhouettes by the Bay of Bengal.",
      highlights: [
        "Scenic Bankura & Kharagpur backroads",
        "Golden hour beachside shots with the Himalayan 450",
        "Same-day 530 km round-trip turnaround",
      ],
      story: [
        "When you only have a Sunday between client sprints, Digha is the ultimate reset button from Durgapur.",
        "Taking the Bankura–Kharagpur stretch brings back memories of my BCA days in Kharagpur before opening up to the salty coastal air.",
      ],
      reelUrl: "https://www.instagram.com/miles.with.avik/",
    },
  ] as RideStory[],

  // 11. INSTAGRAM REELS FALLBACK (9:16 VERTICAL CARDS)
  fallbackReels: [
    {
      id: "reel-1",
      title: "20,362 km in 2026 — Bike. Sapne. Miles.",
      caption: "400 rides, 13 cities, one Royal Enfield Himalayan 450. Daily reel 7 PM.",
      views: "48.2K",
      duration: "0:34",
      permalink: "https://www.instagram.com/miles.with.avik/",
      thumbnail: "/images/rides/durgapur-mumbai.svg",
      location: "Durgapur → Mumbai",
    },
    {
      id: "reel-2",
      title: "4:30 AM NH-19 Highway Sunrise POV",
      caption: "Empty tarmac, cold visor, warm exhaust note on the way to Varanasi.",
      views: "31.5K",
      duration: "0:28",
      permalink: "https://www.instagram.com/miles.with.avik/",
      thumbnail: "/images/rides/varanasi.svg",
      location: "Varanasi, UP",
    },
    {
      id: "reel-3",
      title: "Code by Day, Throttle by Sunset",
      caption: "Shipping Next.js client apps in Durgapur, chasing horizons at 6 PM.",
      views: "26.9K",
      duration: "0:41",
      permalink: "https://www.instagram.com/miles.with.avik/",
      thumbnail: "/images/rides/digha.svg",
      location: "Digha Coast, WB",
    },
  ] as SocialReelItem[],

  // 12. FACEBOOK POSTS FALLBACK
  fallbackFacebookPosts: [
    {
      id: "fb-1",
      title: "20,362 km Milestone Unlocked in 2026",
      excerpt:
        "13 cities, 400 rides, and countless memories on the Himalayan 450. Thank you to everyone following the journey from Durgapur!",
      date: "Dec 2026",
      permalink: "https://www.facebook.com/avik.mandal.9210",
      image: "/images/rides/durgapur-mumbai.svg",
    },
    {
      id: "fb-2",
      title: "Building Fast Websites for Indian Businesses",
      excerpt:
        "Now accepting freelance web development projects — React, Next.js, E-Commerce & SEO optimization from Durgapur, West Bengal.",
      date: "Dec 2026",
      permalink: "https://www.facebook.com/avik.mandal.9210",
      image: "/images/projects/dashboard.svg",
    },
  ] as FacebookPostItem[],

  // 13. CLIENT & BRAND FAQ (USED ON PAGE + FAQ JSON-LD SCHEMA)
  faqs: [
    {
      question: "How much does a website cost with Avik Mandal?",
      answer:
        "Landing pages start at ₹7,999, full business websites at ₹14,999, and custom e-commerce or web apps at ₹29,999+. Every quote is transparent with clear deliverables and timelines.",
    },
    {
      question: "Do you work with clients outside Durgapur and across India?",
      answer:
        "Yes! While I am based in Durgapur, West Bengal, I work remotely with startups, local businesses, and creators across India and worldwide via WhatsApp, Google Meet, and Calendly.",
    },
    {
      question: "What tech stack do you use for client websites?",
      answer:
        "I primarily build with React, Next.js, TypeScript, and Tailwind CSS for blazing-fast Lighthouse 90+ performance, paired with Node.js, PHP/Laravel, MongoDB, or PostgreSQL when a backend is needed.",
    },
    {
      question: "How long does it take to launch a website?",
      answer:
        "A high-converting landing page takes 3–5 days, a multi-page business website takes 7–10 days, and full-stack e-commerce or custom dashboards take 2–5 weeks.",
    },
    {
      question: "Will my website be SEO-friendly and mobile-first?",
      answer:
        "Yes. Every project includes mobile-first responsive design, clean semantic HTML, Open Graph tags, JSON-LD schema, sitemap.xml, and Core Web Vitals optimization.",
    },
  ] as FaqItem[],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(
    customMessage || siteConfig.links.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.links.whatsappNumber}?text=${msg}`;
}
