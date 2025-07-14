// lib/sitemap.ts
import { SitemapStream, streamToPromise } from "sitemap";

interface Blog {
  slug: string;
}

const generateSitemap = async () => {
  const baseUrl = "https://www.web-austria.at/";

  const staticPages = [
    { url: "/", changefreq: "daily", priority: 1.0 },
    { url: "/uber-uns/", changefreq: "yearly", priority: 0.6 },
    {
      url: "/webdesign-und-entwicklungsdienste/",
      changefreq: "monthly",
      priority: 0.8,
    },
    { url: "/projects/", changefreq: "monthly", priority: 0.7 },
    { url: "/blog/", changefreq: "daily", priority: 0.9 },
    { url: "/karriere/", changefreq: "yearly", priority: 0.5 },
    { url: "/kontakt/", changefreq: "yearly", priority: 0.6 },
    { url: "/impressum/", changefreq: "yearly", priority: 0.5 },
    { url: "/datenschutzerklarung/", changefreq: "yearly", priority: 0.5 },
  ];

  // Define dynamic routes for services and projects
  const dynamicRoutes = [
    {
      url: "/website-erstellen-lassen-wien/",
      changefreq: "monthly",
      priority: 0.9,
    },
    { url: "/app-entwicklung-wien/", changefreq: "monthly", priority: 0.9 },
    {
      url: "/onlineshop-agentur-in-wien/",
      changefreq: "monthly",
      priority: 0.9,
    },
    {
      url: "/homepage-erstellen-lassen/",
      changefreq: "monthly",
      priority: 0.9,
    },
    {
      url: "/webdesign-graz/",
      changefreq: "monthly",
      priority: 0.9,
    },
    { url: "/grafik-design/", changefreq: "monthly", priority: 0.8 },
    { url: "/ux-agentur-wien/", changefreq: "monthly", priority: 0.8 },
    {
      url: "/social-media-agentur-wien/",
      changefreq: "monthly",
      priority: 0.7,
    },
    { url: "/seo-wien/", changefreq: "monthly", priority: 0.9 },
    // Projects
    { url: "/projects/alushaj/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/ekena/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/elektro/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/lick/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/marku/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/mesh-web/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/notrufe/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/osteopathie/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/physio/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/pizzaboy/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/scholl/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/ventum/", changefreq: "yearly", priority: 0.5 },
    { url: "/projects/vienna/", changefreq: "yearly", priority: 0.5 },
  ];

  // Fetch dynamic blog posts from backend
  try {
    const response = await fetch("https://backend.web-austria.at/api/blogs");
    const blogs: Blog[] = await response.json();

    blogs.forEach((blog: Blog) => {
      const blogUrl = `/blog/${blog.slug}/`;
      dynamicRoutes.push({
        url: blogUrl,
        changefreq: "monthly",
        priority: 0.7,
      });
    });
  } catch (error) {
    console.error("Error fetching blogs for sitemap:", error);
  }

  const sitemapStream = new SitemapStream({ hostname: baseUrl });

  // Write all pages to the sitemap stream
  staticPages.forEach((page) => sitemapStream.write(page));
  dynamicRoutes.forEach((route) => sitemapStream.write(route));

  sitemapStream.end();

  // Convert sitemap stream to XML
  const xml = await streamToPromise(sitemapStream).then((data) =>
    data.toString()
  );
  return xml;
};

export default generateSitemap;
