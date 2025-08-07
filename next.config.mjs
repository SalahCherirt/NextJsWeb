/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['res.cloudinary.com', 'upload.wikimedia.org'],
    remotePatterns: [
      //{protocol: 'https',hostname: 'www..com',}
    ],
  },
};

export default nextConfig;
