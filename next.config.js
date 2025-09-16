// next.config.js
const path = require("path");
const isDev = process.env.NODE_ENV === "development";
const isStaging = process.env.NODE_ENV === "staging";

// 🔧 Define backend host based on environment
const backendHost = isDev
  ? "http://localhost:5000"
  : isStaging
  ? "https://backend-staging.web-austria.at"
  : "https://backend.web-austria.at";

module.exports = {
  reactStrictMode: true,
  trailingSlash: true,
  // Silence workspace root inference warning by explicitly setting tracing root
  outputFileTracingRoot: __dirname,

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.web-austria.at" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "https", hostname: "staging.web-austria.at" },
      { protocol: "https", hostname: "backend.web-austria.at" },
      { protocol: "https", hostname: "backend-staging.web-austria.at" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },

  async headers() {
    return [
      {
        // Cache Next.js static chunks
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache static assets (images, fonts, etc.)
        source: "/(.*)\\.(js|css|jpg|jpeg|png|svg|ico|woff2?)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Disable cache for dynamic content
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
          {
            key: "Referrer-Policy",
            value: "no-referrer-when-downgrade",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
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
      {
        source: "/sitemap-pages.xml",
        destination: "/api/sitemap-pages",
      },
      {
        source: "/sitemap-referenzen.xml",
        destination: "/api/sitemap-referenzen",
      },
      {
        source: "/sitemap-blog.xml",
        destination: "/api/sitemap-blog",
      },
      {
        source: "/sitemap-legal.xml",
        destination: "/api/sitemap-legal",
      },
      {
        // 🔁 Proxy all API calls to backend
        source: "/api/:path*",
        destination: `${backendHost}/api/:path*`,
      },
    ];
  },

  async redirects() {
    return [
      // Fix common slug variants → canonical
      {
        source:
          "/blog/seo-sterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert",
        destination:
          "/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/",
        permanent: true,
      },
      {
        source:
          "/blog/seo-sterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/",
        destination:
          "/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/",
        permanent: true,
      },
      {
        source:
          "/blog/seo-österreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert",
        destination:
          "/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/",
        permanent: true,
      },
      {
        source:
          "/blog/seo-österreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/",
        destination:
          "/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/",
        permanent: true,
      },
      
      {
        source: "/karriere",
        destination: "/",
        permanent: true,
      },
      {
        source: "/karriere/",
        destination: "/",
        permanent: true,
      },
      {
        source: "/karriere/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/referenzen",
        permanent: true,
      },
      {
        source: "/projects/:path*",
        destination: "/referenzen/:path*",
        permanent: true,
      },
      {
        // Enforce www prefix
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
