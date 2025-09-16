import type { NextApiRequest, NextApiResponse } from "next";
import { generatePagesSitemap } from "../../lib/sitemap";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const xml = await generatePagesSitemap();
    res.setHeader("Content-Type", "application/xml");
    res.status(200).send(xml);
  } catch (e) {
    res.status(500).json({ error: "Failed to generate pages sitemap" });
  }
}

