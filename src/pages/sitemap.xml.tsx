import { GetServerSideProps } from "next";
import generateSitemap from "../lib/sitemap";

const Sitemap = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const sitemap = await generateSitemap();

    res.setHeader("Content-Type", "application/xml");
    res.write(sitemap);
    res.end();
  } catch (error) {
    res.statusCode = 500;
    res.write("Failed to generate sitemap");
    res.end();
  }

  return {
    props: {},
  };
};

export default Sitemap;
