import { NextResponse } from "next/server";
import { GITHUB_USERNAME } from "@/data/social";

export interface GitHubRepoPayload {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  isFork: boolean;
  topics: string[];
}

export interface GitHubProfilePayload {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
}

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "SWATI-GRH3-Portfolio/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        cache: "no-store",
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12&type=owner`,
        {
          headers,
          cache: "no-store",
        }
      ),
    ]);

    if (profileRes.status === 403 || reposRes.status === 403) {
      return NextResponse.json(
        {
          ok: false,
          error: "GitHub API rate limit reached. Visit github.com/swatigrh3 directly.",
          profile: null,
          repos: [],
        },
        { status: 429 }
      );
    }

    if (!profileRes.ok || !reposRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: `GitHub API returned HTTP ${!profileRes.ok ? profileRes.status : reposRes.status}.`,
          profile: null,
          repos: [],
        },
        { status: 502 }
      );
    }

    const rawProfile = await profileRes.json();
    const rawRepos = await reposRes.json();

    const profile: GitHubProfilePayload = {
      login: rawProfile.login,
      name: rawProfile.name ?? null,
      bio: rawProfile.bio ?? null,
      avatarUrl: rawProfile.avatar_url,
      htmlUrl: rawProfile.html_url,
      publicRepos: Number(rawProfile.public_repos ?? 0),
      followers: Number(rawProfile.followers ?? 0),
      following: Number(rawProfile.following ?? 0),
    };

    const repos: GitHubRepoPayload[] = Array.isArray(rawRepos)
      ? rawRepos.map((repo) => ({
          id: Number(repo.id),
          name: String(repo.name),
          description: repo.description ? String(repo.description) : null,
          htmlUrl: String(repo.html_url),
          language: repo.language ? String(repo.language) : null,
          stars: Number(repo.stargazers_count ?? 0),
          updatedAt: String(repo.updated_at),
          isFork: Boolean(repo.fork),
          topics: Array.isArray(repo.topics) ? repo.topics.map(String) : [],
        }))
      : [];

    return NextResponse.json({
      ok: true,
      profile,
      repos,
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to reach GitHub REST API right now.",
        profile: null,
        repos: [],
      },
      { status: 502 }
    );
  }
}
