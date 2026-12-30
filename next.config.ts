import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES !== "false";
const repoBasePath = "/flow-AI";

const nextConfig: NextConfig = {
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: repoBasePath,
        assetPrefix: repoBasePath,
        trailingSlash: true,
      }
    : {}),
  env: {
    NEXT_PUBLIC_GITHUB_PAGES: isGitHubPages ? "true" : "false",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
