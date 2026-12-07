/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  ...(process.env.HOSTEUROPE_STANDALONE === "1" ? { output: "standalone" } : {}),
};
export default nextConfig;
