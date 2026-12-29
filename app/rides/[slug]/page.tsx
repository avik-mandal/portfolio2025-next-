import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Compass,
  MapPin,
  Clock,
  Instagram,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import ShareButtons from "@/components/ShareButtons";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return siteConfig.rideStories.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const ride = siteConfig.rideStories.find((r) => r.slug === params.slug);
  if (!ride) return {};

  return {
    title: `${ride.title} | Miles With Avik`,
    description: `${ride.summary} Route: ${ride.route} (${ride.distanceKm}) on ${ride.bike}.`,
    alternates: {
      canonical: `/rides/${ride.slug}`,
    },
    openGraph: {
      title: `${ride.title} | Miles With Avik`,
      description: ride.summary,
      url: `${siteConfig.brand.domain}/rides/${ride.slug}`,
      images: [ride.coverImage],
    },
  };
}

export default function RideStoryPage({ params }: Props) {
  const ride = siteConfig.rideStories.find((r) => r.slug === params.slug);
  if (!ride) notFound();

  return (
    <article className="max-w-4xl mx-auto pt-28 pb-16 px-4 sm:px-6 space-y-10">
      <Link
        href="/#rider"
        className="inline-flex items-center gap-2 text-sm text-amber-300 hover:underline"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Miles With Avik
      </Link>

      <header className="space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 border border-amber-400/35 text-amber-300">
          Miles &amp; Stories • {ride.bike}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          {ride.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-300">{ride.summary}</p>

        <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-gray-200 pt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
            <MapPin className="w-4 h-4 text-amber-400" />
            {ride.route}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
            <Compass className="w-4 h-4 text-cyan-400" />
            {ride.distanceKm}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
            <Clock className="w-4 h-4 text-purple-400" />
            {ride.duration}
          </span>
        </div>

        <ShareButtons title={ride.title} urlPath={`/rides/${ride.slug}`} />
      </header>

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-slate-900">
        <img
          src={ride.coverImage}
          alt={ride.title}
          width={1200}
          height={675}
          className="w-full h-auto object-cover"
        />
      </div>

      <section className="rounded-2xl border border-amber-400/20 bg-amber-500/5 p-6 space-y-3">
        <h2 className="text-lg font-bold text-amber-200">Ride Highlights</h2>
        <ul className="space-y-2">
          {ride.highlights.map((h) => (
            <li
              key={h}
              className="flex items-start gap-2.5 text-sm sm:text-base text-gray-200"
            >
              <CheckCircle2 className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4 text-gray-200 leading-relaxed text-base sm:text-lg">
        {ride.story.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </section>

      <section className="rounded-3xl border border-amber-400/30 bg-gradient-to-r from-amber-500/15 via-slate-900 to-pink-500/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            Watch the Ride Reel on {siteConfig.links.instagramHandle}
          </h2>
          <p className="text-sm text-gray-300">
            {siteConfig.rider.dailyReelTime} • {siteConfig.rider.tagline}
          </p>
        </div>
        <a
          href={ride.reelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-bold text-sm shrink-0"
        >
          <Instagram className="w-4 h-4" />
          Open Reel on Instagram
        </a>
      </section>
    </article>
  );
}
