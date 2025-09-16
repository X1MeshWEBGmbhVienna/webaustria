import fs from "fs";
import path from "path";
import Link from "next/link";
import { GetServerSideProps } from "next";

type Props = {
  pages: string[];
  blogs: string[];
  legal: string[];
};

const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

const SitemapPage = ({ pages, blogs, legal }: Props) => {
  const Section = ({ title, items }: { title: string; items: string[] }) => (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((href) => (
          <li key={href}>
            <Link href={href} className="text-blue-600 hover:underline">
              {href}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Sitemap</h1>
      <p className="text-gray-600 mb-8">
        Eine übersichtliche Darstellung aller wichtigen Seiten unserer Website.
      </p>
      <Section title="Seiten" items={pages} />
      <Section title="Blog" items={blogs} />
      <Section title="Rechtliches" items={legal} />
    </main>
  );
};

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const corePages = [
    "/",
    "/uber-uns/",
    "/webdesign-und-entwicklungsdienste/",
    "/referenzen/",
    "/kontakt/",
  ];

  const servicePages = [
    "/website-kosten/",
    "/webdesign-oesterreich/",
    "/website-erstellen-lassen-wien/",
    "/app-entwicklung-wien/",
    "/onlineshop-agentur-in-wien/",
    "/homepage-erstellen-lassen/",
    "/webdesign-graz/",
    "/grafik-design/",
    "/ux-agentur-wien/",
    "/social-media-agentur-wien/",
    "/seo-wien/",
    "/wordpress-agentur-wien/",
  ];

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

  const getStaticBlogRoutes = (): string[] => {
    try {
      const dir = path.join(process.cwd(), "src", "pages", "blog");
      const files = fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".tsx"))
        .filter((f) => !f.startsWith("["));
      return ["/blog/", ...files.map((f) => withSlash(`/blog/${f.replace(/\.tsx$/, "")}`))];
    } catch {
      return ["/blog/"];
    }
  };

  const legal = ["/impressum/", "/datenschutzerklarung/"];

  const pages = [...corePages, ...servicePages, ...getProjectRoutes()];
  const blogs = Array.from(new Set(getStaticBlogRoutes()));

  return { props: { pages, blogs, legal } };
};

export default SitemapPage;
