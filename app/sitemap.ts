import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { products } from "@/products.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [{ url: base }, ...products.map((product) => ({ url: `${base}/${product.slug}` }))];
}
