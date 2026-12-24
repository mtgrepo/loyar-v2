/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_SECRET_KEY : process.env.NEXT_SECRET_KEY,
    NEXT_API_KEY: process.env.NEXT_API_KEY
  }
}

export default nextConfig
