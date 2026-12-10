import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeviceFrame } from "@/components/device-frame";
import { DownloadSection } from "@/components/download-section";
import { accentStyle, ProductIcon } from "@/components/product-icon";
import { getLatestRelease } from "@/lib/releases";
import { getProduct, products } from "@/products.config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const title = `${product.name} – ${product.tagline}`;
  return {
    title: { absolute: title },
    description: product.description,
    alternates: { canonical: `/${product.slug}` },
    openGraph: { title, description: product.description, url: `/${product.slug}` },
    icons: { icon: product.icon },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const release = await getLatestRelease(product.repo);

  return (
    <div data-accent style={accentStyle(product)}>
      <section className="intro mx-auto max-w-3xl px-5 pb-14 pt-16 text-center sm:pb-20 sm:pt-24">
        <ProductIcon product={product} className="mx-auto size-24 rounded-[22%] shadow-lift sm:size-28" />
        <h1 className="mt-8 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">{product.name}</h1>
        <p className="mt-4 text-balance text-2xl font-medium tracking-tight text-accent-text sm:text-[28px]">
          {product.tagline}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-text-soft sm:text-xl">
          {product.description}
        </p>
        <div className="mt-9">
          <a
            href="#download"
            className="inline-flex items-center rounded-full bg-accent px-7 py-3 text-[17px] font-medium text-white transition hover:brightness-110 active:scale-[0.98]"
          >
            Download
          </a>
        </div>
      </section>

      {product.screenshots.length > 0 && (
        <section aria-label="Screenshots" className="pb-20 sm:pb-28">
          <ul className="no-scrollbar flex snap-x snap-mandatory items-center gap-6 overflow-x-auto [justify-content:safe_center] px-[max(1.25rem,calc((100vw-72rem)/2))] pb-10 pt-4 sm:gap-10">
            {product.screenshots.map((shot, index) => (
              <li
                key={shot.src}
                className={`shrink-0 snap-center ${
                  shot.frame === "phone" ? "w-[min(46vw,224px)]" : "w-[min(86vw,620px)]"
                }`}
              >
                <figure>
                  <DeviceFrame shot={shot} priority={index === 0} />
                  <figcaption className="mt-5 text-center text-[13px] text-text-soft">{shot.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="features" className="bg-bg-soft">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
          <h2 id="features" className="reveal text-center text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
            What it does.
          </h2>
          <ul className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <li
                key={feature.title}
                className="reveal rounded-3xl bg-surface p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="block h-1 w-8 rounded-full bg-accent" />
                <h3 className="mt-5 text-xl font-semibold tracking-tight">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-text-soft">{feature.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="download" aria-labelledby="download-title" className="scroll-mt-12">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
          <div className="reveal text-center">
            <h2 id="download-title" className="text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
              Get {product.name}.
            </h2>
            <p className="mt-4 text-lg text-text-soft">Free. Always the latest version, straight from GitHub.</p>
          </div>
          <div className="mt-12">
            <DownloadSection productName={product.name} repo={product.repo} release={release} />
          </div>
        </div>
      </section>
    </div>
  );
}
