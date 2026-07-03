import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Permitir requests desde los dominios de preview del sandbox y localhost
  allowedDevOrigins: [
    "*.space-z.ai",
    "space-z.ai",
    "*.chatglm.cn",
    "chatglm.cn",
    "localhost",
    "127.0.0.1",
    "*.z.ai",
    "z.ai",
  ],
};

export default nextConfig;
