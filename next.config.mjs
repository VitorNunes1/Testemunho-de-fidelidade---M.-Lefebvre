// Set GITHUB_PAGES=true (done by the deploy workflow) to produce a static
// export under the repository sub-path for GitHub Pages. Local dev / Vercel
// builds are unaffected.
const isPages = process.env.GITHUB_PAGES === 'true';
const repo = 'Testemunho-de-fidelidade---M.-Lefebvre';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  ...(isPages
    ? {
        output: 'export',
        basePath: `/${repo}`,
        assetPrefix: `/${repo}/`,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
