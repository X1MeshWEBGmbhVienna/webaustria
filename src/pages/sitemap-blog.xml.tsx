import { GetServerSideProps } from "next";
import { generateBlogSitemap } from "../lib/sitemap";

const SitemapBlog = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const xml = await generateBlogSitemap();
    res.setHeader("Content-Type", "application/xml");
    res.write(xml);
    res.end();
  } catch (error) {
    res.statusCode = 500;
    res.write("Failed to generate blog sitemap");
    res.end();
  }

  return { props: {} };
};

export default SitemapBlog;

