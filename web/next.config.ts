/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: easy to put on global CDN / 国内对象存储镜像
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  poweredByHeader: false,
};

export default nextConfig;
