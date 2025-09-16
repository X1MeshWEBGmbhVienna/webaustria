import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import Seo from "../components/Seo";
import { useRouter } from "next/router";

// TypeScript interface for blog post
interface BlogPost {
  id: number;
  title: string;
  slug: string;
  date: string;
  category: string;
  images: string[];
  excerpt?: string;
}

const generateSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

// Static posts
const staticPost: BlogPost = {
  id: 0,
  title: "Webdesign Österreich",
  slug: "webdesign-oesterreich",
  date: "2025-07-14T08:31:10.000Z",
  category: "Entwicklung",
  images: ["/assets/images/blog11.png"],
  excerpt:
    "Warum gutes Design für Unternehmen unverzichtbar ist? Webdesign ist längst nicht mehr nur eine Frage des guten Geschmacks – es ist ein entscheidender Erfolgsfaktor für Unternehmen in Österreich.",
};

const staticPost2: BlogPost = {
  id: -1,
  title: "Was ist Webdesign?",
  slug: "was-ist-webdesign",
  date: "2025-07-25T10:00:00.000Z",
  category: "Allgemein",
  images: ["/assets/images/blogwas.png"],
  excerpt:
    "Was genau bedeutet Webdesign und warum ist es für moderne Unternehmen so entscheidend? In diesem Beitrag klären wir die Grundlagen.",
};

const staticPost3: BlogPost = {
  id: -2,
  title: "Webdesign Salzburg",
  slug: "webdesign-salzburg-agentur",
  date: "2025-08-18T00:00:00.000Z",
  category: "Allgemein",
  images: ["/assets/images/blog-22.png"],
  excerpt:
    "Was genau bedeutet Webdesign und warum ist es für moderne Unternehmen so entscheidend? In diesem Beitrag klären wir die Grundlagen.",
};

interface BlogPageProps {
  blogPosts?: BlogPost[];
  isLoggedIn?: boolean;
}

const BlogPage: React.FC<BlogPageProps> = ({
  blogPosts = [],
  isLoggedIn = false,
}) => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [postIdToDelete, setPostIdToDelete] = useState<number | null>(null);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("token");
    router.push("/intern/");
  };

  const handleCreateBlog = () => router.push("/create-blog/");

  const openModal = (id: number) => {
    setPostIdToDelete(id);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setPostIdToDelete(null);
  };
  const handleDelete = async () => {
    if (postIdToDelete === null) return;
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `https://backend.web-austria.at/api/blogs/${postIdToDelete}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (!res.ok) throw new Error("Delete failed");
      router.replace(router.asPath);
    } catch (e) {
      console.error(e);
    } finally {
      closeModal();
    }
  };

  const filtered: BlogPost[] =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === selectedCategory);

  if (!filtered || filtered.length === 0)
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
            <p>Keine Beiträge verfügbar</p>
          </div>
        </section>
      </>
    );

  // helper për src nga backend – si e kishe më parë
  const toBackendSrc = (img: string) =>
    img.startsWith("http") ? img : `https://backend.web-austria.at${img}`;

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

          {/* Tabs */}
          <div className="flex space-x-4 overflow-auto mb-8">
            {[
              "All",
              "Entwicklung",
              "Grafikdesign",
              "UI / UX Design",
              "Allgemein",
            ].map((cat) => (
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

          {/* Posts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {filtered?.map((post) => (
              <div key={`${post.id}-${post.slug}`} className="space-y-4">
                {/* Static post 1 */}
                {post.id === 0 && (
                  <Link href="/blog/webdesign-oesterreich" className="block">
                    <Image
                      src="/assets/images/blog11.png"
                      alt="Webdesign Österreich"
                      width={600}
                      height={400}
                      className="w-full h-[280px] object-cover rounded-md"
                    />
                  </Link>
                )}

                {/* Static post 2 */}
                {post.id === -1 && (
                  <Link href="/blog/was-ist-webdesign" className="block">
                    <Image
                      src="/assets/images/blogwas.png"
                      alt="Was ist Webdesign?"
                      width={600}
                      height={400}
                      className="w-full h-[280px] object-cover rounded-md"
                    />
                  </Link>
                )}

                {/* Static post 3 */}
                {post.id === -2 && (
                  <Link
                    href="/blog/webdesign-salzburg-agentur"
                    className="block"
                  >
                    <Image
                      src="/assets/images/blog-22.png"
                      alt="Webdesign Salzburg"
                      width={600}
                      height={400}
                      className="w-full h-[280px] object-cover rounded-md"
                    />
                  </Link>
                )}

                {/* Dynamic posts from API only */}
                {post.id > 0 &&
                  post.images?.map((img: string, idx: number) => (
                    <Link
                      key={idx}
                      href={`/blog/${post.slug || generateSlug(post.title)}`}
                      className="block"
                    >
                      <Image
                        src={toBackendSrc(img)}
                        alt={post.title}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover rounded-md"
                      />
                    </Link>
                  ))}

                <div className="flex items-center space-x-4 text-sm">
                  <span className="px-4 py-2 border border-gray-300 rounded-full text-gray-700">
                    {new Date(post.date).toLocaleDateString("de-DE", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="px-4 py-2 border border-blue-500 rounded-full text-blue-500">
                    {post.category}
                  </span>
                </div>

                <h2 className="text-2xl font-medium">{post.title}</h2>

                {isLoggedIn && post.id > 0 && (
                  <div className="flex space-x-2">
                    <Link href={`/blog/edit/${post.slug}`}>
                      <button className="px-4 py-2 bg-black text-white rounded-md">
                        Bearbeiten
                      </button>
                    </Link>
                    <button
                      onClick={() => openModal(post.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-md"
                    >
                      Löschen
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {isLoggedIn && (
            <div className="mt-12 space-y-4">
              <button
                onClick={handleCreateBlog}
                className="w-full py-2 bg-black text-white rounded-md"
              >
                Blog erstellen
              </button>
              <button
                onClick={handleLogout}
                className="w-full py-2 bg-red-600 text-white rounded-md"
              >
                Abmelden
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Delete Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md max-w-sm w-full">
            <h3 className="text-lg font-bold mb-4">Löschung bestätigen</h3>
            <p className="mb-6">
              Sind Sie sicher, dass Sie diesen Beitrag löschen möchten?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-200 rounded-md"
              >
                Abbrechen
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-md"
              >
                Löschen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BlogPage;

// --- Server-Side Data Fetching (SEO + Defensive)
export async function getServerSideProps() {
  let blogPosts: BlogPost[] = [];
  try {
    const res = await fetch("https://backend.web-austria.at/api/blogs");
    if (res.ok) {
      const data = await res.json();
      const posts = Array.isArray(data) ? data : [];
      posts.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      const enriched: BlogPost[] = posts.map((p: any) => ({
        ...p,
        images: p.images || (p.image ? [p.image] : []),
        slug: p.slug || generateSlug(p.title),
      }));
      blogPosts = [staticPost3, staticPost2, staticPost, ...enriched];
    } else {
      blogPosts = [staticPost3, staticPost2, staticPost];
    }
  } catch {
    blogPosts = [staticPost3, staticPost2, staticPost];
  }

  return {
    props: {
      blogPosts: blogPosts || [],
      isLoggedIn: false,
    },
  };
}
