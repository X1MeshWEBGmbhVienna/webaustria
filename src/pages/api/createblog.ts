import type { NextApiRequest, NextApiResponse } from "next";
import { verifyToken } from "../../../utils/authMiddleware"; // Adjust the path as necessary
import { createBlog } from "../../../utils/blogService"; // Your blog creation logic

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "POST") {
    const token = req.headers.authorization?.split(" ")[1]; // Extract token from headers

    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No token provided" });
    }

    try {
      const decoded = await verifyToken(token); // Verify the token
      const userId = decoded.id; // Assuming your token has user ID

      // Proceed with blog creation
      const blogData = await createBlog(req.body, userId); // Pass userId
      return res.status(201).json(blogData);
    } catch (error) {
      console.error("Token verification failed:", error); // Log the error
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
