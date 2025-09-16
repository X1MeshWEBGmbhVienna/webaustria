// lib/sitemap.ts
import { SitemapStream, streamToPromise } from "sitemap";
import fs from "fs";
import path from "path";

interface Blog {
  slug: string;
}

const baseUrl = "https://www.web-austria.at/";

// Helper: ensure trailing slash on paths
const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

// Helper: turn a filename into a route
const toRoute = (name: string) =>
  name === "index" ? "/" : withSlash(`/${name.replace(/index$/, "")}`);

// Collect reference detail routes from the filesystem (best-effort)
const getProjectRoutes = (): string[] => {
  try {
    const dir = path.join(process.cwd(), "src", "pages", "referenzen");
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".tsx"));
    return files
      .map((f) => f.replace(/\.tsx$/, ""))
      .filter((name) => name !== "index")
      .map((name) => withSlash(`/referenzen/${name}`));
  } catch {
    return [];
  }
};

// Collect statically-authored blog posts residing in src/pages/blog/*.tsx (best-effort)
const getStaticBlogRoutes = (): string[] => {
  try {
    const dir = path.join(process.cwd(), "src", "pages", "blog");
    const files = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".tsx"))
      .filter((f) => !f.startsWith("[") && f !== "index.tsx");
    return files
      .map((f) => f.replace(/\.tsx$/, ""))
      .map((name) => withSlash(`/blog/${name}`));
  } catch {
    return [];
  }
};

// Fetch dynamic blog posts from backend
const getRemoteBlogRoutes = async (): Promise<string[]> => {
  try {
    const response = await fetch("https://backend.web-austria.at/api/blogs");
    const blogs: Blog[] = await response.json();
    return blogs.map((b) => withSlash(`/blog/${b.slug}`));
  } catch (error) {
    console.error("Error fetching blogs for sitemap:", error);
    return [];
  }
};

// Pages: core marketing pages and projects
export const generatePagesSitemap = async () => {
  const sitemapStream = new SitemapStream({ hostname: baseUrl });

  const corePages = [
    { url: "/", changefreq: "daily", priority: 1.0 },
    { url: "/uber-uns/", changefreq: "yearly", priority: 0.6 },
    {
      url: "/webdesign-und-entwicklungsdienste/",
      changefreq: "monthly",
      priority: 0.8,
    },
    { url: "/kontakt/", changefreq: "yearly", priority: 0.6 },
  ];

  const servicePages = [
    { url: "/website-kosten/", changefreq: "monthly", priority: 0.9 },
    { url: "/webdesign-oesterreich/", changefreq: "monthly", priority: 0.9 },
    { url: "/website-erstellen-lassen-wien/", changefreq: "monthly", priority: 0.9 },
    { url: "/app-entwicklung-wien/", changefreq: "monthly", priority: 0.9 },
    { url: "/onlineshop-agentur-in-wien/", changefreq: "monthly", priority: 0.9 },
    { url: "/homepage-erstellen-lassen/", changefreq: "monthly", priority: 0.9 },
    { url: "/webdesign-graz/", changefreq: "monthly", priority: 0.9 },
    { url: "/grafik-design/", changefreq: "monthly", priority: 0.8 },
    { url: "/ux-agentur-wien/", changefreq: "monthly", priority: 0.8 },
    { url: "/social-media-agentur-wien/", changefreq: "monthly", priority: 0.7 },
    { url: "/seo-wien/", changefreq: "monthly", priority: 0.9 },
    { url: "/wordpress-agentur-wien/", changefreq: "monthly", priority: 0.8 },
  ];

  [...corePages, ...servicePages].forEach((entry) =>
    sitemapStream.write(entry)
  );

  sitemapStream.end();
  const xml = await streamToPromise(sitemapStream).then((d) => d.toString());
  return xml;
};

// Referenzen: Listing + alle Projektseiten
export const generateReferenzenSitemap = async () => {
  const sitemapStream = new SitemapStream({ hostname: baseUrl });

  // Listing-Seite der Referenzen
  sitemapStream.write({ url: "/referenzen/", changefreq: "monthly", priority: 0.7 });

  // Detailseiten aus dem Dateisystem
  const projectRoutes = getProjectRoutes();
  projectRoutes.forEach((url) =>
    sitemapStream.write({ url, changefreq: "yearly", priority: 0.5 })
  );

  sitemapStream.end();
  const xml = await streamToPromise(sitemapStream).then((d) => d.toString());
  return xml;
};

// Blog: listing page and all posts (static + backend)
export const generateBlogSitemap = async () => {
  const sitemapStream = new SitemapStream({ hostname: baseUrl });

  sitemapStream.write({ url: "/blog/", changefreq: "daily", priority: 0.9 });

  const staticPosts = getStaticBlogRoutes();
  const remotePosts = await getRemoteBlogRoutes();

  Array.from(new Set<string>([...staticPosts, ...remotePosts])).forEach((url) =>
    sitemapStream.write({ url, changefreq: "monthly", priority: 0.7 })
  );

  sitemapStream.end();
  const xml = await streamToPromise(sitemapStream).then((d) => d.toString());
  return xml;
};

// Legal: imprint and privacy
export const generateLegalSitemap = async () => {
  const sitemapStream = new SitemapStream({ hostname: baseUrl });

  const legalPages = [
    { url: "/impressum/", changefreq: "yearly", priority: 0.5 },
    { url: "/datenschutzerklarung/", changefreq: "yearly", priority: 0.5 },
  ];

  legalPages.forEach((e) => sitemapStream.write(e));

  sitemapStream.end();
  const xml = await streamToPromise(sitemapStream).then((d) => d.toString());
  return xml;
};

// Sitemap index that references the three category sitemaps
export const generateSitemapIndex = async () => {
  const now = new Date().toISOString();
  const entries = [
    `${baseUrl}sitemap-pages.xml`,
    `${baseUrl}sitemap-referenzen.xml`,
    `${baseUrl}sitemap-blog.xml`,
    `${baseUrl}sitemap-legal.xml`,
  ];

  const body = entries
    .map(
      (loc) =>
        `<sitemap><loc>${loc}</loc><lastmod>${now}</lastmod></sitemap>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`;
  return xml;
};

// Backwards-compatible default export: sitemap index
const defaultExport = generateSitemapIndex;
export default defaultExport;
