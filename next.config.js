module.exports = {
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    domains: [
      "www.web-austria.at",
      "localhost",
      "staging.web-austria.at",
      "backend.web-austria.at",
    ],
  },
  async headers() {
    return [
      {
        // Cache for static assets like JS, CSS, images, and fonts
        source: "/_next/static/(.*)", // Only cache Next.js static assets
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable", // Cache for 1 year
          },
        ],
      },
      {
        // Cache other assets (e.g., public folder files)
        source: "/(.*)\\.(js|css|jpg|png|svg|ico|woff2?)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Set no-cache for dynamic pages
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/sitemap.xml",
        destination: "/api/sitemap",
      },
    ];
  },

  async redirects() {
    return [
      {
        // Redirect non-www to www
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "web-austria.at",
          },
        ],
        destination: "https://www.web-austria.at/:path*",
        permanent: true,
      },
    ];
  },
};
