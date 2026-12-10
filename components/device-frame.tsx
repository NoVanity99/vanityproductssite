import Image from "next/image";
import type { Screenshot } from "@/products.config";

// Device frames are plain CSS, so a screenshot is only ever an image file.
// To replace an example screenshot with a real one, overwrite the file in
// public/screenshots/ (or point `src` at a new file in products.config.ts).
// Images are cropped from the top to fit the frame's shape:
// desktop 16:10, tv 16:9, phone 9:19.5.

const SIZES = {
  desktop: "(max-width: 768px) 86vw, 620px",
  tv: "(max-width: 768px) 86vw, 620px",
  phone: "(max-width: 768px) 46vw, 224px",
};

export function DeviceFrame({
  shot,
  priority = false,
  sizes,
}: {
  shot: Pick<Screenshot, "src" | "frame" | "alt">;
  priority?: boolean;
  sizes?: string;
}) {
  const image = (
    <Image
      src={shot.src}
      alt={shot.alt}
      fill
      sizes={sizes ?? SIZES[shot.frame]}
      preload={priority}
      loading={priority ? "eager" : "lazy"}
      className="object-cover object-top"
    />
  );

  if (shot.frame === "phone") {
    return (
      <div className="rounded-[13%/6%] bg-[#1b1b1f] p-[3.2%] shadow-lift ring-1 ring-black/10 dark:ring-white/15">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[10.5%/4.9%] bg-black">
          {image}
          <div className="absolute left-1/2 top-[1.6%] h-[2.6%] w-[26%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    );
  }

  if (shot.frame === "tv") {
    return (
      <div>
        <div className="rounded-[1.6%/2.8%] bg-[#1b1b1f] p-[1.1%] shadow-lift ring-1 ring-black/10 dark:ring-white/15">
          <div className="relative aspect-video overflow-hidden rounded-[0.8%/1.4%] bg-black">{image}</div>
        </div>
        <div className="mx-auto h-[10px] w-[12%] bg-[#2a2a2e] dark:bg-[#3a3a3e]" />
        <div className="mx-auto h-[5px] w-[34%] rounded-full bg-[#2a2a2e] dark:bg-[#3a3a3e]" />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-[#e8e8ed] shadow-lift ring-1 ring-black/10 dark:bg-[#2a2a2e] dark:ring-white/15">
      <div className="flex h-7 items-center gap-1.5 px-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-black">{image}</div>
    </div>
  );
}
