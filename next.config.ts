import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /* Photographs are served as the files in /public/images, already sized and
     compressed, instead of through the host's image optimizer: that service is
     metered, and once its quota is spent every photograph on the site fails
     with a 402. Keep new files to about 2000px on the long side. */
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
