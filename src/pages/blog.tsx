import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import router from "next/router";

const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
};

const BlogSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [blogPosts, setBlogPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [postIdToDelete, setPostIdToDelete] = useState<number | null>(null);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("token");
    router.push("/intern/");
  };

  const handleCreateBlog = () => {
    router.push("/create-blog/");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }

    const fetchBlogs = async () => {
      try {
        const response = await fetch(
          "https://backend.web-austria.at/api/blogs"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch blogs");
        }
        const data = await response.json();

        if (Array.isArray(data)) {
          const sortedPosts = data.sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          );
          setBlogPosts(sortedPosts);
        } else {
          setBlogPosts([]);
        }

        setLoading(false);
      } catch (error: any) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const handleDelete = async () => {
    if (postIdToDelete === null) return;

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        `https://backend.web-austria.at/api/blogs/${postIdToDelete}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete blog post");
      }

      setBlogPosts((prevPosts) =>
        prevPosts.filter((post) => post.id !== postIdToDelete)
      );
      setShowModal(false);
      setPostIdToDelete(null);
    } catch (error: any) {
      setError(error.message);
    }
  };

  const openModal = (id: number) => {
    setPostIdToDelete(id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setPostIdToDelete(null);
  };

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!Array.isArray(filteredPosts) || filteredPosts.length === 0) {
    return <p>No posts available</p>;
  }
  return (
    <>
      <Head>
        <title>
          Blog zu Webentwicklung, Outsourcing, Design & Digitalisierung | Web
          Austria
        </title>
        <meta
          name="description"
          content="Entdecken Sie in den Blogbeiträgen von Web Austria alles über Webentwicklung, Outsourcing, UI/UX Design, Grafikdesign, E-Commerce und Digitalisierung."
        />
        <link rel="canonical" href="https://www.web-austria.at/blog/" />

        <link rel="profile" href="https://microformats.org/profile/h-card" />
        {/* Schema.org Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Web Agentur in Österreich",
            url: "https://www.web-austria.at/",
            logo: "https://www.web-austria.at/_next/image/?url=%2F_next%2Fstatic%2Fmedia%2FWeb-austria-logo.4f66a90c.webp&w=256&q=75",
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+43 676 655 9798",
                contactType: "Customer Service",
                areaServed: "AT",
                availableLanguage: "German",
                email: "info@web-austria.at",
              },
            ],
            sameAs: [
              "https://www.facebook.com/x1meshweb",
              "https://twitter.com/yourpage",
              "https://www.instagram.com/x1meshweb/?igsh=bW43NGppMzlnYWFy",
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Your Street Address Here",
              addressLocality: "Wien",
              addressRegion: "Wien",
              postalCode: "Your Postal Code Here",
              addressCountry: "AT",
            },
          })}
        </script>
        {/* Open Graph Meta Tags */}
        <meta
          property="og:title"
          content="Web Agentur in Österreich - Webdesign Wien"
        />
        <meta
          property="og:description"
          content="Ihre professionelle Web Agentur in Österreich. Wir bieten maßgeschneiderte Webdesign- und Entwicklungsdienstleistungen für beeindruckende, funktionale Websites."
        />
        <meta
          property="og:image"
          content="https://yourwebsite.com/assets/images/og-image.jpg"
        />
        <meta property="og:url" content="https://www.web-austria.at/blog/" />
        <meta property="og:type" content="website" />
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Web Agentur in Österreich - Webdesign Wien"
        />
        <meta
          name="twitter:description"
          content="Ihre professionelle Web Agentur in Österreich. Wir bieten maßgeschneiderte Webdesign- und Entwicklungsdienstleistungen für beeindruckende, funktionale Websites."
        />
        <meta
          name="twitter:image"
          content="https://yourwebsite.com/assets/images/twitter-card-image.jpg"
        />
        {/* Add other headers as needed */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <section className="bg-white py-16 ">
        <div className="w-full max-w-7xl mx-auto">
          <h1 className="md:text-5xl text-2xl whitespace-nowrap px-8 md:px-0 md:text-start font-medium mb-10 md:ml-5">
            Einblicke und Ressourcen
          </h1>

          {/* Category Tabs */}
          <div className="md:flex grid grid-cols-1 mb-10 md:ml-5 px-8 md:px-0 overflow-x-auto md:overflow-visible">
            <div className="flex space-x-2 whitespace-nowrap cursor-pointer">
              {[
                "All",
                "Entwicklung",
                "Grafikdesign",
                "UI / UX Design",
                "Allgemein",
              ].map((category) => (
                <h3
                  key={category}
                  className={`px-4 py-2 transition ${
                    selectedCategory === category
                      ? "border-b-2 border-blue-500 text-blue-800"
                      : "text-black hover:text-blue-800"
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </h3>
              ))}
            </div>
          </div>

          {/* Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPosts.slice(0, 14).map((post) => (
              <div
                key={post.id}
                className="bg-white p-6 transition-shadow duration-300 ease-in-out space-y-4"
              >
                <Link href={`/blog/${generateSlug(post.title)}`} passHref>
                  <Image
                    src={
                      post.image
                        ? `https://backend.web-austria.at${post.image}`
                        : "/default-placeholder.png"
                    }
                    alt={post.title}
                    width={600}
                    height={400}
                    className="mb-5"
                  />
                </Link>
                <div className="text-sm text-gray-500 mb-2 space-x-2">
                  <button className="border border-gray-500 rounded-full px-4 py-2">
                    {new Date(post.date).toLocaleDateString("de-DE", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </button>
                  <button className="border border-blue-500 rounded-full px-4 py-2">
                    {post.category}
                  </button>
                </div>
                <h2 className="md:text-2xl text-xl mb-3">{post.title}</h2>

                {isLoggedIn && (
                  <div className="flex space-x-2">
                    <Link href={`/blog/edit/${post.slug}`} passHref>
                      <button className="bg-black text-white px-4 py-2 rounded">
                        Bearbeiten
                      </button>
                    </Link>
                    <button
                      className="bg-red-700 text-white px-4 py-2 rounded"
                      onClick={() => openModal(post.id)}
                    >
                      Löschen
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        {isLoggedIn && (
          <>
            <button
              onClick={handleCreateBlog}
              className="mt-4 w-full bg-black text-white p-2 rounded-md hover:bg-black transition"
            >
              Blog erstellen
            </button>
            <button
              onClick={handleLogout}
              className="mt-4 w-full bg-red-600 text-white p-2 rounded-md hover:bg-red-700 transition"
            >
              Abmelden
            </button>
          </>
        )}
      </section>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold mb-4">Löschung bestätigen</h3>
            <p className="mb-4">
              Sind Sie sicher, dass Sie diesen Blogbeitrag löschen möchten?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                className="bg-black text-white px-4 py-2 rounded"
                onClick={closeModal}
              >
                Abbrechen
              </button>
              <button
                className="bg-red-700 text-white px-4 py-2 rounded"
                onClick={handleDelete}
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

export default BlogSection;
