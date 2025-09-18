import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Seo from "../components/Seo";
import {
  sortedBlogPosts,
  type BlogPostMeta,
  resolveBlogImage,
} from "../data/blogPosts";

const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(sortedBlogPosts.map((post) => post.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, []);

  const filteredPosts: BlogPostMeta[] =
    selectedCategory === "All"
      ? sortedBlogPosts
      : sortedBlogPosts.filter((post) => post.category === selectedCategory);

  return (
    <>
      <Seo
        title="Blog | Web Austria"
        description="Aktuelle Blogbeiträge rund um Webentwicklung, Design & Digitalisierung."
        canonical="https://www.web-austria.at/blog/"
        type="website"
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl md:text-5xl font-medium mb-10">
            Einblicke und Ressourcen
          </h1>

          <div className="flex space-x-4 overflow-auto mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 whitespace-nowrap ${
                  selectedCategory === cat
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-500"
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredPosts.length === 0 ? (
            <p className="text-gray-500">Keine Beiträge verfügbar.</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {filteredPosts.map((post) => {
                const imageSrc = resolveBlogImage(post.image);
                const formattedDate = new Date(post.date).toLocaleDateString(
                  "de-DE",
                  {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                );

                return (
                  <div key={`${post.id}-${post.slug}`} className="space-y-4">
                    <Link href={`/blog/${post.slug}`} className="block">
                      <Image
                        src={imageSrc}
                        alt={post.title}
                        width={600}
                        height={400}
                        className="w-full h-[280px] object-cover rounded-md"
                      />
                    </Link>

                    <div className="flex items-center space-x-4 text-sm">
                      <span className="px-4 py-2 border border-gray-300 rounded-full text-gray-700">
                        {formattedDate}
                      </span>
                      <span className="px-4 py-2 border border-blue-500 rounded-full text-blue-500">
                        {post.category}
                      </span>
                    </div>

                    <h2 className="text-2xl font-medium">{post.title}</h2>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogPage;
