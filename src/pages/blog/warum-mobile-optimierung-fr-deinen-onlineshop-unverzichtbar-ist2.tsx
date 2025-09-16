import React, { useState } from "react";
import Head from "next/head";
import Seo from "../../components/Seo";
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
  contentBeforeImg: string;
  contentAfterImg: string;
  faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
}

const blog: BlogData = {
  title: "Warum Mobile‑Optimierung für deinen Onlineshop unverzichtbar ist",
  excerpt: `
    <p>
      <strong>Mobile First als Umsatzhebel im E‑Commerce</strong>
      <span style="font-weight: 300; font-size: 20px;">
        Mehr als 60% aller Shop-Besuche erfolgen heute mobil. Wer hier nicht überzeugt, verliert Kunden – schon in den ersten Sekunden. In diesem Beitrag zeigen wir, warum Mobile‑Optimierung kein "Nice to have" ist, sondern direkte Auswirkungen auf Sichtbarkeit, Conversion und Umsatz hat.
      </span>
    </p>
  `,
  date: "2025-07-01T08:00:00.000Z",
  readingTime: "4 Min",
  images: [
    "/assets/images/blog11.png",
    "/assets/images/blog111.png",
  ],
  contentBeforeImg: `
    <h2 id="sec-warum"><strong>Warum Mobile‑Optimierung über Erfolg oder Misserfolg entscheidet</strong></h2>
    <p>
      Nutzer erwarten heute schnelle, intuitive und reibungslose Einkaufserlebnisse am Smartphone. Google bewertet Mobile‑Usability als klaren Ranking‑Faktor, und schon Verzögerungen von wenigen Sekunden senken die Conversion‑Rate deutlich. Ein mobil nicht optimierter Shop wirkt unprofessionell – und führt zu Kaufabbrüchen. Wenn du Unterstützung bei der Umsetzung brauchst, sieh dir unsere <a href="/onlineshop-agentur-in-wien" class="underline">Onlineshop‑Leistungen</a> oder unsere <a href="/services" class="underline">Services im Überblick</a> an.
    </p>
    <br>
    <h3 id="sec-stellschrauben"><strong>Die wichtigsten Stellschrauben:</strong></h3>
    <ul>
      <li><strong>Responsives Layout:</strong> Inhalte passen sich nahtlos an alle Displaygrößen an – mehr dazu unter <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign & Entwicklung</a>.</li>
      <li><strong>Performance:</strong> Schnell ladende Seiten durch optimierte Bilder, Caching und sauberen Code. Wie wir das angehen, liest du in <a href="/seo-wien" class="underline">SEO Wien</a>.</li>
      <li><strong>UX & Navigation:</strong> Klare Strukturen, große Touch‑Ziele, sticky CTA‑Buttons – siehe auch <a href="/ux-agentur-wien" class="underline">UX‑Agentur Wien</a>.</li>
      <li><strong>Checkout‑Optimierung:</strong> Wenige Schritte, Autofill, Gast‑Checkout, Zahlarten wie Apple Pay/Google Pay. Beratung: <a href="/kontakt" class="underline">Kontakt aufnehmen</a>.</li>
      <li><strong>SEO mobil:</strong> Core Web Vitals, strukturierte Daten, indexierbare Inhalte – Grundlagen bei <a href="/website-erstellen-lassen-wien" class="underline">Website erstellen lassen</a>.</li>
    </ul>
    <br>
    <h3 id="sec-zahlen"><strong>Mobile Commerce in Zahlen</strong></h3>
    <p>
      Studien zeigen: Ein um 0,1 s schnellerer Shop steigert Conversion‑Rates messbar. Gleichzeitig steigen die Absprungraten bei Ladezeiten über 3 Sekunden stark an. Investitionen in Mobile‑Optimierung zahlen sich daher unmittelbar aus. Sieh dir unsere <a href="/referenzen" class="underline">Projekte</a> an oder starte direkt mit einem <a href="/create-blog" class="underline">Content‑Briefing</a> für deinen Shop.
    </p>
    <br>
    <hr />
    <br>
    <blockquote class="text-2xl font-bold" style="font-family:Poppins; font-size: 40px; line-height: 120%;">
      "Mobile‑Optimierung ist kein Trend – sie ist der Standard, an dem dich deine Kunden messen."
    </blockquote>
    <footer class="text-sm text-gray-700 mb-8">— Web Austria</footer>
  `,
  contentAfterImg: `
    <h2 id="sec-massnahmen"><strong>Konkrete Maßnahmen für deinen Shop</strong></h2>
    <ul>
      <li><strong>Bilder & Medien:</strong> Next‑Gen‑Formate (WebP/AVIF), Lazy Loading, passende Dimensionen.</li>
      <li><strong>Typografie:</strong> Lesbare Schriftgrößen (mind. 16px), ausreichender Kontrast, Zeilenhöhe 1.5–1.8.</li>
      <li><strong>Navigation:</strong> Klare Menüs, Suchfunktion prominent, Filter nutzerfreundlich auf Mobil. Inspiration findest du auf unserer Seite <a href="/webdesign-graz" class="underline">Webdesign Graz</a>.</li>
      <li><strong>Produktseiten:</strong> Primäre CTA immer sichtbar, Trust‑Elemente (Bewertungen, Versandinfos) oberhalb des Folds.</li>
      <li><strong>Checkout:</strong> Formulare minimieren, Felder gruppieren, Fehlermeldungen inline und verständlich.</li>
      <li><strong>Technik:</strong> Core Web Vitals optimieren (LCP, CLS, INP), Third‑Party‑Skripte kritisch prüfen.</li>
    </ul>
    <br>
    <h2 id="sec-seo" style="margin-top:16px"><strong>SEO‑Vorteile durch Mobile‑Optimierung</strong></h2>
    <p>
      Google indexiert mobil zuerst (Mobile‑First‑Index). Ein schneller, stabiler und gut strukturierter mobiler Shop verbessert die Rankings – und damit Traffic und Umsatz. Strukturiere Inhalte semantisch, nutze sprechende URLs und setze auf serverseitiges Rendering, wo sinnvoll. Mehr zum Thema findest du in unserem Bereich <a href="/seo-wien" class="underline">SEO Wien</a> sowie im <a href="/blog" class="underline">Blog</a>.
    </p>
    <br>
    <h2 id="sec-fazit"><strong>Fazit</strong></h2>
    <p>
      Mobile‑Optimierung ist ein Business‑Thema. Sie verbessert Nutzererlebnis, Sichtbarkeit und Conversion‑Rate – messbar. Wer seinen Onlineshop zukunftssicher aufstellen will, priorisiert Mobile konsequent. Wenn du Unterstützung willst, starte mit einem unverbindlichen Gespräch über die <a href="/kontakt" class="underline">Kontaktseite</a> oder informiere dich über unsere <a href="/wordpress-agentur-wien" class="underline">WordPress‑Agentur in Wien</a>.
    </p>
  `,
  faqs: [
    {
      question: "Wie schnell sollte ein mobiler Shop laden?",
      answer:
        "Idealerweise unter 2–3 Sekunden bis zum sichtbaren Inhalt (LCP < 2,5 s). Bild‑ und Script‑Optimierung ist der größte Hebel.",
    },
    {
      question: "Welche Zahlungsarten sind mobil wichtig?",
      answer:
        "Apple Pay/Google Pay, Klarna, PayPal sowie Kreditkarte mit Auto‑Fill. Je weniger Schritte, desto höher die Conversion.",
    },
    {
      question: "Reicht ein responsives Theme?",
      answer:
        "Nein. Zusätzlich sind Performance‑Tuning, UX‑Optimierung und ein mobilfreundlicher Checkout nötig, um wirklich Ergebnisse zu sehen.",
    },
  ],
  metaTitle:
    "Warum Mobile‑Optimierung für deinen Onlineshop unverzichtbar ist | Blog",
  metaDescription:
    "Mobile‑Optimierung steigert Sichtbarkeit, Nutzererlebnis und Conversion im E‑Commerce. Erfahre die wichtigsten Maßnahmen für schnelle, verkaufsstarke Shops.",
};

export default function MobileOptimierungShop() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-warum", title: "Warum Mobile‑Optimierung zählt" },
    { id: "sec-stellschrauben", title: "Wichtige Stellschrauben" },
    { id: "sec-zahlen", title: "Zahlen & Effekte" },
    { id: "sec-massnahmen", title: "Konkrete Maßnahmen" },
    { id: "sec-seo", title: "SEO‑Vorteile" },
    { id: "sec-fazit", title: "Fazit" },
  ];
  const tags = [
    "Mobile SEO",
    "Performance",
    "Core Web Vitals",
    "Checkout",
    "UX/UI",
  ];

  return (
    <>
      <Seo
        title={blog.metaTitle}
        description={blog.metaDescription}
        canonical="https://www.web-austria.at/blog/warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2/"
        type="article"
        ogImage="https://www.web-austria.at/assets/images/blog11.png"
      />

      {/* Header im Stil der Referenz (Chips, H1, Autor, Bildkarte) */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              Mobiler Handel
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Warum die <span className="text-blue-600">Mobile‑Optimierung</span> für deinen Onlineshop unverzichtbar ist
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
            <Image src={blog.images[0]} alt={blog.title} width={1464} height={830} className="w-full h-auto object-cover" priority sizes="(max-width: 768px) 100vw, 1000px" />
          </div>
        )}
      </Section>

      {/* Optionaler Intro-Abschnitt kann bei Bedarf ergänzt werden */}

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
                Bleiben Sie auf dem Laufenden rund um Webentwicklung & Performance.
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
            {/* Text before image */}
            <div dangerouslySetInnerHTML={{ __html: blog.contentBeforeImg }} />

            {/* Praktisches Beispiel – Callout */}
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-blue-800 font-semibold mb-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
                Praktisches Beispiel
              </div>
              <pre className="text-white bg-[#1E2A44] rounded-xl p-4 text-sm overflow-x-auto shadow-md">
{`/* Beispiel: CLS reduzieren – Bildgrößen festlegen */
<Image src="/assets/images/blog11.png" alt="Beispielbild" width={1464} height={830} />

/* Beispiel: LCP verbessern – kritische CSS inline, Bilder lazy laden */
<img src="/hero.webp" width="1464" height="830" loading="lazy" />`}
              </pre>
            </div>

            {/* Middle image */}
            <div className="my-12 rounded-lg overflow-hidden shadow-xl">
              <Image
                src={blog.images[1]}
                alt="Mobile Optimierung – Illustration"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Text after image */}
            <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} />

            {/* Vorteile vs. Herausforderungen – Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                <p className="font-semibold text-green-800">Vorteile</p>
                <ul className="mt-2 space-y-1 text-sm text-green-900/90">
                  <li>Höhere Conversion‑Rate durch schnellere UX</li>
                  <li>Bessere Platzierungen dank Mobile‑First‑Index</li>
                  <li>Weniger Kaufabbrüche im Checkout</li>
                  <li>Mehr Sichtbarkeit über mobile Kanäle</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
                <p className="font-semibold text-orange-800">Herausforderungen</p>
                <ul className="mt-2 space-y-1 text-sm text-orange-900/90">
                  <li>Media‑Optimierung und Caching sauber umsetzen</li>
                  <li>Drittanbieter‑Skripte bremsen oft (Tag‑Hygiene)</li>
                  <li>Checkout‑Flows für Touch optimieren</li>
                  <li>Kontinuierliches Messen und Iterieren nötig</li>
                </ul>
              </div>
            </div>

            {/* Core Web Vitals Benchmark */}
            <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
              <p className="font-semibold text-gray-900">Core Web Vitals – Kennzahlen</p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[{label:'Größtes inhaltsreiches Element (LCP)', val:'0.8s', color:'text-emerald-600'}, {label:'Interaktion bis nächste Darstellung (INP)', val:'0.12s', color:'text-amber-600'}, {label:'Kumulierter Layout‑Verschiebungswert (CLS)', val:'0.02', color:'text-emerald-600'}].map((k, i) => (
                  <div key={i} className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm">
                    <div className={`text-3xl font-extrabold ${k.color}`}>{k.val}</div>
                    <p className="mt-1 text-sm text-gray-700">{k.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            {blog.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-3xl font-medium">Häufig gestellte Fragen zur Mobile‑Optimierung</h2>
                {blog.faqs.map((item, idx) => {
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
            )}

            {/* End CTA */}
            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    Mach deinen Onlineshop mobil schneller und verkaufsstärker.
                  </h3>
                  <a
                    href="/kontakt"
                    className="mt-4 md:mt-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition"
                  >
                    Kostenlos beraten lassen
                  </a>
                </div>
              </div>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
