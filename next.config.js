/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/webp', 'image/avif'],
    unoptimized: true,
    dangerouslyAllowSVG: true,
  },
  env: {
    BUSINESS_NAME: 'Stella Beauty Salon',
    BUSINESS_PHONE: '+971 4 333 9080',
    BUSINESS_ADDRESS: 'Silicon Gates - 1 Bldg 1st Floor - Nadd Hessa - Dubai Silicon Oasis - Dubai - United Arab Emirates',
  },
};

module.exports = nextConfig;
