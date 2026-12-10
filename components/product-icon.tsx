import type { Product } from "@/products.config";

export function ProductIcon({ product, className }: { product: Pick<Product, "icon">; className?: string }) {
  // A plain <img>: the icons are small SVG files and need no optimizing.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={product.icon} alt="" width={512} height={512} className={className} />;
}

/** Sets the product's colour for everything inside the element it is spread on. */
export function accentStyle(product: Pick<Product, "accent" | "accentOnDark">) {
  return {
    "--accent-light": product.accent,
    "--accent-dark": product.accentOnDark,
  } as React.CSSProperties;
}
