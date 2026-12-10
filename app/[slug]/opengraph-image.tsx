import { ImageResponse } from "next/og";
import { iconDataUrl, ogSize } from "@/lib/og";
import { getProduct, products } from "@/products.config";

export const alt = "App icon, name and tagline";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) return new Response("Not found", { status: 404 });
  const icon = await iconDataUrl(product.icon);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#1d1d1f",
          padding: 80,
        }}
      >
        <img src={icon} width={184} height={184} alt="" />
        <div style={{ marginTop: 48, fontSize: 92, fontWeight: 700, letterSpacing: -3 }}>{product.name}</div>
        <div style={{ marginTop: 12, fontSize: 42, color: product.accent, textAlign: "center" }}>
          {product.tagline}
        </div>
      </div>
    ),
    size,
  );
}
