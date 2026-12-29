import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { blogPosts } from "@/lib/blog-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog — Tech & Ride Journal | Avik Mandal",
  description:
    "Articles by Avik Mandal on Web Development in Durgapur, Next.js vs React SEO, and Royal Enfield Himalayan 450 long-distance riding.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog — Tech & Ride Journal | Avik Mandal",
    description:
      "Web development guides and Himalayan 450 ride journals from Durgapur, India.",
    url: `${siteConfig.brand.domain}/blog`,
    images: [siteConfig.brand.ogImage],
  },
};

export default function BlogIndexPage() {
  return (
    <section className="max-w-5xl mx-auto pt-28 pb-20 px-4 sm:px-6 space-y-12">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          Tech &amp; Ride Journal
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white">
          Avik Mandal <span className="text-cyan-400">Blog</span>
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
          Deep dives on Next.js, React SEO, Freelance Web Development in
          Durgapur, and 20,362 km on the Royal Enfield Himalayan 450.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-cyan-400/40 hover:-translate-y-1 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="aspect-video bg-slate-900 overflow-hidden relative">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    post.category === "Riding"
                      ? "bg-amber-400 text-slate-950"
                      : "bg-cyan-400 text-slate-950"
                  }`}
                >
                  {post.category}
                </span>
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{post.publishedAt}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-white group-hover:text-cyan-300 transition">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-300 line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2">
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 hover:underline"
              >
                Read Article <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
