// Platforms and the rules that map GitHub release files to them.
// This module has no server or browser dependencies: the server uses it when
// it prerenders a page, and the browser uses it for the direct-to-GitHub fallback.

export type Platform = "windows" | "macos" | "linux" | "android" | "ios";

export const PLATFORMS: { id: Platform; label: string; extensions: string[] }[] = [
  { id: "windows", label: "Windows", extensions: [".exe", ".msi"] },
  { id: "macos", label: "macOS", extensions: [".dmg", ".pkg"] },
  { id: "linux", label: "Linux", extensions: [".appimage", ".deb", ".rpm"] },
  { id: "android", label: "Android", extensions: [".apk"] },
  { id: "ios", label: "iOS", extensions: [".ipa"] },
];

export type ReleaseFile = {
  name: string;
  url: string;
  size: number;
  /** Short description such as "Apple silicon · .dmg" */
  detail: string;
};

export type PlatformDownloads = Record<Platform, { main: ReleaseFile | null; others: ReleaseFile[] }>;

export type ReleaseInfo =
  | {
      status: "ok";
      version: string;
      publishedAt: string;
      pageUrl: string;
      downloads: PlatformDownloads;
    }
  /** The repository has no published release yet. */
  | { status: "none" }
  /** GitHub could not be reached, or refused the request (rate limit). */
  | { status: "error" };

type GitHubAsset = { name: string; browser_download_url: string; size: number };
export type GitHubRelease = {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  created_at: string;
  html_url: string;
  assets: GitHubAsset[];
};

function extensionOf(name: string, extensions: string[]) {
  const lower = name.toLowerCase();
  return extensions.find((ext) => lower.endsWith(ext)) ?? null;
}

function architectureOf(name: string): "universal" | "arm" | "x64" | null {
  const n = name.toLowerCase();
  if (/universal/.test(n)) return "universal";
  if (/arm64|aarch64|applesilicon|apple-silicon|armv[78]/.test(n)) return "arm";
  if (/x64|x86_64|x86-64|amd64|intel/.test(n)) return "x64";
  return null;
}

/**
 * Lower is better. When a release has several files for one platform, the
 * main button gets the one most people should use:
 * - a small "Installer" (it fetches the newest build itself), then "Setup";
 * - the file type listed first for the platform (.exe before .msi, and so on);
 * - on macOS a universal build, then Apple silicon, then Intel;
 * - elsewhere 64-bit Intel/AMD before ARM.
 */
function rank(platform: Platform, name: string, extensions: string[]) {
  const n = name.toLowerCase();
  const kind = /installer/.test(n) ? 0 : /setup/.test(n) ? 1 : 2;
  const type = extensions.indexOf(extensionOf(name, extensions) ?? "");
  const arch = architectureOf(name);
  const archOrder =
    platform === "macos"
      ? { universal: 0, arm: 1, none: 2, x64: 3 }
      : { universal: 0, x64: 1, none: 2, arm: 3 };
  return kind * 100 + type * 10 + archOrder[arch ?? "none"];
}

function describe(platform: Platform, name: string, extensions: string[]) {
  const ext = extensionOf(name, extensions) ?? "";
  const type = ext === ".appimage" ? ".AppImage" : ext;
  const arch = architectureOf(name);
  const archLabel =
    arch === "universal"
      ? "Universal"
      : arch === "arm"
        ? platform === "macos"
          ? "Apple silicon"
          : "ARM64"
        : arch === "x64"
          ? platform === "macos"
            ? "Intel"
            : "64-bit"
          : null;
  return archLabel ? `${archLabel} · ${type}` : type;
}

export function matchAssets(assets: GitHubAsset[]): PlatformDownloads {
  const result = {} as PlatformDownloads;
  for (const { id, extensions } of PLATFORMS) {
    const files = assets
      .filter((asset) => extensionOf(asset.name, extensions))
      .sort((a, b) => rank(id, a.name, extensions) - rank(id, b.name, extensions) || a.name.localeCompare(b.name))
      .map((asset) => ({
        name: asset.name,
        url: asset.browser_download_url,
        size: asset.size,
        detail: describe(id, asset.name, extensions),
      }));
    result[id] = { main: files[0] ?? null, others: files.slice(1) };
  }
  return result;
}

export function toReleaseInfo(release: GitHubRelease): ReleaseInfo {
  return {
    status: "ok",
    version: release.tag_name.replace(/^v(?=\d)/, ""),
    publishedAt: release.published_at ?? release.created_at,
    pageUrl: release.html_url,
    downloads: matchAssets(release.assets ?? []),
  };
}

export const latestReleaseApiUrl = (repo: string) => `https://api.github.com/repos/${repo}/releases/latest`;
export const releasesPageUrl = (repo: string) => `https://github.com/${repo}/releases/latest`;

/** How long release data is reused before GitHub is asked again. */
export const RELEASE_CACHE_SECONDS = 600;

export function formatSize(bytes: number) {
  if (bytes >= 1024 * 1024) {
    const mb = bytes / (1024 * 1024);
    return `${mb >= 100 ? Math.round(mb) : mb.toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function formatDate(iso: string) {
  // A fixed locale and time zone, so the server and the browser print the same text.
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
