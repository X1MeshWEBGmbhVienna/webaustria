import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Twitter, Youtube, List, Tag as TagIcon, Mail, Share2, Clock } from "lucide-react";
import Section from "../../components/Section";

interface FAQ {
  question: string;
  answer: string;
}

interface BlogData {
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  images: string[];
  metaTitle: string;
  metaDescription: string;
}

const blog: BlogData = {
  title: "Was ist Webdesign? Definition, Prozess & Wirkung",
  excerpt: `
    <p>
      <strong>Webdesign vereint Ästhetik, Struktur und Verhalten</strong>
      <span style="font-weight: 300; font-size: 20px;">
        Es geht um mehr als schöne Oberflächen: Informationsarchitektur, Typografie, Komponenten, Barrierefreiheit und Performance wirken zusammen – damit Nutzer schneller verstehen, leichter entscheiden und lieber konvertieren.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  readingTime: "8 Min",
  images: [
    "/assets/images/blogwas.png",
    "/assets/images/design3.webp",
  ],
  metaTitle: "Was ist Webdesign? Definition, Elemente, Prozess | Blog",
  metaDescription:
    "Was ist Webdesign? Ganzheitliche Erklärung von UI/UX, Struktur, Barrierefreiheit, Performance und SEO – inkl. Prozess, Beispielen und internen Links.",
};

export default function WasIstWebdesign() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toc = [
    { id: "sec-definition", title: "Definition" },
    { id: "sec-bausteine", title: "Bausteine" },
    { id: "sec-prozess", title: "Prozess" },
    { id: "sec-design-dev", title: "Design vs. Entwicklung" },
    { id: "sec-beispiele", title: "Beispiele" },
    { id: "sec-kosten", title: "Kosten & Scope" },
    { id: "sec-faq", title: "FAQ" },
  ];

  const tags = ["Webdesign", "UX", "UI", "Performance", "Barrierefreiheit", "SEO"];

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/was-ist-webdesign/`}
        />
      </Head>

      {/* Hero */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              Webdesign
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Was ist Webdesign? Definition, Prozess & Wirkung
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

        {blog.images[0] && (
          <div className="max-w-5xl mx-auto mt-6 md:mt-8 relative overflow-hidden rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
            <Image src={blog.images[0]} alt={blog.title} width={1464} height={830} className="w-full h-auto object-cover" />
          </div>
        )}
      </Section>

      {/* Content + Sidebar */}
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
                <div className="inline-flex items-center gap-1"><Clock size={14} />{blog.readingTime}</div>
                <div>
                  {new Date(blog.date).toLocaleDateString("de-DE", { year: "numeric", month: "long", day: "numeric" })}
                </div>
              </div>
              <hr className="border-gray-200 my-6" />
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm text-gray-700">Teilen</span>
                <div className="flex space-x-3 text-gray-500">
                  <Instagram size={18} className="hover:text-pink-500" />
                  <Twitter size={18} className="hover:text-blue-400" />
                  <Youtube size={18} className="hover:text-red-600" />
                  <Share2 size={18} />
                </div>
              </div>
            </div>

            {/* Table of contents */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <List size={18} /> Inhaltsverzeichnis
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {toc.map((item) => (
                  <li key={item.id} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 inline-block" aria-hidden />
                    <a href={`#${item.id}`} className="text-blue-700 hover:underline">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <TagIcon size={18} /> Verwandte Tags
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span key={t} className="inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-blue-50 text-blue-700 border border-blue-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="rounded-2xl border border-blue-200 bg-blue-50 shadow-[0_12px_30px_rgba(37,99,235,0.15)] p-6">
              <div className="flex items-center gap-2 font-semibold text-blue-800">
                <Mail size={18} /> Newsletter abonnieren
              </div>
              <p className="mt-2 text-sm text-blue-900/80">
                Praxisnahes Wissen zu Webdesign, UX & Performance.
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

          {/* Main Article */}
          <article className="md:w-3/4 space-y-12 prose prose-lg max-w-none text-gray-800">
            {/* Definition */}
            <section id="sec-definition" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Was bedeutet Webdesign?</h2>
              <p className="mt-2 text-gray-700">
                Webdesign ist die sichtbare Logik einer Website: Es strukturiert Inhalte, gestaltet Interaktionen und sorgt dafür, dass Menschen schnell verstehen und sicher handeln können. Gute Gestaltung ist messbar – niedrigere Absprünge, höhere CTR, mehr Leads. Wenn du Unterstützung brauchst, sieh dir unsere
                <a href="/webdesign-und-entwicklungsdienste" className="underline"> Webdesign‑Leistungen</a> und
                <a href="/referenzen" className="underline"> Referenzen</a> an.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-blue-600">+24%</p><p className="text-gray-700">höhere CTR durch klare Hierarchie</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-emerald-600">−29%</p><p className="text-gray-700">weniger Abbrüche am Formular</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-amber-600">+18%</p><p className="text-gray-700">mehr Anfragen über organisch</p></div>
              </div>
              <p className="mt-3 text-gray-700">
                Verwandter Artikel: <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline">Grafikdesign & UX</a> · Grundlagen zu SEO: <a href="/seo-wien" className="underline">SEO Wien</a>
              </p>
            </section>

            {/* Bausteine */}
            <section id="sec-bausteine" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-2xl font-semibold text-emerald-900">Die Bausteine: Was wirkt zusammen?</h2>
              <div className="mt-2 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">UI & Typografie:</span> visuelle Sprache, Kontrast, Komponenten</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">UX & IA:</span> Navigationsmuster, Lesefluss, klare Wege</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Performance & A11y:</span> Core Web Vitals, Zugänglichkeit</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Inhalt & SEO:</span> Suchintentionen, Snippets, Strukturdaten</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Branding:</span> Vertrauen, Tonalität, Wiedererkennbarkeit</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Conversion‑Patterns:</span> CTAs, Microcopy, Formular‑Reibung ↓</div>
              </div>
              <p className="mt-3 text-emerald-900/90 text-sm">
                Lust auf Beispiele? <a href="/referenzen" className="underline">Referenzen</a> ansehen oder unsere <a href="/webdesign-und-entwicklungsdienste" className="underline">Webdesign‑Pakete</a> vergleichen.
              </p>
            </section>

            {/* Prozess als Timeline */}
            <section id="sec-prozess" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <h2 className="text-2xl font-semibold text-indigo-900">Vom Briefing bis zum Launch: Der Prozess</h2>
              <ol className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">1) Discovery:</span> Ziele, Zielgruppen, Inhalte, SEO‑Chancen</li>
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">2) IA & Wireframes:</span> Struktur, Navigationsmuster, Prioritäten</li>
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">3) Designsystem:</span> Farben, Typo, Komponenten, States</li>
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">4) Prototyping:</span> Interaktion testen, Copy schärfen</li>
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">5) Umsetzung:</span> sauberes HTML, semantisch, a11y‑ready</li>
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">6) Performance:</span> Bilder, Caching, Vitals messen</li>
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">7) QA & Launch:</span> Tests, Tracking, Snippets</li>
                <li className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">8) Iteration:</span> Daten → Verbesserung → Ausbau</li>
              </ol>
              <p className="mt-3 text-indigo-900/90 text-sm">
                Du willst es auslagern? <a href="/kontakt" className="underline">Kostenlos beraten lassen</a> oder <a href="/webdesign-oesterreich" className="underline">Webdesign Österreich</a> lesen.
              </p>
            </section>

            {/* Design vs Entwicklung */}
            <section id="sec-design-dev" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Webdesign vs. Webentwicklung</h2>
              <div className="mt-3 grid md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border p-4">
                  <p className="font-semibold text-gray-900">Webdesign</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>UI, UX, Informationsarchitektur, Prototyping</li>
                    <li>Komponentendenken, Zustände, Microcopy</li>
                    <li>Barrierefreiheit, Kontrast, Fokus, Lesefluss</li>
                  </ul>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="font-semibold text-gray-900">Webentwicklung</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>Technische Umsetzung, CMS, Frameworks</li>
                    <li>API‑Integrationen, Sicherheit, Daten</li>
                    <li>Performance‑Optimierung, Deployment, Monitoring</li>
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-gray-700">
                Beide Disziplinen greifen ineinander. Mehr dazu in unseren <a href="/webdesign-und-entwicklungsdienste" className="underline">Leistungen</a> und in der <a href="/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert" className="underline">SEO‑UX Analyse</a>.
              </p>
            </section>

            {/* Beispiele */}
            <section id="sec-beispiele" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Muster & Beispiele</h2>
              <div className="mt-3 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border p-4">
                  <p className="font-semibold">Landingpage‑Hierarchie</p>
                  <p className="text-gray-700 mt-1">H1 → Lead → Primärer CTA. Starke Kontraste, klare Abstände.</p>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="font-semibold">Produktseite</p>
                  <p className="text-gray-700 mt-1">Nutzen vor Features, Social Proof, FAQ, sekundäre CTAs.</p>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="font-semibold">Blog & Hubs</p>
                  <p className="text-gray-700 mt-1">Interne Links zu Hubs, Breadcrumbs, verwandte Artikel.</p>
                </div>
              </div>
              <p className="mt-3 text-gray-700">
                Schau dir auch an: <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline">Design & UX</a> · <a href="/onlineshop-agentur-in-wien" className="underline">Onlineshop</a> · <a href="/referenzen" className="underline">Referenzen</a>
              </p>
            </section>

            {/* Middle image */}
            <div className="my-12 rounded-lg overflow-hidden shadow-xl">
              <Image
                src={blog.images[1]}
                alt="Webdesign – Illustration"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Kosten & Scope */}
            <section id="sec-kosten" className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
              <h2 className="text-2xl font-semibold text-amber-900">Kosten realistisch planen</h2>
              <div className="mt-2 grid md:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-amber-200 bg-white p-4"><span className="font-semibold">Scope:</span> Seitenarten, Sprachen, Integrationen, CMS</div>
                <div className="rounded-xl border border-amber-200 bg-white p-4"><span className="font-semibold">Qualität:</span> Designsystem, a11y, Performance‑Budget</div>
                <div className="rounded-xl border border-amber-200 bg-white p-4"><span className="font-semibold">Inhalte:</span> Text, Bilder, Illustrationen, SEO‑Konzept</div>
                <div className="rounded-xl border border-amber-200 bg-white p-4"><span className="font-semibold">Betrieb:</span> Hosting, Wartung, Weiterentwicklung</div>
              </div>
              <p className="mt-3 text-amber-900/90 text-sm">
                Details im Ratgeber <a href="/website-kosten" className="underline">Website‑Kosten</a>. Wenn du schnell starten willst: <a href="/kontakt" className="underline">Kostenloses Gespräch</a>.
              </p>
            </section>

            {/* End CTA */}
            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    Willst du Webdesign, das wirkt – in Österreich?
                  </h3>
                  <Link
                    href="/kontakt"
                    className="mt-4 md:mt-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition"
                  >
                    Kostenlos beraten lassen
                  </Link>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section id="sec-faq" className="space-y-4">
              <h2 className="text-3xl font-medium">Häufige Fragen zu Webdesign</h2>
              {[
                {
                  question: "Was unterscheidet Webdesign von Webentwicklung?",
                  answer:
                    "Webdesign definiert Struktur, Interaktion und visuelle Sprache (UI/UX). Webentwicklung setzt technisch um (CMS, Code, Integrationen). Beides greift ineinander.",
                },
                {
                  question: "Wie beeinflusst gutes Webdesign SEO?",
                  answer:
                    "Semantik, interne Links, Snippets, Ladezeit und mobile Muster verbessern Signale – das hebt Rankings und Conversion. Mehr unter /seo-wien.",
                },
                {
                  question: "Wie lange dauert ein Webdesign‑Projekt?",
                  answer:
                    "Kleine Sites 3–6 Wochen, mittlere 6–10 Wochen – je nach Umfang, Feedback‑Zyklen und Content‑Bereitstellung.",
                },
                {
                  question: "Womit starte ich am besten?",
                  answer:
                    "Mit Zielen, Seitenarten und einem Inhaltsplan. Dann IA/Wireframes, dann Designsystem. Inspiration: /referenzen und /blog/wie-grafikdesign-die-benutzererfahrung-verbessert.",
                },
              ].map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="rounded-2xl overflow-hidden border shadow-[0_6px_20px_rgba(0,0,0,0.08)] border-gray-200">
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors ${
                        isOpen
                          ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
                          : "bg-white text-gray-900 hover:bg-gray-50"
                      }`}
                      aria-expanded={isOpen}
                    >
                      <span className="font-medium text-base md:text-lg">
                        {String(idx + 1).padStart(2, "0")} {item.question}
                      </span>
                      <svg
                        className={`h-5 w-5 flex-none transition-transform ${isOpen ? "rotate-180 text-white/90" : "text-gray-500"}`}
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
                    {isOpen && (
                      <div className="bg-white px-5 pb-5 pt-4 text-gray-700 text-sm md:text-base">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>
          </article>
        </div>
      </section>
    </>
  );
}

