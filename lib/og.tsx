import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

/**
 * An icon from public/ as a data URL, so it can be drawn into a preview image.
 * Cached, which lets the preview images be generated once when the site is built.
 */
export async function iconDataUrl(publicPath: string) {
  "use cache";
  cacheLife("max");
  const svg = await readFile(join(process.cwd(), "public", publicPath), "utf8");
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
