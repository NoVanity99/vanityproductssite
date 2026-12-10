import Link from "next/link";
import { products, site } from "@/products.config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[var(--header)] backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Products" className="mx-auto flex h-12 max-w-5xl items-center gap-2 px-5">
        <Link href="/" className="mr-auto py-2 text-[17px] font-semibold tracking-tight">
          {site.name}
        </Link>
        <ul className="no-scrollbar -mr-2 flex items-center overflow-x-auto">
          {products.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/${product.slug}`}
                className="block whitespace-nowrap px-2.5 py-2 text-[13px] text-text-soft transition-colors hover:text-text sm:px-3.5"
              >
                {product.navLabel}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
