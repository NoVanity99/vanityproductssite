import { ImageResponse } from "next/og";
import { iconDataUrl, ogSize } from "@/lib/og";
import { products, site } from "@/products.config";

export const alt = "The Vanity family of apps";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const icons = await Promise.all(products.map((product) => iconDataUrl(product.icon)));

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
        }}
      >
        <div style={{ display: "flex", gap: 28 }}>
          {icons.map((src) => (
            <img key={src} src={src} width={132} height={132} alt="" />
          ))}
        </div>
        <div style={{ marginTop: 56, fontSize: 104, fontWeight: 700, letterSpacing: -4 }}>{site.name}</div>
        <div style={{ marginTop: 8, fontSize: 40, color: "#6e6e73" }}>Apps for the things you love.</div>
      </div>
    ),
    size,
  );
}
