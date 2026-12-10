import { cacheLife } from "next/cache";
import { latestReleaseApiUrl, RELEASE_CACHE_SECONDS, toReleaseInfo, type GitHubRelease, type ReleaseInfo } from "./platforms";

/**
 * The latest release of a repository, read from the public GitHub API.
 *
 * The result is cached on the server and refreshed about every ten minutes,
 * so however many people visit, each product costs at most six API requests
 * an hour. No token is needed. If GITHUB_TOKEN happens to be set it is used,
 * which raises GitHub's rate limit, but the site works without it.
 *
 * A failure is returned as { status: "error" } and kept for one minute only.
 * The download section then asks GitHub from the visitor's browser instead.
 */
export async function getLatestRelease(repo: string): Promise<ReleaseInfo> {
  "use cache";

  const result = await fetchLatestRelease(repo);
  if (result.status === "error") {
    cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  } else {
    cacheLife({ stale: 300, revalidate: RELEASE_CACHE_SECONDS, expire: 86400 });
  }
  return result;
}

async function fetchLatestRelease(repo: string): Promise<ReleaseInfo> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const response = await fetch(latestReleaseApiUrl(repo), {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) return { status: "none" };
    if (!response.ok) return { status: "error" };
    return toReleaseInfo((await response.json()) as GitHubRelease);
  } catch {
    return { status: "error" };
  }
}
