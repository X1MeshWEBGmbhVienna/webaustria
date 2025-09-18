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
  title: "SEO Österreich: Wie SEO die Nutzererfahrung verbessert und Conversion‑Raten steigert",
  excerpt: `
    <p>
      <strong>SEO wirkt auf UX – und UX treibt Conversion</strong>
      <span style="font-weight: 300; font-size: 20px;">
        Moderne Suchmaschinen bewerten Erleben, Geschwindigkeit und Relevanz. Wer Informationsarchitektur, interne Links und Core Web Vitals zusammendenkt, verbessert nicht nur Rankings – sondern senkt Reibung und hebt die Abschlussrate.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  readingTime: "9 Min",
  images: [
    "/assets/images/seo-news.jpg",
    "/assets/images/seo3.webp",
  ],
  metaTitle:
    "SEO Österreich: Nutzererfahrung & Conversion mit SEO verbessern | Blog",
  metaDescription:
    "SEO in Österreich: Wie Informationsarchitektur, Core Web Vitals und interne Verlinkung die UX spürbar verbessern und Conversion‑Raten steigern – inklusive 30‑Tage‑Plan.",
};

export default function SEOUXAustria() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-essenz", title: "Warum SEO die UX stärkt" },
    { id: "sec-signale", title: "Experience‑Signale" },
    { id: "sec-loop", title: "SEO→UX‑Loop" },
    { id: "sec-vergleich", title: "Vorher/Nachher" },
    { id: "sec-internal", title: "Interne Links" },
    { id: "sec-schema", title: "Schema & Snippets" },
    { id: "sec-plan", title: "30‑Tage‑Plan" },
    { id: "sec-faq", title: "FAQ" },
  ];
  const tags = ["SEO", "User Experience", "Conversion", "Core Web Vitals", "Interne Links"];

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/`}
        />
      </Head>

      {/* Hero */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              SEO & UX
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            SEO Österreich: Wie SEO die Nutzererfahrung verbessert und Conversion‑Raten steigert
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
                Updates zu SEO, Webdesign & Performance direkt in die Inbox.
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
            {/* Einleitung */}
            <section id="sec-essenz" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Warum SEO die UX stärkt</h2>
              <p className="mt-2 text-gray-700">
                Suchmaschinen priorisieren Seiten, die Nutzern schnell helfen: klare Informationsarchitektur, gut verlinkte Inhalte, starke Snippets und stabile
                Performance. Genau diese Faktoren senken Reibung, steigern Vertrauen und erhöhen die Abschlussrate. Wenn du Unterstützung brauchst, sieh dir unsere
                <a href="/seo-wien" className="underline"> SEO‑Leistungen</a> und <a href="/webdesign-und-entwicklungsdienste" className="underline"> Webdesign & Entwicklung</a> an.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-emerald-600">−32%</p><p className="text-gray-700">weniger Abbrüche durch schnellere Ladezeiten</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-blue-600">+21%</p><p className="text-gray-700">höhere CTR dank besseren Snippets</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-amber-600">+17%</p><p className="text-gray-700">mehr Conversions über organisch</p></div>
              </div>
            </section>

            {/* Experience‑Signale */}
            <section id="sec-signale" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Experience‑Signale, die SEO und UX verbinden</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-emerald-600">0.9s</div><p className="mt-1 text-gray-700">LCP (mobil)</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-amber-600">0.15s</div><p className="mt-1 text-gray-700">INP</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-indigo-600">0.02</div><p className="mt-1 text-gray-700">CLS</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-blue-600"><span className="align-middle">↑</span></div><p className="mt-1 text-gray-700">CTR & Verweildauer</p></div>
              </div>
              <p className="mt-3 text-gray-700">
                Diese Werte wirken auf Rankings und auf echte Nutzung. Mehr zu Performance findest du in unseren Beiträgen zu
                <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline"> Grafik & UX</a> und
                <a href="/blog/wie-seo-deinen-onlineshop-voranbringen-kann" className="underline"> E‑Commerce‑SEO</a>.
              </p>
            </section>

            {/* SEO→UX‑Loop */}
            <section id="sec-loop" className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <div className="flex items-center gap-2 text-blue-800 font-semibold mb-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
                SEO→UX‑Loop
              </div>
              <ol className="grid md:grid-cols-4 gap-3 text-sm">
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">1) Intention klären:</span> Themencluster, Suchziele, SERP‑Features</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">2) IA & Links:</span> Kategorieseiten, Hubs, kontextsensitive Verlinkung</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">3) Experience:</span> Vitals, Semantik, lesbare Layouts, mobile Patterns</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">4) Conversion:</span> klare CTAs, Trust, Formular‑Reibung ↓</li>
              </ol>
              <p className="mt-3 text-blue-900/90 text-sm">
                Passt alles zusammen, verstärken sich Rankings und Conversion gegenseitig. Lass dich beraten: <a href="/kontakt" className="underline">Kostenloses Gespräch</a> oder <a href="/referenzen" className="underline">Referenzen ansehen</a>.
              </p>
            </section>

            {/* Vorher/Nachher Vergleich */}
            <section id="sec-vergleich" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Vorher/Nachher: Was gutes SEO in der UX ändert</h2>
              <div className="mt-3 grid md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border p-4">
                  <p className="font-semibold text-gray-900">Ohne integriertes SEO</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>Unklare Navigation, doppelte Inhalte</li>
                    <li>Langsam, Layout‑Shift, unruhige Seiten</li>
                    <li>Schwache Snippets, niedrige CTR</li>
                    <li>Fokus auf falsche Keywords</li>
                  </ul>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="font-semibold text-gray-900">Mit integrierter SEO‑UX</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>Klares IA‑Gerüst, Hubs & Trails</li>
                    <li>Stabile Vitals, ruhiges Layout</li>
                    <li>Rich Snippets, höhere CTR</li>
                    <li>Intent‑Deckung und Conversion‑Pfade</li>
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-gray-700">
                Plane Budget realistisch: <a href="/website-kosten" className="underline">Website‑Kosten</a> und <a href="/webdesign-oesterreich" className="underline">Webdesign Österreich</a> geben Orientierung.
              </p>
            </section>

            {/* Interne Verlinkung */}
            <section id="sec-internal" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-2xl font-semibold text-emerald-900">Interne Links: dein stärkstes UX‑/SEO‑Werkzeug</h2>
              <div className="mt-2 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Kontextlinks:</span> Ratgeber → Kategorien → Produkte</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Hubs:</span> Themenseiten mit klaren Trails</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">CTA‑Pfade:</span> Beraten → Angebot → Kontakt</div>
              </div>
              <p className="mt-3 text-emerald-900/90 text-sm">
                Starte mit einem Hub, z. B. <a href="/blog" className="underline">Blog</a>, und verlinke fokussiert auf <a href="/seo-wien" className="underline">SEO</a> und <a href="/onlineshop-agentur-in-wien" className="underline">Onlineshop‑Leistungen</a>.
              </p>
            </section>

            {/* Schema & Snippets */}
            <section id="sec-schema" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Schema & Snippets: UX direkt in der SERP</h2>
              <div className="grid sm:grid-cols-2 gap-4 text-sm mt-2">
                <div className="rounded-xl border p-4">
                  <p className="font-semibold">Was hilft</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>FAQ‑Schema auf Ratgeberseiten</li>
                    <li>Breadcrumb‑Schema für klare Trails</li>
                    <li>Produkt‑/Service‑Snippets für Vertrauen</li>
                  </ul>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="font-semibold">Worauf achten</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>Keine Irreführung – E‑E‑A‑T beachten</li>
                    <li>Konsistente Daten mit der Seite</li>
                    <li>Messung: CTR, Impressionen, Rankings</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 30‑Tage‑Plan */}
            <section id="sec-plan" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <h2 className="text-2xl font-semibold text-indigo-900">30‑Tage‑Plan: SEO, das die UX spürbar macht</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Woche 1:</span> Crawling, IA, Duplicate‑Checks</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Woche 2:</span> Vitals‑Setup, Bildgrößen, Caching</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Woche 3:</span> Hub + 3 Ratgeber live, Links</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Woche 4:</span> Snippets, A/B für CTAs & Forms</div>
              </div>
              <p className="mt-3 text-indigo-900/90 text-sm">
                Danach: iterieren, messen, ausbauen. Wenn du es auslagern willst – <a href="/kontakt" className="underline">wir helfen</a>.
              </p>
            </section>

            {/* End CTA */}
            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    Willst du SEO und UX in Österreich gemeinsam heben?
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
              <h2 className="text-3xl font-medium">Häufige Fragen zu SEO & UX</h2>
              {[
                {
                  question: "Wie beeinflusst SEO direkt die Conversion‑Rate?",
                  answer:
                    "Bessere Snippets erhöhen die CTR, schnellere Seiten senken Abbrüche, klare IA führt schneller zur Aktion – alles zusammen hebt Conversion‑Raten messbar.",
                },
                {
                  question: "Welche internen Links sind am wichtigsten?",
                  answer:
                    "Kontextlinks aus Ratgebern auf Kategorieseiten und Leistungsseiten, z. B. von einem Hub → /seo-wien oder → /webdesign-und-entwicklungsdienste.",
                },
                {
                  question: "Wie schnell sehe ich Effekte?",
                  answer:
                    "Quick Wins oft nach 4–8 Wochen (Snippets, Performance). Deutlichere Anstiege nach 2–3 Monaten mit Content‑Hubs und konsistenter interner Verlinkung.",
                },
                {
                  question: "Was ist ein guter nächster Schritt?",
                  answer:
                    "Starte mit einem Themen‑Hub und einem technisch sauberen Fundament. Prüfe parallel Budget und Scope: /website-kosten und unsere /referenzen helfen bei der Einschätzung.",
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
