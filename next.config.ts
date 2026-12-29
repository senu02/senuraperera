/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Cover images uploaded to the blog.
      new URL(
        "https://ovtcilkurceahijghvso.supabase.co/storage/v1/object/public/blog-images/**",
      ),
    ],
  },
};

module.exports = nextConfig;