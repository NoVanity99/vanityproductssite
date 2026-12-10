import type { Metadata } from "next";
import Link from "next/link";
import { DeviceFrame } from "@/components/device-frame";
import { accentStyle, ProductIcon } from "@/components/product-icon";
import { products, site } from "@/products.config";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: site.title, description: site.description, url: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="intro mx-auto max-w-4xl px-5 pb-16 pt-20 text-center sm:pb-24 sm:pt-32">
        <p className="text-[15px] font-medium text-text-soft">The Vanity family</p>
        <h1 className="mt-4 text-balance text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-7xl">
          Apps for the things you love.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-xl leading-relaxed text-text-soft sm:text-2xl">
          Games, music, movies and your home screen. Four apps, free to download, with no ads and no accounts to
          create here.
        </p>
        <div className="mt-10 flex justify-center gap-3">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/${product.slug}`}
              aria-label={product.name}
              className="transition duration-300 hover:-translate-y-1"
            >
              <ProductIcon product={product} className="size-14 rounded-[22%] shadow-card sm:size-16" />
            </Link>
          ))}
        </div>
      </section>

      <section aria-label="Products" className="bg-bg-soft">
        <div className="mx-auto grid max-w-6xl gap-5 px-5 py-16 sm:py-24 md:grid-cols-2">
          {products.map((product, index) => {
            const shot = product.screenshots[0];
            return (
              <Link
                key={product.slug}
                href={`/${product.slug}`}
                data-accent
                style={accentStyle(product)}
                className="reveal group flex flex-col overflow-hidden rounded-[28px] bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="px-8 pt-9 sm:px-10 sm:pt-11">
                  <ProductIcon product={product} className="size-16 rounded-[22%] shadow-card" />
                  <h2 className="mt-6 text-[28px] font-semibold leading-tight tracking-tight sm:text-[32px]">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-lg text-text-soft">{product.tagline}</p>
                  <p className="mt-5 inline-flex items-center gap-1 text-[17px] font-medium text-accent-text">
                    Learn more and download
                    <svg viewBox="0 0 12 12" className="size-3 transition group-hover:translate-x-1" aria-hidden="true">
                      <path d="m4 2 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </p>
                </div>
                {shot && (
                  <div className="mt-10 flex h-56 justify-center overflow-hidden px-8 sm:h-64 sm:px-10">
                    <div
                      className={`transition duration-500 group-hover:-translate-y-2 ${
                        shot.frame === "phone" ? "w-[46%] max-w-[230px]" : "w-full"
                      }`}
                    >
                      <DeviceFrame shot={shot} priority={index < 2} sizes="(max-width: 768px) 80vw, 480px" />
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
        <ul className="grid gap-10 text-center sm:grid-cols-3">
          {[
            ["Always the latest version", "Every download button points at the newest release, straight from GitHub."],
            ["No ads, no tracking", "Nothing to sign up for on this site. Download and go."],
            ["Open on GitHub", "Each app’s code and release history is public."],
          ].map(([title, text]) => (
            <li key={title} className="reveal">
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-text-soft">{text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
