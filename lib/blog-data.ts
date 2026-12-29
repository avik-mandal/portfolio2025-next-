export interface BlogPost {
  slug: string;
  title: string;
  category: "Web Dev" | "Riding";
  publishedAt: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "hiring-a-web-developer-in-durgapur-2027",
    title: "Hiring a Web Developer in Durgapur: 2027 Cost & Tech Guide",
    category: "Web Dev",
    publishedAt: "2026-12-20",
    readTime: "4 min read",
    excerpt:
      "What businesses in Durgapur and West Bengal should expect to pay for a modern website in 2027, which tech stack ranks on Google, and how to avoid slow templates.",
    coverImage: "/images/projects/dashboard.svg",
    keywords: [
      "Web Developer in Durgapur",
      "Website Cost Durgapur",
      "Freelance React Developer India",
    ],
    sections: [
      {
        heading: "Why Local Businesses in Durgapur Need Speed + Local SEO",
        paragraphs: [
          "Most local business websites fail on Google because they are built with heavy, unoptimized templates that take 5+ seconds to load on 4G mobile networks.",
          "When you hire a Web Developer in Durgapur who builds with Next.js, TypeScript, and Tailwind CSS, you get Lighthouse 90+ speed, LocalBusiness/ProfessionalService schema, and instant WhatsApp lead capture.",
        ],
      },
      {
        heading: "2027 Transparent Pricing Benchmarks",
        paragraphs: [
          "A high-converting Landing Page starts around ₹7,999 (3–5 days), a multi-page Business Website around ₹14,999 (7–10 days), and a full E-Commerce or custom Web App at ₹29,999+.",
          "Always confirm that sitemap.xml, Open Graph previews, and Google Search Console setup are included before starting.",
        ],
      },
    ],
  },
  {
    slug: "nextjs-vs-react-for-business-websites-india",
    title: "Next.js vs React for Business Websites in India (SEO & Speed)",
    category: "Web Dev",
    publishedAt: "2026-12-12",
    readTime: "5 min read",
    excerpt:
      "Should your startup or business website use plain React or Next.js App Router? A practical comparison on Google ranking, Core Web Vitals, and conversion.",
    coverImage: "/images/projects/ecommerce.svg",
    keywords: [
      "Next.js vs React SEO",
      "Freelance React Developer India",
      "Next.js Business Website",
    ],
    sections: [
      {
        heading: "The SEO Difference: Client-Side vs Pre-Rendered HTML",
        paragraphs: [
          "Plain client-side React ships an empty HTML shell and waits for JavaScript to render content. Next.js pre-renders clean HTML at build or request time so Googlebot indexes every heading, meta tag, and JSON-LD schema immediately.",
        ],
      },
      {
        heading: "When to Choose Next.js",
        paragraphs: [
          "For portfolios, business websites, e-commerce storefronts, and content hubs like blogs or case studies, Next.js is the clear winner for both LCP speed and organic Google rankings.",
        ],
      },
    ],
  },
  {
    slug: "royal-enfield-himalayan-450-20000-km-review",
    title: "Royal Enfield Himalayan 450: 20,362 km & 400 Rides Review",
    category: "Riding",
    publishedAt: "2026-12-28",
    readTime: "6 min read",
    excerpt:
      "Real-world highway and ghat ownership review after 20,362 km, 13 cities, and 400 rides from Durgapur to Mumbai, Varanasi, and Digha.",
    coverImage: "/images/rides/durgapur-mumbai.svg",
    keywords: [
      "Royal Enfield Himalayan 450 review",
      "Miles With Avik",
      "Durgapur to Mumbai bike ride",
    ],
    sections: [
      {
        heading: "Highway Cruising & Sherpa 450 Refinement",
        paragraphs: [
          "Across 1,940 km from Durgapur to Mumbai and 540 km dawn runs to Varanasi on NH-19, the Sherpa 450 engine holds effortless triple-digit cruising without stressing the rider.",
        ],
      },
      {
        heading: "Reliability Across 13 Cities & 400 Rides",
        paragraphs: [
          "With regular chain care and timely service intervals, the Himalayan 450 handled Bengal backroads, Jharkhand ghats, and Maharashtra expressways with zero breakdowns. Bike. Sapne. Miles.",
        ],
      },
    ],
  },
  {
    slug: "how-i-built-practo-frontend-mca-project",
    title: "How I Built Practo Frontend (MCA Project) with Clean React Architecture",
    category: "Web Dev",
    publishedAt: "2026-11-30",
    readTime: "4 min read",
    excerpt:
      "Inside the component architecture, specialty filtering, and UI decisions behind my MCA flagship healthcare project on GitHub.",
    coverImage: "/images/projects/practo.svg",
    keywords: [
      "Practo Frontend GitHub",
      "Avik Mandal MCA Project",
      "React Healthcare UI",
    ],
    sections: [
      {
        heading: "Designing Fast Doctor Discovery",
        paragraphs: [
          "Healthcare directories often overwhelm users with slow page reloads. I structured PRACTO-FRONTEND around reusable filter pills, clear doctor availability cards, and responsive mobile-first layouts.",
        ],
      },
      {
        heading: "What I Learned for Client Projects",
        paragraphs: [
          "Building this during my MCA (7.89 CGPA) reinforced how clean state management and predictable component props cut UI bugs in production client apps.",
        ],
      },
    ],
  },
];
