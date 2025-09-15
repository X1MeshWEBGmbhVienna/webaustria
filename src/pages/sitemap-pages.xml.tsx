import { GetServerSideProps } from "next";
import { generatePagesSitemap } from "../lib/sitemap";

const SitemapPages = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const xml = await generatePagesSitemap();
    res.setHeader("Content-Type", "application/xml");
    res.write(xml);
    res.end();
  } catch (error) {
    res.statusCode = 500;
    res.write("Failed to generate pages sitemap");
    res.end();
  }

  return { props: {} };
};

export default SitemapPages;

