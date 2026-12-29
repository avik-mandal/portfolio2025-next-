"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  Github,
  FileText,
  X,
  ArrowRight,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ShareButtons from "@/components/ShareButtons";
import GitHubReposSection from "@/components/GitHubReposSection";
import {
  siteConfig,
  ProjectCategory,
  ProjectItem,
} from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const CATEGORIES: ProjectCategory[] = ["All", "Frontend", "Full-Stack", "UI"];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [active, setActive] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredProjects =
    filter === "All"
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.category === filter);

  const openModal = (p: ProjectItem) => {
    setActive(p);
    requestAnimationFrame(() => {
      dialogRef.current?.showModal();
    });
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setActive(null);
  };

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <SectionHeading
            title="Featured"
            highlight="Projects"
            subtitle="Production apps, UI systems, and my MCA flagship Practo Frontend — editable from one config file"
            headingLevel="h2"
            titleSize="lg"
            highlightColor="gradient-cyan"
          />
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => {
            const selected = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
                  selected
                    ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20"
                    : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((p) => (
            <article
              key={p.id}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden backdrop-blur-md hover:border-cyan-400/40 hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src={p.image}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    width={640}
                    height={360}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/85 border border-white/15 text-cyan-300">
                    {p.category}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-white">{p.title}</h3>
                  <p className="text-sm text-gray-300 line-clamp-3">{p.desc}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 space-y-3 border-t border-white/5">
                <div className="flex flex-wrap gap-2">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-white/10 transition"
                  >
                    <Github className="w-3.5 h-3.5" /> GitHub
                  </a>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-cyan-400/30 text-cyan-300 text-xs font-semibold hover:bg-cyan-400/10 transition"
                  >
                    <FileText className="w-3.5 h-3.5" /> Case Study
                  </Link>
                  <button
                    type="button"
                    onClick={() => openModal(p)}
                    className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs text-gray-400 hover:text-white transition"
                  >
                    Quick View
                  </button>
                </div>

                <ShareButtons
                  title={p.title}
                  urlPath={`/projects/${p.slug}`}
                  compact
                />
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Live Repositories Section */}
        <GitHubReposSection />
      </div>

      {/* Native Accessible Modal Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="w-full max-w-3xl rounded-2xl bg-slate-950 text-white border border-white/15 p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div className="p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase">
                  {active.category} Case Study
                </span>
                <h1
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-white mt-1"
                >
                  {active.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project preview"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <img
              src={active.image}
              alt={`${active.title} preview`}
              className="w-full aspect-video object-cover rounded-xl border border-white/10"
            />

            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs font-bold text-rose-300 uppercase mb-1">
                  Problem
                </div>
                <p className="text-gray-300">{active.problem}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs font-bold text-cyan-300 uppercase mb-1">
                  Solution
                </div>
                <p className="text-gray-300">{active.solution}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs font-bold text-emerald-300 uppercase mb-1">
                  Result
                </div>
                <p className="text-gray-300">{active.result}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/projects/${active.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold hover:bg-white/20"
                >
                  Full Case Study <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={active.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-white/15 text-sm font-semibold text-gray-200 hover:bg-white/10"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>

              <a
                href="#contact"
                onClick={() => {
                  trackEvent("hire_me_click", {
                    source: `project_modal_${active.slug}`,
                  });
                  closeModal();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm"
              >
                Want something like this? Hire me
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
