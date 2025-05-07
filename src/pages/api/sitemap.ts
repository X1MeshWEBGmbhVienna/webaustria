// pages/api/sitemap.ts
import { NextApiRequest, NextApiResponse } from "next";
import generateSitemap from "../../lib/sitemap";

const Sitemap = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    const sitemap = await generateSitemap();
    res.setHeader("Content-Type", "application/xml");
    res.write(sitemap);
    res.end();
  } catch (error) {
    res.status(500).json({ error: "Failed to generate sitemap" });
  }
};

export default Sitemap;
