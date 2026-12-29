"use client";

import Link from "next/link";
import { ArrowDownToLine, Eye, FileText, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/lib/site-config";

export default function ResumePage() {
  return (
    <section id="resume" className="py-20 px-4 sm:px-6 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-cyan-500/10 border border-cyan-500/20 backdrop-blur-sm">
            <FileText className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-300">Resume</span>
          </div>

          <SectionHeading
            title="My"
            highlight="Resume"
            subtitle="Download my resume as a PDF or explore my MCA, BCA, NCC SUO & full-stack highlights."
            headingLevel="h2"
            titleSize="lg"
            highlightColor="gradient-cyan"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href={siteConfig.links.resumePdfUrl}
            download
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-bold shadow-lg hover:shadow-cyan-500/40 hover:scale-105 transition-all"
          >
            Download PDF
            <ArrowDownToLine className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
          </a>

          <Link
            href="/#about"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 bg-white/5 backdrop-blur-sm text-white font-semibold hover:border-cyan-500/50 hover:bg-white/10 transition-all"
          >
            View Journey &amp; Skills
            <Eye className="w-5 h-5" />
          </Link>
        </div>

        <div className="rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-sm p-6 sm:p-8">
          <h3 className="text-xl font-semibold mb-4">Quick Highlights</h3>

          <ul className="space-y-3 text-white/85 text-sm sm:text-base">
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
              <span>
                Web Developer in Durgapur specializing in{" "}
                <strong>React, Next.js, TypeScript &amp; Tailwind CSS</strong>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
              <span>
                Full-stack experience with{" "}
                <strong>Node.js, PHP/Laravel, MongoDB, PostgreSQL &amp; Docker</strong>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
              <span>
                <strong>MCA (7.89 CGPA)</strong>, <strong>BCA (79%)</strong> &amp;{" "}
                <strong>NCC SUO (A, B &amp; C Certificates)</strong>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 text-cyan-400 mt-0.5 shrink-0" />
              <span>
                Focused on{" "}
                <strong>Technical SEO, Lighthouse 90+ &amp; Mobile-First UX</strong>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
