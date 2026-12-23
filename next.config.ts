import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Trong lúc chuyển dần sang Next.js: trang bói hoàn chỉnh vẫn là tệp tĩnh public/index.html.
  // Địa chỉ gốc "/" phục vụ thẳng tệp đó cho tới khi có src/app/page.tsx thay thế.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/index.html" }], afterFiles: [], fallback: [] };
  },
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
