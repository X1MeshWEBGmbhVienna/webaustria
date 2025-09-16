import React, { useState } from "react";
import Head from "next/head";
import StickyBottomCTA from "../components/StickyBottomCTA";
import Seo from "../components/Seo";
import Image from "next/image";
import Link from "next/link";
import {
  Instagram,
  Twitter,
  Youtube,
  List,
  Tag as TagIcon,
  Mail,
  Share2,
  Clock,
} from "lucide-react";
import Section from "../components/Section";

interface FAQ {
  question: string;
  answer: string;
}

interface PageData {
  title: string;
  excerpt: string; // HTML
  date: string;
  readingTime: string;
  images: string[];
  metaTitle: string;
  metaDescription: string;
}

const page: PageData = {
  title: "Webdesign Salzburg – Agentur für starke Marken und mehr Anfragen",
  excerpt: `
    <p>
      <strong>Webdesign, das in Salzburg wirkt</strong>
      <span style="font-weight: 300; font-size: 20px;">
        Wir vereinen markenstarkes Design, blitzschnelle Performance und lokale SEO. Das Ergebnis: mehr Sichtbarkeit in Salzburg, klarere Nutzerpfade – und spürbar bessere Conversion.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  readingTime: "6 Min",
  images: [
    "/assets/images/mainservice.png",
    "/assets/images/service2.png",
  ],
  metaTitle:
    "Webdesign Salzburg Agentur – UX, Geschwindigkeit und lokale SEO",
  metaDescription:
    "Ihre Webdesign-Agentur für Salzburg: UX, Performance, lokale SEO und smarte Conversion-Pfade. Mit Referenzen, Prozess und klaren Paketen.",
};

export default function WebdesignSalzburgAgentur() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toc = [
    { id: "sec-essenz", title: "Warum Webdesign Salzburg" },
    { id: "sec-vorteile", title: "Vorteile & Kennzahlen" },
    { id: "sec-prozess", title: "Ablauf & Zusammenarbeit" },
    { id: "sec-pakete", title: "Pakete & Fokus" },
    { id: "sec-cases", title: "Case & Branchen" },
    { id: "sec-links", title: "Interne Links" },
    { id: "sec-faq", title: "FAQ" },
  ];

  const tags = [
    "Webdesign",
    "Salzburg",
    "UX",
    "Conversion",
    "Lokale SEO",
  ];

  return (
    <>
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        canonical="https://www.web-austria.at/webdesign-salzburg-agentur/"
      />

      {/* Hero */}
      <Section id="hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="text-blue-700"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Webdesign Salzburg
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {page.readingTime} Überblick
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Webdesign Salzburg – Agentur für starke Marken und mehr Anfragen
          </h1>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/images/meritonshurdhani.png"
                alt="Meriton Shurdhani"
                width={44}
                height={44}
                className="rounded-full"
              />
              <div className="leading-tight">
                <p className="font-semibold text-gray-900">Web Austria</p>
                <p className="text-xs text-gray-500">Agentur · Salzburg</p>
              </div>
            </div>
            <div className="text-sm text-gray-600 flex items-center gap-4">
              <span>
                {new Date(page.date).toLocaleDateString("de-DE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          <div
            className="prose prose-lg max-w-none text-gray-700 mt-4"
            dangerouslySetInnerHTML={{ __html: page.excerpt }}
          />

          <hr className="mt-6 border-gray-200" />
        </div>

        {page.images[0] && (
          <div className="max-w-5xl mx-auto mt-6 md:mt-8 relative overflow-hidden rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
            <Image
              src={page.images[0]}
              alt={page.title}
              width={1464}
              height={830}
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </Section>

      {/* Content + Sidebar */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-16 flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="hidden md:block md:w-1/4 sticky top-20 self-start space-y-6">
            {/* Meta */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-3">
                <Image
                  src="/assets/images/meritonshurdhani.png"
                  alt="Ansprechpartner: Web Austria"
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-gray-900">Web Austria</p>
                  <p className="text-xs text-gray-500">Team Salzburg</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                <div className="inline-flex items-center gap-1">
                  <Clock size={14} /> {page.readingTime}
                </div>
                <div>
                  {new Date(page.date).toLocaleDateString("de-DE", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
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

            {/* TOC */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <List size={18} /> Inhaltsverzeichnis
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {toc.map((item) => (
                  <li key={item.id} className="flex items-start gap-2">
                    <span
                      className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-500 inline-block"
                      aria-hidden
                    />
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
                  <span
                    key={t}
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-blue-50 text-blue-700 border border-blue-200"
                  >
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
                Updates zu Webdesign, SEO & Performance direkt in die Inbox.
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
            {/* Essenz */}
            <section
              id="sec-essenz"
              className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6"
            >
              <h2 className="text-2xl font-semibold">Warum Webdesign in Salzburg besonders ist</h2>
              <p className="mt-2 text-gray-700">
                Salzburg verbindet Tourismus, Kultur und innovative KMU. Damit Ihre Website hier
                sichtbar performt, braucht es klare Informationsarchitektur, starke visuelle
                Führung und lokale SEO. Wenn Sie Unterstützung möchten, sehen Sie unsere
                <a href="/webdesign-und-entwicklungsdienste" className="underline"> Webdesign‑Leistungen</a>,
                unsere <a href="/referenzen" className="underline">Referenzen</a> und sprechen Sie uns über
                <a href="/kontakt" className="underline"> Kontakt</a> an.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-gray-200 p-4 bg-white">
                  <p className="text-3xl font-extrabold text-blue-600">+31%</p>
                  <p className="text-gray-700">mehr Anfragen durch klare CTAs</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white">
                  <p className="text-3xl font-extrabold text-emerald-600">−28%</p>
                  <p className="text-gray-700">weniger Absprünge dank Performance</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white">
                  <p className="text-3xl font-extrabold text-amber-600">+19%</p>
                  <p className="text-gray-700">höhere Sichtbarkeit lokal</p>
                </div>
              </div>
            </section>

            {/* Vorteile */}
            <section
              id="sec-vorteile"
              className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6"
            >
              <h2 className="text-2xl font-semibold">Vorteile & Kennzahlen</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm">
                  <div className="text-3xl font-extrabold text-emerald-600">0.9s</div>
                  <p className="mt-1 text-gray-700">LCP (mobil)</p>
                </div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm">
                  <div className="text-3xl font-extrabold text-indigo-600">0.02</div>
                  <p className="mt-1 text-gray-700">CLS</p>
                </div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm">
                  <div className="text-3xl font-extrabold text-amber-600">↑</div>
                  <p className="mt-1 text-gray-700">CTR & Verweildauer</p>
                </div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm">
                  <div className="text-3xl font-extrabold text-blue-600">A/A→A/B</div>
                  <p className="mt-1 text-gray-700">iterative Conversion‑Tests</p>
                </div>
              </div>
              <p className="mt-3 text-gray-700">
                Design, Struktur und Performance zahlen direkt auf Suchsichtbarkeit und Nutzung ein.
                Mehr zu UX findest du in unserem Beitrag
                <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline"> Grafik & UX</a>
                und zu SEO in
                <a href="/seo-wien" className="underline"> SEO Wien</a>.
              </p>
            </section>

            {/* Prozess */}
            <section id="sec-prozess" className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <div className="flex items-center gap-2 text-blue-800 font-semibold mb-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="text-blue-700"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                  />
                </svg>
                Ablauf & Zusammenarbeit
              </div>
              <ol className="grid md:grid-cols-4 gap-3 text-sm">
                <li className="rounded-xl border border-blue-200 bg-white p-4">
                  <span className="font-semibold">1) Analyse:</span> Ziele, Markt, SERPs
                </li>
                <li className="rounded-xl border border-blue-200 bg-white p-4">
                  <span className="font-semibold">2) IA & UX:</span> Struktur, Wireframes, CTAs
                </li>
                <li className="rounded-xl border border-blue-200 bg-white p-4">
                  <span className="font-semibold">3) Umsetzung:</span> CMS/Stack, Performance
                </li>
                <li className="rounded-xl border border-blue-200 bg-white p-4">
                  <span className="font-semibold">4) Launch:</span> Tracking, Tests, SEO
                </li>
              </ol>
              <p className="mt-3 text-blue-900/90 text-sm">
                Lass uns sprechen: <a href="/kontakt" className="underline">Kostenloses Gespräch</a> oder
                unsere <a href="/referenzen" className="underline">Referenzen</a> ansehen.
              </p>
            </section>

            {/* Pakete */}
            <section id="sec-pakete" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-2xl font-semibold text-emerald-900">Pakete & Fokus</h2>
              <div className="mt-2 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-emerald-200 bg-white p-4">
                  <span className="font-semibold">Starter:</span> One‑Pager, lokales SEO,
                  klare CTAs
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4">
                  <span className="font-semibold">Business:</span> 5–10 Seiten, Hub‑Struktur,
                  Blog‑Setup
                </div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4">
                  <span className="font-semibold">Shop:</span> Woo/Shopify, Performance,
                  Checkout‑Optimierung
                </div>
              </div>
              <p className="mt-3 text-emerald-900/90 text-sm">
                Preise hängen vom Umfang ab – Orientierung gibt
                <a href="/website-kosten" className="underline"> Website‑Kosten</a>.
              </p>
            </section>

            {/* Case & Branchen */}
            <section
              id="sec-cases"
              className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6"
            >
              <h2 className="text-2xl font-semibold">Case & Branchen</h2>
              <div className="mt-3 grid md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border p-4">
                  <p className="font-semibold text-gray-900">Case: Dienstleister</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>IA‑Update, schnellere Ladezeiten</li>
                    <li>FAQ‑Schema, bessere Snippets</li>
                    <li>+27% Anfragen in 60 Tagen</li>
                  </ul>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="font-semibold text-gray-900">Branchen</p>
                  <ul className="mt-2 space-y-1 text-gray-700">
                    <li>Tourismus, Handwerk, Gesundheit</li>
                    <li>Beauty, Beratung, E‑Commerce</li>
                    <li>B2B KMU & Vereine</li>
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-gray-700">
                Für Städte‑Überblick siehe
                <a href="/blog/webdesign-oesterreich" className="underline"> Webdesign Österreich</a>
                oder unsere Seite zu
                <a href="/webdesign-graz" className="underline"> Webdesign Graz</a>.
              </p>
            </section>

            {/* Interne Links */}
            {page.images[1] && (
              <div className="my-6 rounded-2xl overflow-hidden border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                <Image
                  src={page.images[1]}
                  alt="Webdesign Salzburg"
                  width={1464}
                  height={830}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
            <section id="sec-links" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <h2 className="text-2xl font-semibold text-indigo-900">Weiterführende Inhalte</h2>
              <ul className="mt-3 space-y-1 text-indigo-900/90 text-sm">
                <li>
                  → <Link href="/webdesign-und-entwicklungsdienste" className="underline">Webdesign & Entwicklung</Link>
                </li>
                <li>
                  → <Link href="/onlineshop-agentur-in-wien" className="underline">Onlineshop‑Agentur</Link>
                </li>
                <li>
                  → <Link href="/wordpress-agentur-wien" className="underline">WordPress‑Agentur</Link>
                </li>
                <li>
                  → <Link href="/ux-agentur-wien" className="underline">UX‑Agentur</Link>
                </li>
                <li>
                  → <Link href="/website-kosten" className="underline">Website‑Kosten</Link>
                </li>
                <li>
                  → <Link href="/kontakt" className="underline">Kostenlos beraten lassen</Link>
                </li>
              </ul>
            </section>

            {/* End CTA */}
            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    Bereit für Webdesign, das in Salzburg konvertiert?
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
              <h2 className="text-3xl font-medium">Häufige Fragen zu Webdesign in Salzburg</h2>
              {[
                {
                  question: "Wie schnell sehe ich Ergebnisse?",
                  answer:
                    "Erste Effekte (Snippets, Ladezeit, UX-Klarheit) meist nach 4–8 Wochen. Größere Sprünge folgen mit Content-Hubs, lokaler SEO und iterativen Tests.",
                },
                {
                  question: "Welche CMS setzt ihr ein?",
                  answer:
                    "WordPress, Next.js und je nach Bedarf Shop-Lösungen wie WooCommerce oder Shopify – stets performance- und UX-orientiert.",
                },
                {
                  question: "Was unterscheidet euch in Salzburg?",
                  answer:
                    "Kombination aus UX-Design, technischer Exzellenz und lokalem SEO-Fokus. Wir bauen klare Pfade: von Suche zu Anfrage.",
                },
                {
                  question: "Wie plane ich Budget und Umfang?",
                  answer:
                    "Start mit Starter/Business/Shop – plus optional Content, Tracking, A/B-Tests. Orientierung: /website-kosten.",
                },
              ].map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl overflow-hidden border shadow-[0_6px_20px_rgba(0,0,0,0.08)] border-gray-200"
                  >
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
                        className={`h-5 w-5 flex-none transition-transform ${
                          isOpen ? "rotate-180 text-white/90" : "text-gray-500"
                        }`}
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
      <StickyBottomCTA href="https://calendly.com/meshweb/telefonat-webaustria" label="Kostenloses Erstgespräch" />
    </>
  );
}
