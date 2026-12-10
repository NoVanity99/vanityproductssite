import Link from "next/link";
import { products, site } from "@/products.config";

export async function SiteFooter() {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-soft">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 text-[13px] text-text-soft sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {products.map((product) => (
            <li key={product.slug}>
              <Link href={`/${product.slug}`} className="transition-colors hover:text-text">
                {product.name}
              </Link>
            </li>
          ))}
          <li>
            <a href={site.github} className="transition-colors hover:text-text">
              GitHub
            </a>
          </li>
        </ul>
        <p>
          © {year} {site.name}. Free to download.
        </p>
      </div>
    </footer>
  );
}
