// contexts/BlogContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

interface BlogPost {
  title: string;
  date: string;
  category: string;
  content: string;
}

interface BlogContextType {
  blogPosts: BlogPost[];
  addBlogPost: (post: BlogPost) => void;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const BlogProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  const addBlogPost = (post: BlogPost) => {
    setBlogPosts((prev) => [...prev, post]);
  };

  return (
    <BlogContext.Provider value={{ blogPosts, addBlogPost }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error("useBlog must be used within a BlogProvider");
  }
  return context;
};
