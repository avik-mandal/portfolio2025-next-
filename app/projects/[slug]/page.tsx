import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import ShareButtons from "@/components/ShareButtons";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return siteConfig.projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = siteConfig.projects.find((p) => p.slug === params.slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case Study | Avik Mandal`,
    description: `${project.desc} Built with ${project.stack.join(", ")} by Avik Mandal, Web Developer in Durgapur.`,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | Avik Mandal`,
      description: project.desc,
      url: `${siteConfig.brand.domain}/projects/${project.slug}`,
      images: [project.image],
    },
  };
}

export default function ProjectCaseStudyPage({ params }: Props) {
  const project = siteConfig.projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <article className="max-w-4xl mx-auto pt-28 pb-16 px-4 sm:px-6 space-y-10">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <header className="space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
          {project.category} Case Study
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-300">{project.desc}</p>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm hover:bg-cyan-400 transition"
            >
              Live Demo <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white font-semibold text-sm hover:bg-white/10 transition"
          >
            <Github className="w-4 h-4" /> View Source on GitHub
          </a>
        </div>

        <ShareButtons
          title={project.title}
          urlPath={`/projects/${project.slug}`}
        />
      </header>

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-slate-900">
        <img
          src={project.image}
          alt={`${project.title} case study preview`}
          width={1200}
          height={675}
          className="w-full h-auto object-cover"
        />
      </div>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-6 space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-rose-300">
            The Problem
          </h2>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
            {project.problem}
          </p>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6 space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-300">
            The Solution
          </h2>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
            {project.solution}
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-300">
            The Result
          </h2>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
            {project.result}
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-3">
        <h2 className="text-lg font-bold text-white">Tech Stack Used</h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Conversion CTA */}
      <section className="rounded-3xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-slate-900 p-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
          <Sparkles className="w-4 h-4" />
          Build Your Product
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-white">
          Want something like this?
        </h2>
        <p className="text-gray-300 max-w-xl mx-auto text-sm sm:text-base">
          Let&apos;s build a fast, SEO-ready web application tailored to your
          business goals.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/#contact"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm hover:scale-105 transition"
          >
            Want something like this? Hire me
          </Link>
        </div>
      </section>
    </article>
  );
}
