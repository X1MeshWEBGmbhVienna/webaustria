import { GetServerSideProps } from "next";
import { generateReferenzenSitemap } from "../lib/sitemap";

const SitemapReferenzen = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const xml = await generateReferenzenSitemap();
    res.setHeader("Content-Type", "application/xml");
    res.write(xml);
    res.end();
  } catch (error) {
    res.statusCode = 500;
    res.write("Failed to generate referenzen sitemap");
    res.end();
  }

  return { props: {} };
};

export default SitemapReferenzen;

