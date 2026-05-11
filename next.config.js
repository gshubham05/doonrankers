/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/cbse', destination: '/cbse/class-10', permanent: false },
      { source: '/icse', destination: '/icse/class-10', permanent: false },
      { source: '/ib',   destination: '/ib/class-10',   permanent: false },
      { source: '/thank-you', destination: '/thank-you/general', permanent: false },
      { source: '/admin', destination: '/admin/dashboard', permanent: false },
    ];
  },
};

module.exports = nextConfig;
