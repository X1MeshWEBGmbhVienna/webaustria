import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.SECRET_KEY as string; // Ensure to set this in your .env file

// Define an interface for the decoded token
interface DecodedToken {
  id: string; // Adjust based on your token's payload structure
  // Add any other properties you expect from the token
}

export const verifyToken = (token: string): Promise<DecodedToken> => {
  return new Promise((resolve, reject) => {
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
      if (err) {
        return reject(err); // Reject with error if token is invalid
      }
      resolve(decoded as DecodedToken); // Cast to DecodedToken for TypeScript
    });
  });
};
