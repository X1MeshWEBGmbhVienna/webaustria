import { useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { Share2, Facebook, Twitter, Linkedin } from "lucide-react";

// Static FAQ section (unchanged)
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

// Helper: generate a fallback meta description from content
function getMetaDescription(blog) {
  if (blog?.description && blog.description.trim() !== "") {
    return blog.description.trim();
  }
  if (blog?.content) {
    const text = blog.content.replace(/<[^>]+>/g, " ");
    const words = text.split(/\s+/).filter(Boolean).slice(0, 30);
    return words.join(" ") + "…";
  }
  return "Blogbeitrag bei Web Austria – Aktuelle Einblicke zu Webdesign, Entwicklung & Digitalisierung.";
}

// Helper for teaser (first 40 words of content)
function getTeaser(content) {
  if (!content) return "";
  const text = content.replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter(Boolean).slice(0, 40);
  return `<p>${words.join(" ")}…</p>`;
}

export default function BlogDetail({ blog }) {
  const [openIndex, setOpenIndex] = useState(0);
  const BASE_URL = "https://backend.web-austria.at";
  const readingTime = "3 Min";
  const teaserHtml = getTeaser(blog?.content);

  // Always generate a unique meta description
  const metaDescription = getMetaDescription(blog);

  if (!blog) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold">404 – Blog nicht gefunden</h1>
        <Link
          href="/blog"
          className="mt-4 inline-block text-blue-600 underline"
        >
          Zurück zum Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{blog.title} | Web Austria</title>
        <meta name="description" content={metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/${blog.slug}/`}
        />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={metaDescription} />
        <meta
          property="og:image"
          content={
            blog.images?.[0]
              ? `${BASE_URL}${blog.images[0]}`
              : "https://yourwebsite.com/assets/images/og-image.jpg"
          }
        />
        <meta property="og:type" content="article" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      {/* TOP HEADER */}
      <section className="bg-white pt-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Title - always a single h1 per blog post */}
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

        {/* Hero image */}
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
            {blog.images && blog.images.slice(1).length > 0 && (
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
                <br />
                <p>
                  <Link href="/" className="text-black ">
                    Erfahren Sie mehr über unsere Leistungen rund um
                    <span className="font-bold underline">
                      {" "}
                      professionelles Webdesign in
                      <br /> Österreich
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

// SSR: Fetch blog post data
export async function getServerSideProps(context) {
  const { slug } = context.params;
  const BASE_URL = "https://backend.web-austria.at";
  let blog = null;

  try {
    const res = await fetch(`${BASE_URL}/api/${slug}`);
    if (!res.ok) throw new Error("Blog not found");
    blog = await res.json();
  } catch {
    // Show 404 if blog not found
    return { props: { blog: null } };
  }

  return {
    props: {
      blog,
    },
  };
}
