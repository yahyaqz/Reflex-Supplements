/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Editorial/fitness imagery is served from Unsplash (royalty-free).
    // Swap these for self-hosted Reflex assets in /public when available.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
