"use client";

import { motion, easeInOut } from "framer-motion";
import {
  Code2,
  Database,
  Palette,
  Wrench,
  TrendingUp,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/SectionHeading";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: easeInOut },
  }),
};

export default function Skills() {
  const skills = {
    Frontend: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
    Backend: ["Node.js", "PHP", "Laravel", "REST APIs"],
    Database: ["MongoDB", "PostgreSQL"],
    UIUX: ["Responsive Mobile-First UI", "Framer Motion", "Accessibility (WCAG)"],
    Tools: ["Docker", "Git & GitHub", "Postman", "VS Code", "Vercel"],
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        <SectionHeading
          title="Technical"
          highlight="Skills"
          subtitle="Full-stack technologies I use to build fast, SEO-ready web applications"
          headingLevel="h2"
          highlightColor="purple"
          titleSize="lg"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([group, items], i) => (
            <motion.div
              key={group}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl rounded-3xl h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    {group === "Frontend" && <Code2 className="text-purple-400" />}
                    {group === "Backend" && <Database className="text-purple-400" />}
                    {group === "UIUX" && <Palette className="text-purple-400" />}
                    {group === "Tools" && <Wrench className="text-purple-400" />}
                    {group === "Database" && <TrendingUp className="text-purple-400" />}

                    <h3 className="text-lg font-semibold text-white">
                      {group === "UIUX" ? "UI / UX" : group}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="border-white/20 text-gray-200 hover:border-purple-400/60 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border-purple-500/20 rounded-3xl">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Core Engineering Focus
              </h3>
              <p className="text-gray-300 mb-4 text-sm sm:text-base">
                Lighthouse 90+ performance, clean TypeScript architecture, Dockerized
                deployments, and scalable PostgreSQL &amp; MongoDB backends.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Docker Containers",
                  "PostgreSQL Indexing",
                  "Core Web Vitals",
                  "Technical SEO & Schema",
                ].map((tech) => (
                  <Badge
                    key={tech}
                    className="bg-white/10 text-white border-white/20"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
