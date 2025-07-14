// src/pages/blog/[slug].js

import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { Share2, Facebook, Twitter, Linkedin } from "lucide-react";

const staticFaq = [
  {
    question: "Professionelle SEO-Optimierung für E-Shops",
    answer: `E-Commerce-Shops profitieren erheblich von einer starken Sichtbarkeit in den Suchmaschinen­ergebnissen. 
Als unverzichtbarer Vertriebskanal – neben Social-Media-Plattformen – trägt SEO entscheidend zum Umsatzwachstum bei. 
Für Unternehmen, die nicht in bezahlte Anzeigen investieren möchten oder sich einen Vorsprung vor der Konkurrenz sichern wollen, ist professionelle Suchmaschinenoptimierung essenziell.`,
  },
  {
    question: "Wie lange dauert die Erstellung einer Website?",
    answer:
      "Regel 3–6 Wochen – je nach Anzahl der Seiten, Feedback-Zyklen und Sonderwünschen.",
  },
  {
    question: "Was ist der Unterschied zwischen Webdesign und Webentwicklung?",
    answer:
      "Webdesign kümmert sich um Aussehen und Struktur, während Webentwicklung die technische Umsetzung (z. B. Programmierung) übernimmt.",
  },
];

export default function BlogDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);

  const BASE_URL = "https://backend.web-austria.at";
  const readingTime = "3 Min";

  // build teaser from first 40 words of blog.content (strip HTML tags)
  const teaserHtml = blog
    ? (() => {
        const text = blog.content.replace(/<[^>]+>/g, " ");
        const words = text.split(/\s+/).filter(Boolean).slice(0, 40);
        return `<p>${words.join(" ")}…</p>`;
      })()
    : "";

  useEffect(() => {
    if (!slug) return;
    fetch(`${BASE_URL}/api/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Blog not found");
        return res.json();
      })
      .then((data) => {
        setBlog(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <div className="text-center py-20">Loading…</div>;
  if (error) {
    router.push("/404");
    return null;
  }

  return (
    <>
      <Head>
        <title>{blog.title} | Web Austria</title>
        <meta name="description" content={blog.description || ""} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/${blog.slug}/`}
        />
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

        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      {/* TOP HEADER */}
      <section className="bg-white pt-16 px-4">
        {/* <Link
          href="/blog"
          className="inline-flex items-center text-blue-600 hover:underline"
        >
          ← Zurück zum Blog
        </Link> */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-extrabold">{blog.title}</h1>
          <div
            className="text-lg text-gray-700"
            dangerouslySetInnerHTML={{ __html: teaserHtml }}
          />
        </div>

        {/* Meta row */}
        <div className="max-w-7xl mx-auto mt-6 flex flex-wrap gap-8 text-sm text-gray-600">
          <div>
            <span className="font-medium">Date:</span>{" "}
            {new Date(blog.date).toLocaleDateString("de-DE", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div>
            <span className="font-medium">Read:</span> {readingTime}
          </div>
        </div>

        {/* Hero image at fixed dimensions */}
        {blog.images?.[0] && (
          <div className="mt-10 max-w-7xl mx-auto relative overflow-hidden rounded-lg shadow-md">
            <Image
              src={`${BASE_URL}${blog.images[0]}`}
              alt={blog.title}
              width={1464}
              height={830}
              objectFit="cover"
            />
          </div>
        )}
      </section>

      {/* MAIN CONTENT + STICKY SIDEBAR */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* STICKY SIDEBAR */}
          <aside className="hidden md:block md:col-span-1">
            <div className="sticky top-16 self-start space-y-6">
              <Link href="/" className="flex items-center space-x-2">
                <Image
                  src="/assets/images/svgweb.svg"
                  alt="Web Austria"
                  width={32}
                  height={32}
                />
                <span className="text-xl font-bold">Web Austria</span>
              </Link>
              <hr className="border-gray-200" />
              <ul className="space-y-4 text-gray-700">
                <li className="flex justify-between">
                  <span className="font-medium">Date</span>
                  <span>
                    {new Date(blog.date).toLocaleDateString("de-DE", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Read</span>
                  <span>{readingTime}</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Share</span>
                  <div className="flex space-x-3 text-gray-500">
                    <Facebook size={18} className="hover:text-blue-600" />
                    <Twitter size={18} className="hover:text-blue-400" />
                    <Linkedin size={18} className="hover:text-blue-700" />
                    <Share2 size={18} />
                  </div>
                </li>
              </ul>
            </div>
          </aside>

          {/* ARTICLE */}
          <article className="md:col-span-3 space-y-12">
            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </div>

            {/* Sub-images grid */}
            {blog.images.slice(1).length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                {blog.images.slice(1).map((img, i) => (
                  <div
                    key={i}
                    className="w-full h-60 relative rounded-lg overflow-hidden shadow"
                  >
                    <Image
                      src={`${BASE_URL}${img}`}
                      alt={`${blog.title} – Bild ${i + 2}`}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* STATIC FAQ */}
            <section className="mt-12 space-y-6">
              <h2 className="text-2xl font-semibold">
                Häufig gestellte Fragen zum Webdesign in Österreich
              </h2>
              {staticFaq.map((item, idx) => (
                <div key={idx}>
                  {openIndex === idx ? (
                    <div
                      className="bg-black text-white p-6 rounded-lg cursor-pointer"
                      onClick={() => setOpenIndex(null)}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-medium">
                          {String(idx + 1).padStart(2, "0")} {item.question}
                        </span>
                        <span className="text-2xl">−</span>
                      </div>
                      <p className="whitespace-pre-wrap">{item.answer}</p>
                    </div>
                  ) : (
                    <button
                      className="w-full flex justify-between items-center py-4 text-left"
                      onClick={() => setOpenIndex(idx)}
                    >
                      <span className="font-medium">
                        {String(idx + 1).padStart(2, "0")} {item.question}
                      </span>
                      <span className="text-2xl">+</span>
                    </button>
                  )}
                </div>
              ))}

              <div className="mt-6 text-gray-700 prose max-w-none">
                <p>
                  Webdesign ist kein Luxus, sondern Grundlage in einem digitalen
                  Markt wie Österreich. Eine starke Website ist ein Muss. Sie
                  ist nicht nur Aushängeschild, sondern aktiver Vertriebs- und
                  Kommunikationskanal. Wer hier spart, spart am falschen Ende.
                </p>
                <br></br>
                <p>
                  <Link href="/" className="text-black ">
                    Erfahren Sie mehr über unsere Leistungen rund um
                    <span className="font-bold underline">
                      {" "}
                      professionelles Webdesign in<br></br> Österreich
                    </span>
                  </Link>
                </p>
              </div>
            </section>

            {/* BOTTOM CTA */}
            <div className="bg-blue-700 text-white rounded-lg overflow-hidden">
              <div className="p-8 md:flex items-center justify-between">
                <h3 className="text-2xl font-medium">
                  Setzen Sie sich heute mit uns in Verbindung und beginnen
                  <br />
                  Sie Ihre Reise zur Webexzellenz.
                </h3>
                <Link
                  href="/kontakt"
                  className="mt-4 md:mt-0 inline-block bg-white text-black px-6 py-3 rounded font-medium"
                >
                  Kontakt
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
