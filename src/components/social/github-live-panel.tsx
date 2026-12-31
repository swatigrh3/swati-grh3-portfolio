"use client";

import { useEffect, useState } from "react";
import { AlertCircle, ArrowUpRight, RefreshCw, Star } from "lucide-react";
import type { GitHubProfilePayload, GitHubRepoPayload } from "@/app/api/github/route";
import { GITHUB_USERNAME } from "@/data/social";
import { CopyButton } from "./copy-button";
import { SocialIcon } from "./social-icons";

interface GitHubState {
  status: "loading" | "ready" | "error";
  profile: GitHubProfilePayload | null;
  repos: GitHubRepoPayload[];
  error: string | null;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function GitHubLivePanel() {
  const [state, setState] = useState<GitHubState>({
    status: "loading",
    profile: null,
    repos: [],
    error: null,
  });

  const loadData = async () => {
    setState((s) => ({ ...s, status: "loading", error: null }));
    try {
      const res = await fetch("/api/github", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setState({
          status: "error",
          profile: null,
          repos: [],
          error: data.error || "Unable to fetch live GitHub data.",
        });
        return;
      }
      setState({
        status: "ready",
        profile: data.profile,
        repos: Array.isArray(data.repos) ? data.repos : [],
        error: null,
      });
    } catch {
      setState({
        status: "error",
        profile: null,
        repos: [],
        error: "Network error while contacting GitHub API proxy.",
      });
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github", { cache: "no-store", signal: controller.signal })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setState({
            status: "error",
            profile: null,
            repos: [],
            error: data.error || "Unable to fetch live GitHub data.",
          });
          return;
        }
        setState({
          status: "ready",
          profile: data.profile,
          repos: Array.isArray(data.repos) ? data.repos : [],
          error: null,
        });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setState({
          status: "error",
          profile: null,
          repos: [],
          error: "Network error while contacting GitHub API proxy.",
        });
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-os-border pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-os-cyan">
            <SocialIcon platform="github" className="h-4 w-4" />
            <span>LIVE GITHUB TELEMETRY {"//"} @{GITHUB_USERNAME}</span>
          </div>
          <h2 className="mt-1 font-sans text-2xl font-bold text-os-text sm:text-3xl">
            Public Repositories
          </h2>
          <p className="mt-1 text-sm text-os-text-dim">
            Fetched live via GitHub REST API — zero fabricated repositories, stars, or contribution graphs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void loadData()}
            className="inline-flex items-center gap-1.5 border border-os-border bg-os-panel px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-os-text-dim hover:border-os-cyan/60 hover:text-os-cyan"
          >
            <RefreshCw className={`h-3 w-3 ${state.status === "loading" ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <CopyButton
            value={`https://github.com/${GITHUB_USERNAME}`}
            label="Copy URL"
          />
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-os-cyan bg-os-cyan/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-os-cyan hover:bg-os-cyan hover:text-[#050607]"
          >
            <span>Open GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Real Profile Strip */}
      {state.status === "ready" && state.profile && (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="border border-os-border bg-os-surface p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
              Account
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-os-text">
              {state.profile.name || `@${state.profile.login}`}
            </div>
            {state.profile.bio && (
              <div className="mt-1 text-xs text-os-text-dim line-clamp-2">
                {state.profile.bio}
              </div>
            )}
          </div>
          <div className="border border-os-border bg-os-surface p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
              Public Repositories
            </div>
            <div className="mt-1 font-sans text-2xl font-bold text-os-cyan">
              {state.profile.publicRepos}
            </div>
          </div>
          <div className="border border-os-border bg-os-surface p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-os-text-muted">
              Followers / Following
            </div>
            <div className="mt-1 font-sans text-2xl font-bold text-os-text">
              {state.profile.followers}{" "}
              <span className="text-base font-normal text-os-text-muted">
                / {state.profile.following}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* States */}
      {state.status === "loading" && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-36 animate-pulse border border-os-border bg-os-surface p-5"
            >
              <div className="h-4 w-1/2 bg-os-elevated" />
              <div className="mt-3 h-3 w-full bg-os-elevated/70" />
              <div className="mt-2 h-3 w-2/3 bg-os-elevated/50" />
            </div>
          ))}
        </div>
      )}

      {state.status === "error" && (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-os-amber/40 bg-os-amber/10 px-4 py-4 font-mono text-xs text-os-amber">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{state.error}</span>
          </div>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border border-os-amber/60 px-2.5 py-1 text-[10px] uppercase hover:bg-os-amber hover:text-[#050607]"
          >
            <span>Visit Profile</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      )}

      {state.status === "ready" && state.repos.length === 0 && (
        <div className="border border-os-border bg-os-surface px-6 py-10 text-center font-mono text-xs text-os-text-muted">
          No public repositories returned yet for @{GITHUB_USERNAME}.
        </div>
      )}

      {state.status === "ready" && state.repos.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {state.repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between border border-os-border bg-os-surface p-5 transition-colors hover:border-os-cyan/70 hover:bg-os-panel"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="truncate font-mono text-sm font-semibold text-os-text group-hover:text-os-cyan">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-os-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-os-cyan" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-os-text-dim line-clamp-3">
                  {repo.description || "No repository description provided."}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-os-border/60 pt-3 font-mono text-[10px] text-os-text-muted">
                <div className="flex items-center gap-3">
                  <span className="text-os-cyan">
                    {repo.language || "Unclassified"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3 text-os-amber" />
                    {repo.stars}
                  </span>
                </div>
                <span>Updated {formatDate(repo.updatedAt)}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
