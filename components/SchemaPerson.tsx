import { siteConfig } from "@/lib/site-config";

export default function SchemaPerson() {
  const { brand, links, faqs } = siteConfig;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: brand.name,
    alternateName: "Miles With Avik",
    url: brand.domain,
    image: `${brand.domain}${brand.ogImage}`,
    email: `mailto:${brand.email}`,
    telephone: `+${links.whatsappNumber}`,
    jobTitle: "Web Developer & Himalayan 450 Rider",
    description: brand.description,
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Dr. B. C. Roy Engineering College, Durgapur",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Kharagpur College (Vidyasagar University)",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Durgapur",
      addressRegion: "West Bengal",
      addressCountry: "India",
    },
    sameAs: [
      links.instagramUrl,
      links.facebookUrl,
      links.githubUrl,
      links.linkedinUrl,
    ].filter(Boolean),
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PHP",
      "Laravel",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "SEO Optimization",
      "Web Development",
    ],
  };

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Avik Mandal — Web Developer in Durgapur & Freelance React Developer India",
    url: brand.domain,
    image: `${brand.domain}${brand.ogImage}`,
    email: brand.email,
    telephone: `+${links.whatsappNumber}`,
    priceRange: "₹5,999 - ₹50,000+",
    areaServed: ["Durgapur", "West Bengal", "India", "Worldwide"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Durgapur",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    provider: {
      "@type": "Person",
      name: brand.name,
    },
    serviceType: [
      "Web Development",
      "React & Next.js Development",
      "E-Commerce Website Development",
      "UI/UX Redesign",
      "Technical SEO & Speed Optimization",
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
