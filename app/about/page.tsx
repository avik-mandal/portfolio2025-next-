"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Mail,
  Briefcase,
  Award,
  Code2,
  Clock,
  Compass,
  GraduationCap,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import LinkedInConnectCard from "@/components/LinkedInConnectCard";
import { siteConfig } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const journeyVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
  }),
};

function MagneticPhoto({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -35]);
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const strength = 18;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const dy = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x / strength}px, ${dy / strength}px)`;
    };
    const reset = () => {
      el.style.transform = "translate(0,0)";
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="relative mx-auto w-[260px] md:w-[320px] aspect-[3/4] rounded-3xl"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-3xl blur-2xl opacity-70"
        style={{
          background:
            "linear-gradient(90deg, rgba(59,243,255,.35), rgba(245,158,11,.25), rgba(59,243,255,.35))",
          backgroundSize: "300% 100%",
          animation: "liquidBorder 8s ease infinite",
        }}
      />

      <img
        src={imgSrc}
        onError={() => setImgSrc("/images/about-casual.svg")}
        alt="Avik Mandal — Web Developer and Himalayan 450 Rider from Durgapur"
        loading="lazy"
        width={320}
        height={426}
        className="relative w-full h-full object-cover rounded-3xl border border-white/10 shadow-2xl"
      />
    </motion.div>
  );
}

export default function AboutPage() {
  const achievements = [
    {
      icon: Code2,
      value: siteConfig.developerStats.projectsCompleted,
      label: "Projects",
    },
    {
      icon: Clock,
      value: siteConfig.developerStats.experience,
      label: "Experience",
    },
    {
      icon: Award,
      value: "NCC A, B & C",
      label: "SUO Certificates",
    },
    {
      icon: Compass,
      value: siteConfig.rider.km2026,
      label: "2026 Miles",
    },
  ];

  const journey = [
    {
      year: "2018",
      title: "Class 10 — Kharagpur Silver Jubilee High School",
      story:
        "Completed secondary education, building an early curiosity for computers and problem-solving.",
    },
    {
      year: "2020",
      title: "Class 12 — WBCHSE",
      story:
        "Graduated higher secondary with focus on analytical thinking and technology.",
    },
    {
      year: "2021",
      title: "BCA (79%) — Kharagpur College, Vidyasagar University",
      story:
        "Built strong computer science fundamentals and graduated with 79% in Bachelor of Computer Applications.",
    },
    {
      year: "2022–2024",
      title: "MCA (7.89 CGPA) & NCC Senior Under Officer (SUO)",
      story:
        "Pursued MCA at Dr. B. C. Roy Engineering College, Durgapur (7.89 CGPA) while serving as NCC SUO with A, B & C certificates.",
      highlight: true,
    },
    {
      year: "2023",
      title: "Web Development Internship — Maity Innovations Pvt. Ltd.",
      story:
        "Shipped production React interfaces, API integrations, and responsive business components.",
    },
    {
      year: "2024–2025",
      title: "Web Developer — Full-Stack & Freelance",
      story:
        "Delivered React, Next.js, TypeScript, Node.js, PHP/Laravel, MongoDB, PostgreSQL & Docker applications.",
    },
    {
      year: "2026",
      title: "Avik Mandal × Miles With Avik (Durgapur)",
      story:
        "Building high-performance client websites as a Freelance React Developer in India while riding 20,362 km across 13 cities on my Royal Enfield Himalayan 450.",
      highlight: true,
    },
  ];

  const skills = {
    Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    Backend: ["Node.js", "PHP", "Laravel"],
    Database: ["MongoDB", "PostgreSQL"],
    DevOps: ["Docker", "Vercel", "Netlify"],
    Tools: ["Git", "Postman", "VS Code", "Figma"],
  };

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <SectionHeading
          title="About"
          highlight="Me"
          subtitle="Web Developer in Durgapur • MCA (7.89 CGPA) • BCA (79%) • NCC SUO"
          headingLevel="h2"
          highlightColor="cyan"
          titleSize="lg"
        />

        {/* PHOTO + STORY */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <MagneticPhoto src="/images/about-casual.jpg" />

          <div className="space-y-5 text-gray-300">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Discipline-driven engineering &amp; open-road resilience
            </h3>

            <p className="leading-relaxed">
              I&apos;m <strong className="text-white">Avik Mandal</strong>, a{" "}
              <strong className="text-cyan-300">
                Web Developer in Durgapur, West Bengal
              </strong>{" "}
              and{" "}
              <strong className="text-cyan-300">
                Freelance React Developer in India
              </strong>
              . I hold an <strong className="text-white">MCA (7.89 CGPA)</strong>{" "}
              and <strong className="text-white">BCA (79%)</strong>, and served as
              an <strong className="text-white">NCC Senior Under Officer (SUO)</strong>{" "}
              earning A, B &amp; C certificates.
            </p>

            <p className="leading-relaxed">
              NCC training shaped my discipline, ownership, and calm under pressure —
              the exact mindset I bring to shipping fast Next.js web apps and
              riding 20,362 km on my Royal Enfield Himalayan 450.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/50 bg-cyan-500/10 text-cyan-300 text-sm font-semibold">
                <Award className="w-4 h-4" />
                NCC SUO • A, B &amp; C
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-400/40 bg-purple-500/10 text-purple-200 text-sm font-semibold">
                <GraduationCap className="w-4 h-4" />
                MCA 7.89 CGPA • BCA 79%
              </span>
            </div>
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((a) => {
            const Icon = a.icon;
            return (
              <Card
                key={a.label}
                className="bg-white/5 border-white/10 backdrop-blur-xl hover:-translate-y-1 transition-all"
              >
                <CardContent className="p-6 text-center space-y-2.5">
                  <div className="mx-auto w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Icon className="text-cyan-400" size={20} />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-white">
                    {a.value}
                  </div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">
                    {a.label}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* LINKEDIN CONNECT CARD */}
        <LinkedInConnectCard />

        {/* TABS */}
        <Tabs defaultValue="journey">
          <TabsList className="grid grid-cols-3 bg-white/5 rounded-2xl p-1">
            <TabsTrigger value="journey">Journey</TabsTrigger>
            <TabsTrigger value="story">Story</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
          </TabsList>

          <TabsContent value="journey">
            <div className="relative mt-8 space-y-5">
              <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />
              {journey.map((j, i) => (
                <motion.div
                  key={j.year}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={journeyVariants}
                  className="relative pl-14 sm:pl-16"
                >
                  <div
                    className={`absolute left-[19px] top-6 w-3 h-3 rounded-full ${
                      j.highlight
                        ? "bg-cyan-400 shadow-[0_0_16px_rgba(59,243,255,0.9)]"
                        : "bg-white/40"
                    }`}
                  />
                  <Card className="bg-white/5 border-white/10 rounded-2xl">
                    <CardContent className="p-5 sm:p-6 space-y-1.5">
                      <Badge>{j.year}</Badge>
                      <h4 className="text-white font-semibold">{j.title}</h4>
                      <p className="text-gray-400 text-sm">{j.story}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="story">
            <Card className="bg-white/5 border-white/10 rounded-3xl">
              <CardContent className="p-6 sm:p-8 text-gray-300 leading-relaxed space-y-4">
                <p>
                  My journey blends academic rigor (BCA 79%, MCA 7.89 CGPA), NCC
                  leadership as Senior Under Officer, and real-world software
                  engineering.
                </p>
                <p>
                  Whether I&apos;m architecting a Next.js storefront for a client in
                  Durgapur or riding 500 km across highway ghats on my Himalayan
                  450, the formula is the same: preparation, clean execution, and
                  relentless consistency.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills">
            <Card className="bg-white/5 border-white/10 rounded-3xl">
              <CardContent className="p-6 sm:p-8 space-y-6">
                {Object.entries(skills).map(([group, list]) => (
                  <div key={group}>
                    <h4 className="text-cyan-400 font-semibold mb-3">
                      {group}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {list.map((skill) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* CTA */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="gap-2">
            <a
              href="#contact"
              onClick={() => trackEvent("hire_me_click", { source: "about_cta" })}
            >
              <Mail size={16} /> Hire Me
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="gap-2">
            <a href="#projects">
              <Briefcase size={16} /> View Projects
            </a>
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes liquidBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </section>
  );
}
