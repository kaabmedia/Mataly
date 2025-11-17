/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebrick-finch-319506.hostingersite.com",
        pathname: "/wp-content/uploads/**"
      }
    ]
  }
}

export default nextConfig

