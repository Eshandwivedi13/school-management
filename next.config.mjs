// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost'],
  },
  // Remove turbopack config if not needed
  // turbopack: {
  //   // ... turbopack configuration
  // },
}

export default nextConfig