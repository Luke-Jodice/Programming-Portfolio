import "server-only";

import { showcase } from "~/components/ProjectShowcase";
import type { GithubRepo, ProgramCardData } from "~/lib/types";

const GITHUB_USER = "luke-jodice";
const REVALIDATE_SECONDS = 60 * 60;

/** Repos last pushed before this date (2023 coursework uploads) are hidden. */
const LISTED_SINCE = new Date("2024-01-01T00:00:00Z");

/** Add this topic to a repo on GitHub to always list it, whatever its age. */
const ALWAYS_LIST_TOPIC = "portfolio";

const featuredLinks = new Set(
  showcase.map((project) => project.repoLink.toLowerCase()),
);

function isListed(repo: GithubRepo): boolean {
  if (repo.fork || repo.archived) return false;
  // The profile README repo and the featured projects shown above the list.
  if (repo.name.toLowerCase() === GITHUB_USER) return false;
  if (featuredLinks.has(repo.html_url.toLowerCase())) return false;
  if (repo.topics?.includes(ALWAYS_LIST_TOPIC)) return true;
  if (!repo.description?.trim()) return false;
  return new Date(repo.pushed_at) >= LISTED_SINCE;
}

export async function getGithubRepos(): Promise<ProgramCardData[]> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "Luke-Jodice-Portfolio",
        },
        next: { revalidate: REVALIDATE_SECONDS },
      },
    );

    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}`);
    }

    const data = (await response.json()) as GithubRepo[];

    return data
      .filter(isListed)
      .map((repo) => ({
        title: repo.name,
        description: repo.description ?? "",
        repoLink: repo.html_url,
        technology: repo.language ?? undefined,
        lastUpdated: repo.pushed_at,
      }))
      .sort(
        (a, b) =>
          new Date(b.lastUpdated ?? 0).getTime() -
          new Date(a.lastUpdated ?? 0).getTime(),
      );
  } catch (error) {
    console.error("Error fetching Github repos:", error);
    return [];
  }
}
