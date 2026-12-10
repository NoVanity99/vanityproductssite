/**
 * The address the site is served from, used for absolute links in social
 * previews and the sitemap. On Vercel this is filled in automatically; set
 * SITE_URL only if you want to force a different address.
 */
export function siteUrl() {
  const host = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (!host) return "http://localhost:3000";
  return host.startsWith("http") ? host : `https://${host}`;
}
