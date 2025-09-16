import React, { useState } from "react";
import Head from "next/head";
import StickyBottomCTA from "../components/StickyBottomCTA";
import Seo from "../components/Seo";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Twitter, Youtube, List, Tag as TagIcon, Mail, Share2 } from "lucide-react";
import Section from "../components/Section";

interface FAQ {
  question: string;
  answer: string;
}

interface PageData {
  title: string;
  excerpt: string;
  date: string;
  images: string[];
  metaTitle: string;
  metaDescription: string;
}

const page: PageData = {
  title: "Webdesign Österreich: Markenstark, schnell, messbar wirksam",
  excerpt: `
    <p>
      <strong>Webdesign, das Ergebnisse bringt</strong>
      <span style="font-weight: 300; font-size: 20px;">
        Wir verbinden starke Markenwirkung mit kristallklarer Nutzerführung und technischer Präzision. Österreichweit – von Wien bis Graz – entwickeln wir Websites, die schnell laden, sich richtig anfühlen und konvertieren.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  images: [
    "/assets/images/design.png",
    "/assets/images/website-erstellen.webp",
  ],
  metaTitle: "Webdesign Österreich | UX‑starkes, schnelles und SEO‑freundliches Webdesign",
  metaDescription:
    "Webdesign in Österreich: UX‑fokussiert, schnell und SEO‑freundlich. Wir planen, designen und entwickeln Websites, die konvertieren – inkl. IA, Performance und interne Links.",
};

export default function WebdesignOesterreich() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toc = [
    { id: "sec-warum", title: "Warum Webdesign in Österreich" },
    { id: "sec-ansatz", title: "Unser Ansatz" },
    { id: "sec-systeme", title: "Designsystem & IA" },
    { id: "sec-seo", title: "SEO, Speed & Barrierefreiheit" },
    { id: "sec-preise", title: "Pakete & Orientierung" },
    { id: "sec-faq", title: "FAQ" },
  ];

  const tags = [
    "Webdesign",
    "UX",
    "Conversion",
    "SEO",
    "WordPress",
    "Onlineshop",
  ];

  return (
    <>
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        canonical="https://www.web-austria.at/webdesign-oesterreich/"
      />

      {/* Hero */}
      <Section id="service-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              Service · Webdesign
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              Österreichweit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Webdesign Österreich: Markenstark, schnell, messbar wirksam
          </h1>

          <p className="mt-3 text-gray-700 prose max-w-none" dangerouslySetInnerHTML={{ __html: page.excerpt }} />

          <hr className="mt-6 border-gray-200" />
        </div>

        {page.images[0] && (
          <div className="max-w-5xl mx-auto mt-6 md:mt-8 relative overflow-hidden rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
            <Image src={page.images[0]} alt={page.title} width={1464} height={830} className="w-full h-auto object-cover" />
          </div>
        )}
      </Section>

      {/* Content + Sidebar */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-16 flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="hidden md:block md:w-1/4 sticky top-20 self-start space-y-6">
            {/* Service / Meta */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="flex items-center gap-3">
                <Image src="/assets/images/meritonshurdhani.png" alt="Web Austria" width={48} height={48} className="rounded-full" />
                <div>
                  <p className="font-semibold text-gray-900">Web Austria</p>
                  <p className="text-xs text-gray-500">Team · Österreichweit</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <div>
                  {new Date(page.date).toLocaleDateString("de-DE", { year: "numeric", month: "long", day: "numeric" })}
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

          {/* Main Content */}
          <article className="md:w-3/4 space-y-12 prose prose-lg max-w-none text-gray-800">
            {/* Warum */}
            <section id="sec-warum" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Warum Webdesign in Österreich gerade jetzt den Unterschied macht</h2>
              <p className="mt-2 text-gray-700">
                Nutzer erwarten Geschwindigkeit, Klarheit und Vertrauen. Wir verbinden daher Markenauftritt, klare Informationsarchitektur und technische Performance zu einem System, das in Suchmaschinen sichtbarer wird und in echten Sitzungen besser funktioniert. Mehr über unsere Leistungen: <a href="/webdesign-und-entwicklungsdienste" className="underline">Webdesign & Entwicklung</a>, <a href="/seo-wien" className="underline">SEO</a> und <a href="/onlineshop-agentur-in-wien" className="underline">Onlineshops</a>.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-emerald-600">+27%</p><p className="text-gray-700">mehr Anfragen durch klare CTA‑Pfade</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-blue-600">−31%</p><p className="text-gray-700">weniger Abbrüche dank stabiler Core Web Vitals</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-amber-600">+19%</p><p className="text-gray-700">höhere CTR durch starke Snippets</p></div>
              </div>
            </section>

            {/* Ansatz */}
            <section id="sec-ansatz" className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <div className="flex items-center gap-2 text-blue-800 font-semibold mb-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
                Unser Ansatz
              </div>
              <ol className="grid md:grid-cols-4 gap-3 text-sm">
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">1) Klarheit:</span> Ziele, Zielgruppen, Journeys definieren</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">2) Struktur:</span> IA, Sitemap, interne Links</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">3) Gestaltung:</span> Designsystem, Komponenten, States</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">4) Wirkung:</span> Performance, Messung, Iteration</li>
              </ol>
              <p className="mt-3 text-blue-900/90 text-sm">
                Lust auf einen schnellen Deep‑Dive? <a href="/referenzen" className="underline">Referenzen</a> ansehen oder <a href="/kontakt" className="underline">kostenloses Gespräch</a> buchen.
              </p>
            </section>

            {/* Systeme */}
            <section id="sec-systeme" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-2xl font-semibold text-emerald-900">Designsystem & IA: Konsistente UI, klare Wege</h2>
              <div className="mt-2 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Typografie‑Skalen:</span> Lesbarkeit & Rhythmus</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Komponenten:</span> Buttons, Cards, Formulare</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">IA & Trails:</span> Hubs, Breadcrumbs, Kontextlinks</div>
              </div>
              <p className="mt-3 text-emerald-900/90 text-sm">
                Starte mit einem zentralen Hub wie <a href="/blog" className="underline">Blog</a> oder <a href="/services" className="underline">Services</a> und verlinke gezielt: <a href="/wordpress-agentur-wien" className="underline">WordPress</a>, <a href="/onlineshop-agentur-in-wien" className="underline">Onlineshop</a>, <a href="/seo-wien" className="underline">SEO</a>.
              </p>
            </section>

            {/* SEO & Performance */}
            <section id="sec-seo" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">SEO, Speed & Barrierefreiheit</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-emerald-600">≤1s</div><p className="mt-1 text-gray-700">LCP (mobil, Zielwert)</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-amber-600">≤0.2s</div><p className="mt-1 text-gray-700">INP (zielorientiert)</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-indigo-600">≤0.1</div><p className="mt-1 text-gray-700">CLS (stabil)</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-blue-600">AA/AAA</div><p className="mt-1 text-gray-700">Kontraste & Fokus</p></div>
              </div>
              <p className="mt-3 text-gray-700">
                Technik & UX wirken auf Rankings und Nutzung. Mehr Einblicke: <a href="/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert" className="underline">SEO → UX</a> und <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline">Grafik & UX</a>.
              </p>
            </section>

            {/* Preise */}
            <section id="sec-preise" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <h2 className="text-2xl font-semibold text-indigo-900">Pakete & Orientierung</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Starter:</span> One‑Pager, CMS, Basis‑SEO</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Business:</span> 5–8 Seiten, Komponenten, Formulare</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Shop:</span> Produkte, Checkout, Tracking</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Enterprise:</span> Designsystem, Hubs, Integrationen</div>
              </div>
              <p className="mt-3 text-indigo-900/90 text-sm">
                Kostenrahmen und Planung: <a href="/website-kosten" className="underline">Website‑Kosten</a> einsehen oder <a href="/kontakt" className="underline">Beratung anfragen</a>. Für regionale Projekte siehe auch <a href="/webdesign-graz" className="underline">Webdesign Graz</a>.
              </p>
            </section>

            {/* End CTA */}
            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    Bereit für Webdesign, das in Österreich wirkt?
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
              <h2 className="text-3xl font-medium">Häufige Fragen zu Webdesign in Österreich</h2>
              {[
                {
                  question: "Welche Systeme setzt ihr ein?",
                  answer:
                    "Meist WordPress oder Headless (Next.js), je nach Projektgröße. Für Shops setzen wir u. a. auf WooCommerce oder API‑basierte Lösungen.",
                },
                {
                  question: "Wie verknüpft ihr Webdesign und SEO?",
                  answer:
                    "Wir planen IA, interne Verlinkung und Snippets von Anfang an mit. Saubere Semantik, schnelle Vitals und klare Content‑Hubs sorgen für Sichtbarkeit und Conversion.",
                },
                {
                  question: "Was kostet ein Projekt?",
                  answer:
                    "Das hängt von Umfang und Integrationen ab. Orientierung gibt /website-kosten. Im Gespräch klären wir Ziele, Scope und Zeitschiene.",
                },
                {
                  question: "Könnt ihr auch Shops umsetzen?",
                  answer:
                    "Ja. Von Katalogen bis Checkout, inkl. Performance‑Optimierung, Tracking und Produkt‑UX. Siehe /onlineshop-agentur-in-wien für Details.",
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
      <StickyBottomCTA href="https://calendly.com/meshweb/telefonat-webaustria" label="Kostenloses Erstgespräch" />
    </>
  );
}
