/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build a fully static site (HTML/CSS/JS in ./out) — no Node.js server runs in
  // production, so server-side Next.js vulnerabilities do not apply.
  output: 'export',

  reactStrictMode: true,

  // next/image optimisation needs a server; static export serves images as-is.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
