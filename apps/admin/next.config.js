/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // output: 'standalone' auskommentiert – verhindert Pre-Render-Fehler „Html outside _document“ bei /404, /500 (Next.js 14).
  // Kein Rewrite für /api – die API-Route pages/api/[...path].ts leitet an die Backend-API weiter.
};

module.exports = nextConfig;
