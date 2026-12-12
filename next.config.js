/** @type {import('next').NextConfig} */
const gone = [
  "/index-two",
  "/index-three",
  "/index-four",
  "/index-five",
  "/doctor",
  "/doctor-details",
  "/appointments",
  "/pricing",
  "/shop",
  "/product-details",
  "/gallery",
  "/faq",
];

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      ...gone.map((source) => ({ source, destination: "/", permanent: true })),
      { source: "/service-details", destination: "/service", permanent: true },
    ];
  },
};

module.exports = nextConfig;
