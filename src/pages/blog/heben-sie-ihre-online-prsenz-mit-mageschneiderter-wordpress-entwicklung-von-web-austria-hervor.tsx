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
  title: "Heben Sie Ihre Online‑Präsenz mit maßgeschneiderter WordPress‑Entwicklung von Web Austria hervor",
  excerpt: "\n    <p>\n      <strong>WordPress, aber richtig umgesetzt</strong>\n      <span style=\"font-weight: 300; font-size: 20px;\">\n        Wir entwickeln individuelle Themes, performante Komponenten und schlanke Redaktions‑Workflows mit Gutenberg & ACF. So wird Ihre Website schneller, leichter pflegbar und messbar erfolgreicher – vom Lead bis zum Checkout.\n      </span>\n    </p>\n  ",
  date: new Date().toISOString(),
  readingTime: "8 Min",
  images: ["/assets/images/blog-22.png", "/assets/images/blog-222.png"],
  metaTitle: "WordPress Entwicklung Österreich: Maßgeschneiderte Themes, Performance, SEO | Web Austria",
  metaDescription:
    "Ihre WordPress‑Website, aber schneller und erfolgreicher: Custom Themes, ACF, Gutenberg, WooCommerce, Sicherheit, SEO und Core Web Vitals – umgesetzt von Web Austria.",
};

export default function WordPressMassgeschneidert() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toc = [
    { id: "sec-essenz", title: "Warum WordPress – aber individuell" },
    { id: "sec-vorteile", title: "Vorteile in der Praxis" },
    { id: "sec-performance", title: "Performance & SEO" },
    { id: "sec-commerce", title: "WooCommerce & Integrationen" },
    { id: "sec-sicherheit", title: "Sicherheit & Pflege" },
    { id: "sec-internal", title: "Interne Links" },
    { id: "sec-faq", title: "FAQ" },
  ];
  const tags = ["WordPress", "Custom Theme", "Gutenberg", "ACF", "WooCommerce", "SEO", "Core Web Vitals"];

  const faqs: FAQ[] = [
    {
      question: "Warum kein Page‑Builder?",
      answer:
        "Page‑Builder verlangsamen oft das Frontend, erzeugen aufgeblähtes Markup und erschweren skalierbare Komponenten. Ein Custom Theme mit ACF/Gutenberg ist leichter, schneller und wartbarer.",
    },
    {
      question: "Wie verbessert ihr die Performance?",
      answer:
        "Code‑Splitting, kritisches CSS, Bildoptimierung, Caching, Lazy Loading, serverseitiges Rendering, schlanke Abhängigkeiten und konsequente Messung (LCP, CLS, INP).",
    },
    {
      question: "Ist WordPress sicher genug?",
      answer:
        "Ja – mit Härtung (Login‑Schutz, 2FA, begrenzte Admin‑Zugänge), regelmäßigen Updates, geprüften Plugins, Backups und Monitoring. Wir richten all das standardmäßig ein.",
    },
    {
      question: "Wie bleibt die Redaktion flexibel?",
      answer:
        "Wir bauen modulare Gutenberg‑Blöcke und ACF‑Felder, die exakt zu Ihrem Content passen. So entstehen konsistente Seiten, ohne dass das Design zerfällt.",
    },
  ];

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href="https://www.web-austria.at/blog/heben-sie-ihre-online-prsenz-mit-mageschneiderter-wordpress-entwicklung-von-web-austria-hervor/"
        />
      </Head>

      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              WordPress Entwicklung
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Heben Sie Ihre Online‑Präsenz mit maßgeschneiderter WordPress‑Entwicklung hervor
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

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-16 flex flex-col md:flex-row gap-6">
          <aside className="hidden md:block md:w-1/4 sticky top-20 self-start space-y-6">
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

            <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <List size={18} /> Inhaltsverzeichnis
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {toc.map((item) => (
                  <li key={item.id} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 inline-block" aria-hidden />
                    <a href={'#' + item.id} className="text-blue-700 hover:underline">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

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

            <div className="rounded-2xl border border-blue-200 bg-blue-50 shadow-[0_12px_30px_rgba(37,99,235,0.15)] p-6">
              <div className="flex items-center gap-2 font-semibold text-blue-800">
                <Mail size={18} /> Newsletter abonnieren
              </div>
              <p className="mt-2 text-sm text-blue-900/80">
                Bleiben Sie auf dem Laufenden rund um Webdesign, Performance & SEO.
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

          <article className="md:w-3/4 space-y-12 prose prose-lg max-w-none text-gray-800">
            <section id="sec-essenz">
              <h2 className="text-3xl font-medium">WordPress – aber maßgeschneidert</h2>
              <p>
                WordPress ist flexibel – der Unterschied liegt in der Umsetzung. Wir entwickeln
                <a href="/webdesign-und-entwicklungsdienste" className="underline"> individuelle Themes</a>,
                komponieren wiederverwendbare Blöcke und optimieren jede Komponente auf Geschwindigkeit,
                Redaktion und Conversion. Ergebnis: Eine Website, die sich wie Ihre Marke anfühlt – und
                sich wie ein Produkt verhält.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-blue-600">-40%</p><p className="text-sm text-gray-700">kürzere Ladezeiten (LCP)</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-blue-600">+25%</p><p className="text-sm text-gray-700">mehr Leads durch klare CTAs</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-blue-600">−30%</p><p className="text-sm text-gray-700">weniger Pflegeaufwand</p></div>
              </div>
            </section>

            <section id="sec-vorteile" className="space-y-4">
              <h2 className="text-3xl font-medium">Vorteile, die Sie spüren</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[{ title: 'Sauberer Code statt Builder‑Ballast', text: 'Leichtes Markup, gezielte Skripte, weniger Render‑Blocking – bessere Core Web Vitals.' }, { title: 'Redaktion, die Spaß macht', text: 'Gutenberg‑Blöcke & ACF so gestaltet, dass Inhalte konsistent bleiben.' }, { title: 'Branding trifft System', text: 'Design Tokens und Komponentenbibliothek – Ihre Marke bleibt überall konsistent.' }, { title: 'Wartung und Sicherheit', text: 'Regelmäßige Updates, Backup‑Strategie, Härtung und Monitoring – inklusive.' }].map(function(c, i){
                  return (
                    <div key={i} className="rounded-2xl border border-gray-200 p-5 bg-white">
                      <p className="font-semibold text-gray-900">{c.title}</p>
                      <p className="mt-1 text-gray-700 text-sm">{c.text}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <div className="my-12 rounded-lg overflow-hidden shadow-xl">
              <Image src={blog.images[1]} alt="WordPress Entwicklung – Illustration" width={1200} height={600} className="w-full h-auto object-cover" />
            </div>

            <section id="sec-performance" className="space-y-3">
              <h2 className="text-3xl font-medium">Performance & SEO: Core Web Vitals als Standard</h2>
              <p>
                Geschwindigkeit ist UX und SEO zugleich. Wir optimieren für LCP, CLS und INP – vom
                Bildformat über Caching bis zur Serverkonfiguration. Lesen Sie auch
                <a href="/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert" className="underline"> unseren SEO‑Leitfaden</a>
                und wie <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline">Design die UX stärkt</a>.
              </p>
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
                <div className="flex items-center gap-2 text-blue-800 font-semibold mb-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
                  Technischer Ausschnitt
                </div>
                <pre className="text-white bg-[#1E2A44] rounded-xl p-4 text-sm overflow-x-auto shadow-md">{"/* Beispiel: Kritisches CSS & Lazy Images */\n<link rel=\"preload\" as=\"style\" href=\"/styles/critical.css\" />\n<img loading=\"lazy\" decoding=\"async\" src=\"/img/hero.webp\" width=\"1200\" height=\"600\" alt=\"Hero\" />\n\n/* Beispiel: Defer nicht-kritische Skripte */\n<script src=\"/js/vendor.js\" defer></script>"}</pre>
              </div>
            </section>

            <section id="sec-commerce" className="space-y-3">
              <h2 className="text-3xl font-medium">WooCommerce & Integrationen</h2>
              <p>
                Shop‑Projekte profitieren von klaren Produktstrukturen, performanten Filtern und sicheren
                Checkouts. Wir integrieren Payment, CRM und Marketing‑Tools und achten auf
                Conversion‑Details wie <em>Microcopy</em>, Validierungen und Mobile‑UX. Ergänzend dazu: unser Artikel
                <a href="/blog/warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2" className="underline"> Mobile Optimierung für Onlineshops</a>.
              </p>
              <ul>
                <li>Skalierbares Varianten‑Modell und saubere Taxonomien</li>
                <li>Schnelle Suche und Filterung</li>
                <li>Optimierte Produktbilder, Bild‑CDN, WebP/AVIF</li>
                <li>Serverseitiges Caching + Edge‑Caching</li>
              </ul>
            </section>

            <section id="sec-sicherheit" className="space-y-3">
              <h2 className="text-3xl font-medium">Sicherheit, Pflege und skalierbare Redaktions‑Workflows</h2>
              <p>
                Sicherheit beginnt beim Prozess: Rollen & Rechte, Deployment‑Strategie, Staging, Backups
                und Monitoring. Für Teams erstellen wir Redaktionsrichtlinien und Komponenten‑Guides –
                damit Inhalte konsistent bleiben.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                  <p className="font-semibold text-green-800">Was wir übernehmen</p>
                  <ul className="mt-2 space-y-1 text-sm text-green-900/90">
                    <li>Updates, Backups, Monitoring</li>
                    <li>Härtung und Rollen‑Konzept</li>
                    <li>Theme/Plugin‑Pflege</li>
                    <li>Core Web Vitals Checks</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
                  <p className="font-semibold text-orange-800">Was Sie bekommen</p>
                  <ul className="mt-2 space-y-1 text-sm text-orange-900/90">
                    <li>Stabile, schnelle Website</li>
                    <li>Einfacher Redaktions‑Workflow</li>
                    <li>Messbare Conversion‑Verbesserungen</li>
                    <li>Planbare Wartungskosten</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="sec-internal" className="space-y-3">
              <h2 className="text-3xl font-medium">Weiterführende Inhalte & Angebote</h2>
              <ul>
                <li>
                  Leistungen: <a href="/webdesign-und-entwicklungsdienste" className="underline">Webdesign & Entwicklung</a> ·
                  <a href="/website-kosten" className="underline"> Website‑Kosten</a>
                </li>
                <li>
                  Ratgeber: <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline">Grafikdesign & UX</a> ·
                  <a href="/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert" className="underline"> SEO & UX</a>
                </li>
                <li>
                  Nächster Schritt: <a href="/kontakt" className="underline">Kostenlos beraten lassen</a>
                </li>
              </ul>
            </section>

            <section id="sec-faq" className="space-y-4">
              <h2 className="text-3xl font-medium">FAQ zur WordPress‑Entwicklung</h2>
              {faqs.map(function(item, idx){
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="rounded-2xl overflow-hidden border shadow-[0_6px_20px_rgba(0,0,0,0.08)] border-gray-200">
                    <button
                      onClick={function(){ setOpenFaqIndex(isOpen ? null : idx); }}
                      className={(isOpen ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white" : "bg-white text-gray-900 hover:bg-gray-50") + " w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors"}
                      aria-expanded={isOpen}
                    >
                      <span className="font-medium text-base md:text-lg">
                        {String(idx + 1).padStart(2, "0")} {item.question}
                      </span>
                      <svg
                        className={(isOpen ? "rotate-180 text-white/90" : "text-gray-500") + " h-5 w-5 flex-none transition-transform"}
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
                      <div className="bg-white px-5 pb-5 pt-4 text-gray-700 text-sm md:text-base">{item.answer}</div>
                    )}
                  </div>
                );
              })}
            </section>

            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">Bereit für eine schnelle, skalierbare WordPress‑Website?</h3>
                  <Link href="/kontakt" className="mt-4 md:mt-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition">Kostenlos beraten lassen</Link>
                </div>
              </div>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
