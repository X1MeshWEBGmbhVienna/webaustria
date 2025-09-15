import { GetServerSideProps } from "next";
import { generateLegalSitemap } from "../lib/sitemap";

const SitemapLegal = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const xml = await generateLegalSitemap();
    res.setHeader("Content-Type", "application/xml");
    res.write(xml);
    res.end();
  } catch (error) {
    res.statusCode = 500;
    res.write("Failed to generate legal sitemap");
    res.end();
  }

  return { props: {} };
};

export default SitemapLegal;

