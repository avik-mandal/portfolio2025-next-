"use client";

import React, { useEffect, useState } from "react";
import { Github, Star, GitFork, ExternalLink, Code2 } from "lucide-react";
import { siteConfig, GithubRepoFallback } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

interface RepoItem {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  fork?: boolean;
}

const CACHE_KEY = "avik_github_repos_v1";
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

export default function GitHubReposSection() {
  const [repos, setRepos] = useState<GithubRepoFallback[]>(
    siteConfig.githubFallbackRepos
  );
  const [totalStars, setTotalStars] = useState(
    siteConfig.githubFallbackRepos.reduce((acc, r) => acc + r.stargazers_count, 0)
  );
  const [publicRepoCount, setPublicRepoCount] = useState<string>(
    siteConfig.developerStats.projectsCompleted
  );

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.repos)) {
            if (active) {
              setRepos(cached.repos);
              setTotalStars(cached.totalStars);
              if (cached.publicRepoCount) setPublicRepoCount(cached.publicRepoCount);
            }
            return;
          }
        }

        const headers: HeadersInit = {
          Accept: "application/vnd.github+json",
        };
        if (siteConfig.tokens.githubToken) {
          headers.Authorization = `Bearer ${siteConfig.tokens.githubToken}`;
        }

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${siteConfig.links.githubUsername}`, {
            headers,
          }),
          fetch(
            `https://api.github.com/users/${siteConfig.links.githubUsername}/repos?sort=updated&per_page=6`,
            { headers }
          ),
        ]);

        if (!reposRes.ok) return;
        const data: RepoItem[] = await reposRes.json();
        const filtered = data
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description:
              r.description || "Open-source project by Avik Mandal on GitHub.",
            language: r.language || "TypeScript",
            stargazers_count: r.stargazers_count ?? 0,
            forks_count: r.forks_count ?? 0,
            html_url: r.html_url,
          }));

        let repoCountStr = publicRepoCount;
        if (userRes.ok) {
          const userData = await userRes.json();
          if (typeof userData.public_repos === "number") {
            repoCountStr = `${userData.public_repos}+`;
          }
        }

        if (filtered.length > 0 && active) {
          const starsSum = filtered.reduce(
            (sum, r) => sum + (r.stargazers_count || 0),
            0
          );
          setRepos(filtered);
          setTotalStars(starsSum);
          setPublicRepoCount(repoCountStr);
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              ts: Date.now(),
              repos: filtered,
              totalStars: starsSum,
              publicRepoCount: repoCountStr,
            })
          );
        }
      } catch {
        // Silently keep fallback cards when offline or rate-limited
      }
    }

    loadRepos();
    return () => {
      active = false;
    };
  }, [publicRepoCount]);

  return (
    <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">
            <Github className="w-4 h-4" />
            Open Source &amp; Code
          </div>
          <h3 className="text-2xl font-bold text-white">
            GitHub Repositories (@{siteConfig.links.githubUsername})
          </h3>
        </div>

        {/* GitHub Stats Strip */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm">
            <span className="text-gray-400">Public Repos: </span>
            <strong className="text-white">{publicRepoCount}</strong>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm">
            <span className="text-gray-400">Stars: </span>
            <strong className="text-amber-300">{totalStars}</strong>
          </div>
          <a
            href={siteConfig.links.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("follow_click", {
                platform: "github",
                source: "github_section",
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs sm:text-sm hover:bg-cyan-300 transition"
          >
            <Github className="w-4 h-4" />
            Follow on GitHub
          </a>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-white/10 bg-slate-950/70 p-5 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-2 font-bold text-white group-hover:text-cyan-300 transition truncate">
                  <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="truncate">{repo.name}</span>
                </span>
                <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-cyan-300 shrink-0" />
              </div>
              <p className="text-xs sm:text-sm text-gray-400 line-clamp-2">
                {repo.description}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-300 pt-2 border-t border-white/5">
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                {repo.language}
              </span>
              <div className="flex items-center gap-3 text-gray-400">
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400" />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="w-3.5 h-3.5" />
                  {repo.forks_count}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
