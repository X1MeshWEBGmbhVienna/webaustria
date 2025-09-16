import { useMemo, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { Instagram, Twitter as XIcon, Youtube, List, Tag as TagIcon, Mail, Share2, Clock } from "lucide-react";
import Section from "../../components/Section";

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

// Slugify util for anchors
function slugify(text) {
  return (text || "")
    .toString()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

// Extract H2 headings and inject id attributes
function injectHeadingIds(html) {
  if (!html) return { htmlWithIds: "", headings: [] };
  const headings = [];
  let index = 0;
  const htmlWithIds = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs, content) => {
    const hasId = /id\s*=\s*"([^"]+)"/i.test(attrs);
    const textOnly = content.replace(/<[^>]+>/g, " ").trim();
    const id = hasId ? attrs.match(/id\s*=\s*"([^"]+)"/i)[1] : slugify(textOnly || `section-${++index}`);
    headings.push({ id, title: textOnly || `Abschnitt ${index}` });
    const newAttrs = hasId ? attrs : `${attrs} id="${id}"`.trim();
    return `<h2${newAttrs}>${content}</h2>`;
  });
  return { htmlWithIds, headings };
}

export default function BlogDetail({ blog }) {
  const [openIndex, setOpenIndex] = useState(0);
  const BASE_URL = "https://backend.web-austria.at";
  const readingTime = "3 Min";
  const teaserHtml = getTeaser(blog?.content);

  // Always generate a unique meta description
  const metaDescription = getMetaDescription(blog);

  // Prepare content with H2 ids and a TOC list
  const { htmlWithIds, headings } = useMemo(() => injectHeadingIds(blog?.content), [blog?.content]);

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

      {/* Hero im Referenz‑Stil */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              Blog
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            {blog.title}
          </h1>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/assets/images/meritonshurdhani.png" alt="Meriton Shurdhani" width={44} height={44} className="rounded-full" />
              <div className="leading-tight">
                <p className="font-semibold text-gray-900">Meriton Shurdhani</p>
                <p className="text-xs text-gray-500">Autor · Web Austria</p>
              </div>
            </div>
            <div className="text-sm text-gray-600 flex items-center gap-4">
              <span>{new Date(blog.date).toLocaleDateString("de-DE", { year: "numeric", month: "long", day: "numeric" })}</span>
            </div>
          </div>

          <hr className="mt-6 border-gray-200" />
        </div>

        {blog.images?.[0] && (
          <div className="max-w-5xl mx-auto mt-6 md:mt-8 relative overflow-hidden rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
            <Image
              src={`${BASE_URL}${blog.images[0]}`}
              alt={blog.title}
              width={1464}
              height={830}
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </Section>

      {/* Content + Sidebar im Referenz‑Stil */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-16 flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="hidden md:block md:w-1/4 sticky top-20 self-start space-y-6">
            {/* Author / Meta */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-3">
                <Image src="/assets/images/meritonshurdhani.png" alt="Autor: Meriton Shurdhani" width={48} height={48} className="rounded-full" />
                <div>
                  <p className="font-semibold text-gray-900">Meriton Shurdhani</p>
                  <p className="text-xs text-gray-500">Autor · Web Austria</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                <div className="inline-flex items-center gap-1"><Clock size={14} />{readingTime}</div>
                <div>
                  {new Date(blog.date).toLocaleDateString("de-DE", { year: "numeric", month: "long", day: "numeric" })}
                </div>
              </div>
              <hr className="border-gray-200 my-6" />
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm text-gray-700">Teilen</span>
                <div className="flex space-x-3 text-gray-500">
                  <Instagram size={18} className="hover:text-pink-500" />
                  <XIcon size={18} className="hover:text-blue-400" />
                  <Youtube size={18} className="hover:text-red-600" />
                  <Share2 size={18} />
                </div>
              </div>
            </div>

            {/* Table of contents (aus H2 generiert) */}
            {headings.length > 0 && (
              <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <List size={18} /> Inhaltsverzeichnis
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {headings.map((h) => (
                    <li key={h.id} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 inline-block" aria-hidden />
                      <a href={`#${h.id}`} className="text-blue-700 hover:underline">
                        {h.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Newsletter */}
            <div className="rounded-2xl border border-blue-200 bg-blue-50 shadow-[0_12px_30px_rgba(37,99,235,0.15)] p-6">
              <div className="flex items-center gap-2 font-semibold text-blue-800">
                <Mail size={18} /> Newsletter abonnieren
              </div>
              <p className="mt-2 text-sm text-blue-900/80">
                Updates zu Webdesign, UX & Performance direkt in die Inbox.
              </p>
              <div className="mt-3 flex gap-2">
                <input
                  type="email"
                  placeholder="Ihre E‑Mail‑Adresse"
                  className="flex-1 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                />
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700">
                  Abonnieren
                </button>
              </div>
            </div>
          </aside>

          {/* ARTICLE */}
          <article className="md:w-3/4 space-y-12 prose prose-lg max-w-none text-gray-800">
            {/* Teaser */}
            {teaserHtml && (
              <section className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
                <div className="text-lg text-gray-700" dangerouslySetInnerHTML={{ __html: teaserHtml }} />
              </section>
            )}

            {/* Inhalt mit injizierten IDs */}
            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: htmlWithIds }} />

            {/* Sub-images */}
            {blog.images && blog.images.slice(1).length > 0 && (
              <div className="grid grid-cols-1 gap-6">
                {blog.images.slice(1).map((img, i) => (
                  <div key={i} className="w-full h-60 relative rounded-lg overflow-hidden border border-gray-200 shadow">
                    <Image src={`${BASE_URL}${img}`} alt={`${blog.title} – Bild ${i + 2}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}

            {/* STATIC FAQ im Referenz‑Stil */}
            <section className="space-y-4">
              <h2 className="text-3xl font-medium">Häufig gestellte Fragen</h2>
              {staticFaq.map((item, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden border shadow-[0_6px_20px_rgba(0,0,0,0.08)] border-gray-200">
                  <button
                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                    className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors ${
                      openIndex === idx
                        ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
                        : "bg-white text-gray-900 hover:bg-gray-50"
                    }`}
                    aria-expanded={openIndex === idx}
                  >
                    <span className="font-medium text-base md:text-lg">
                      {String(idx + 1).padStart(2, "0")} {item.question}
                    </span>
                    <svg
                      className={`h-5 w-5 flex-none transition-transform ${openIndex === idx ? "rotate-180 text-white/90" : "text-gray-500"}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  {openIndex === idx && (
                    <div className="bg-white px-5 pb-5 pt-4 text-gray-700 text-sm md:text-base whitespace-pre-wrap">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </section>

            {/* End CTA im Referenz‑Stil */}
            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    Setzen Sie sich heute mit uns in Verbindung.
                  </h3>
                  <Link
                    href="/kontakt"
                    className="mt-4 md:mt-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition"
                  >
                    Kontakt
                  </Link>
                </div>
              </div>
            </section>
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
