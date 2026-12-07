/** @type {import('next').NextConfig} */
const nextConfig = {
  // Dev only: lets the dev server's HMR work when opened over Tailscale.
  allowedDevOrigins: ["100.99.35.46", "archlinux.taild0d1fe.ts.net"],
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "moprojects.s3.us-east-2.amazonaws.com",
        pathname: "/portfolio/**",
      },
    ],
  },
};

export default nextConfig;
