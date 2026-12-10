"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { PlatformIcon } from "./platform-icon";
import {
  formatDate,
  formatSize,
  latestReleaseApiUrl,
  PLATFORMS,
  RELEASE_CACHE_SECONDS,
  releasesPageUrl,
  toReleaseInfo,
  type Platform,
  type ReleaseInfo,
} from "@/lib/platforms";

function detectPlatform(): Platform | null {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return "android";
  // iPadOS reports itself as a Mac, but a Mac has no touch screen.
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macos";
  if (/Linux|X11|CrOS/i.test(ua)) return "linux";
  return null;
}

const subscribeToNothing = () => () => {};

/**
 * Asks GitHub from the visitor's browser. Only used when the server could not
 * get the release itself. The answer is kept in localStorage for ten minutes,
 * so reloading the page does not use up the visitor's GitHub rate limit.
 */
async function loadReleaseInBrowser(repo: string): Promise<ReleaseInfo> {
  const key = `vanity-release:${repo}`;
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null") as { savedAt: number; info: ReleaseInfo } | null;
    if (saved && Date.now() - saved.savedAt < RELEASE_CACHE_SECONDS * 1000) return saved.info;
  } catch {
    // Unreadable or blocked storage: carry on and ask GitHub.
  }

  let info: ReleaseInfo;
  try {
    const response = await fetch(latestReleaseApiUrl(repo), {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 404) info = { status: "none" };
    else if (!response.ok) return { status: "error" };
    else info = toReleaseInfo(await response.json());
  } catch {
    return { status: "error" };
  }

  try {
    localStorage.setItem(key, JSON.stringify({ savedAt: Date.now(), info }));
  } catch {
    // Storage is full or blocked: the release still shows, it just isn't kept.
  }
  return info;
}

export function DownloadSection({
  productName,
  repo,
  release,
}: {
  productName: string;
  repo: string;
  release: ReleaseInfo;
}) {
  const detected = useSyncExternalStore(subscribeToNothing, detectPlatform, () => null);
  const [fromBrowser, setFromBrowser] = useState<ReleaseInfo | null>(null);

  const serverFailed = release.status === "error";
  useEffect(() => {
    if (!serverFailed) return;
    let cancelled = false;
    loadReleaseInBrowser(repo).then((info) => {
      if (!cancelled) setFromBrowser(info);
    });
    return () => {
      cancelled = true;
    };
  }, [serverFailed, repo]);

  const info = serverFailed ? fromBrowser : release;
  const checking = info === null;

  if (info?.status === "error") {
    return (
      <div className="mx-auto max-w-xl rounded-3xl bg-surface p-8 text-center shadow-card">
        <p className="text-lg font-semibold">We couldn’t reach GitHub just now.</p>
        <p className="mt-2 text-text-soft">
          {productName} is still available. Get the latest version from its releases page.
        </p>
        <a
          href={releasesPageUrl(repo)}
          className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 font-medium text-white transition hover:brightness-110 active:scale-[0.98]"
        >
          <PlatformIcon name="github" className="size-5" />
          Open the releases page
        </a>
      </div>
    );
  }

  const ok = info?.status === "ok" ? info : null;
  const otherFiles = ok
    ? PLATFORMS.flatMap(({ id, label }) => ok.downloads[id].others.map((file) => ({ ...file, label })))
    : [];

  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-5">
        {PLATFORMS.map(({ id, label }) => {
          const file = ok?.downloads[id].main ?? null;
          const isMain = detected === id;
          const layout =
            "flex h-full w-full items-center gap-4 rounded-2xl px-5 py-4 text-left sm:flex-col sm:gap-3 sm:px-3 sm:py-6 sm:text-center";
          const content = (
            <>
              <PlatformIcon name={id} className="size-7 shrink-0 sm:size-8" />
              <span className="min-w-0 flex-1 sm:flex-none">
                <span className="block text-[17px] font-semibold leading-tight">{label}</span>
                <span className="mt-1 block truncate text-[13px] opacity-70">
                  {file ? `${file.detail} · ${formatSize(file.size)}` : checking ? "Checking…" : "Coming soon"}
                </span>
              </span>
              {file && (
                <svg viewBox="0 0 20 20" className="size-5 shrink-0 opacity-70 sm:hidden" aria-hidden="true">
                  <path
                    d="M10 3v10m0 0 4-4m-4 4-4-4M4 16.5h12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </>
          );

          return (
            <li key={id} className="relative">
              {file ? (
                <a
                  href={file.url}
                  data-platform={id}
                  data-main={isMain || undefined}
                  aria-label={`Download ${productName} for ${label} (${file.name})`}
                  className={`${layout} transition duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
                    isMain
                      ? "bg-accent text-white shadow-lift hover:brightness-110"
                      : "bg-surface shadow-card hover:shadow-lift"
                  }`}
                >
                  {content}
                </a>
              ) : (
                <span
                  data-platform={id}
                  aria-disabled="true"
                  className={`${layout} cursor-not-allowed border border-dashed border-line text-text-soft ${
                    checking ? "animate-pulse" : ""
                  }`}
                >
                  {content}
                </span>
              )}
              {isMain && (
                <span className="pointer-events-none absolute -top-2.5 left-5 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-accent-text shadow-card ring-1 ring-line sm:left-1/2 sm:-translate-x-1/2 sm:whitespace-nowrap">
                  Your device
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-7 text-center text-[15px] text-text-soft" aria-live="polite">
        {checking && <p>Checking for the latest version…</p>}
        {info?.status === "none" && (
          <p>
            No release has been published yet.{" "}
            <a href={`https://github.com/${repo}`} className="text-accent-text hover:underline">
              Follow {productName} on GitHub
            </a>
          </p>
        )}
        {ok && (
          <>
            <p>
              <span className="font-medium text-text">Version {ok.version}</span>
              <span className="mx-2 opacity-50">·</span>
              Released {formatDate(ok.publishedAt)}
              <span className="mx-2 opacity-50">·</span>
              <a href={ok.pageUrl} className="text-accent-text hover:underline">
                Release notes
              </a>
            </p>
            {otherFiles.length > 0 && (
              <details className="group mt-4">
                <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-accent-text hover:underline [&::-webkit-details-marker]:hidden">
                  Other files for this version
                  <svg viewBox="0 0 12 12" className="size-3 transition group-open:rotate-180" aria-hidden="true">
                    <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <ul className="mx-auto mt-4 max-w-xl divide-y divide-line overflow-hidden rounded-2xl bg-surface text-left shadow-card">
                  {otherFiles.map((file) => (
                    <li key={file.name}>
                      <a href={file.url} className="flex items-center justify-between gap-4 px-5 py-3 transition hover:bg-bg-soft">
                        <span className="min-w-0">
                          <span className="block font-medium text-text">
                            {file.label} <span className="font-normal text-text-soft">· {file.detail}</span>
                          </span>
                          <span className="block truncate text-[13px]">{file.name}</span>
                        </span>
                        <span className="shrink-0 text-[13px]">{formatSize(file.size)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </>
        )}
      </div>
    </div>
  );
}
