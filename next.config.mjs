/** @type {import('next').NextConfig} */
const nextConfig = {
  // The dev launcher uses its own cache so a production build cannot replace
  // chunks while the port-forwarded development server is running.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
