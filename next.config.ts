import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The social preview images read the product icons from public/icons.
  outputFileTracingIncludes: { "/**/opengraph-image": ["./public/icons/**"] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
