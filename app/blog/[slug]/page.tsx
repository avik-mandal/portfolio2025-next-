import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { blogPosts } from "@/lib/blog-data";
import { siteConfig } from "@/lib/site-config";
import ShareButtons from "@/components/ShareButtons";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: `${post.title} | Avik Mandal`,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteConfig.brand.domain}/blog/${post.slug}`,
      images: [post.coverImage],
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: siteConfig.brand.name,
      url: siteConfig.brand.domain,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.brand.name,
    },
    image: `${siteConfig.brand.domain}${post.coverImage}`,
  };

  return (
    <article className="max-w-3xl mx-auto pt-28 pb-20 px-4 sm:px-6 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-cyan-300 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>

      <header className="space-y-4">
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-bold">
            {post.category}
          </span>
          <span>{post.publishedAt}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          {post.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-300">{post.excerpt}</p>

        <ShareButtons title={post.title} urlPath={`/blog/${post.slug}`} />
      </header>

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-slate-900">
        <img
          src={post.coverImage}
          alt={post.title}
          width={1200}
          height={675}
          className="w-full h-auto object-cover"
        />
      </div>

      <div className="space-y-8">
        {post.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="text-2xl font-bold text-white">{sec.heading}</h2>
            {sec.paragraphs.map((p, i) => (
              <p key={i} className="text-gray-300 leading-relaxed text-base">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="rounded-3xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/15 via-slate-900 to-amber-500/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            Need a website or want to follow the ride?
          </h2>
          <p className="text-sm text-gray-300">
            Avik Mandal — Durgapur, West Bengal • {siteConfig.brand.email}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/#contact"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-sm"
          >
            Hire Me
          </Link>
          <Link
            href="/links"
            className="px-5 py-2.5 rounded-xl border border-white/15 bg-white/5 text-white font-semibold text-sm"
          >
            All Links
          </Link>
        </div>
      </div>
    </article>
  );
}
