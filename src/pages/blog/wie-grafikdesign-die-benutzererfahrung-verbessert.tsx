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
  contentBeforeImg: string;
  contentAfterImg: string;
  faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
}

const blog: BlogData = {
  title: "Wie Grafikdesign die Benutzererfahrung verbessert",
  excerpt: `
    <p>
      <strong>Gutes Design lenkt, klärt und konvertiert</strong>
      <span style="font-weight: 300; font-size: 20px;">
        Durchdachtes Grafikdesign macht komplexe Inhalte verständlich, schafft Vertrauen und steigert die Conversion. In diesem Beitrag zeigen wir, wie Farbwahl, Typografie, Hierarchie und visuelle Muster die UX messbar verbessern – von Landingpages bis Onlineshops.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  readingTime: "7 Min",
  images: [
    "/assets/images/blog11.png",
    "/assets/images/blog111.png",
  ],
  contentBeforeImg: `
    <h2 id="sec-warum"><strong>Warum Grafikdesign für UX entscheidend ist</strong></h2>
    <p>
      Visuelles Design ist nicht nur „schön“, sondern funktional: Es führt den Blick, vermittelt Priorität und reduziert kognitive Last. Gutes Grafikdesign macht Interfaces verständlich – und damit schneller nutzbar. Unsere <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign & Entwicklungsleistungen</a> vereinen Markenwirkung mit Nutzbarkeit.
    </p>
    <div class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-3xl font-extrabold text-blue-600">-35%</p><p class="text-sm text-gray-700">weniger Abbrüche durch klarere Hierarchie</p></div>
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-3xl font-extrabold text-blue-600">+22%</p><p class="text-sm text-gray-700">höhere CTR auf primäre CTAs</p></div>
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-3xl font-extrabold text-blue-600">-18%</p><p class="text-sm text-gray-700">kürzere Zeit bis zur Interaktion</p></div>
    </div>
    <br>
    <h3 id="sec-prinzipien"><strong>Wichtige Design‑Prinzipien</strong></h3>
    <ul>
      <li><strong>Typografie:</strong> Lesbarkeit durch ausreichende Größe, Zeilenhöhe und klare Hierarchie. Sieh auch <a href="/ux-agentur-wien" class="underline">UX‑Agentur Wien</a>.</li>
      <li><strong>Farbe & Kontrast:</strong> Zielgerichtete Akzente für CTAs, Barrierefreiheit durch AA/AAA‑Kontraste.</li>
      <li><strong>Layout & Raster:</strong> Konsistente Abstände, klare Spalten, visuelle Ordnung – senkt Absprungraten.</li>
      <li><strong>Visuelle Hierarchie:</strong> Inhalte nach Relevanz gewichten, damit Nutzer schneller ans Ziel kommen.</li>
      <li><strong>Bildsprache:</strong> Authentische, relevante Bilder steigern Vertrauen. Beispiele in unseren <a href="/referenzen" class="underline">Referenzen</a>.</li>
    </ul>
    <br>
    <h3 id="sec-wirkung"><strong>Wirkung auf Kennzahlen</strong></h3>
    <p>
      Klare Gestaltung senkt die kognitive Last und erhöht Verstehen, Vertrauen und Geschwindigkeit. Das hebt Klick‑ und Abschlussraten – besonders bei Formularen und Produktseiten. Mehr dazu im Bereich <a href="/seo-wien" class="underline">SEO Wien</a> und <a href="/website-erstellen-lassen-wien" class="underline">Website erstellen lassen</a>.
    </p>
    <br>
    <hr />
    <br>
    <blockquote class="text-2xl font-bold" style="font-family:Poppins; font-size: 40px; line-height: 120%;">
      "Design ist die sichtbare Logik eines Produkts. Gute Logik fühlt sich einfach an."
    </blockquote>
    <footer class="text-sm text-gray-700 mb-8">— Web Austria</footer>
  `,
  contentAfterImg: `
    <h2 id="sec-fazit"><strong>Fazit</strong></h2>
    <p>
      Grafikdesign ist ein UX‑Hebel. Es reduziert Reibung, steigert Vertrauen und führt Nutzer zu klaren Entscheidungen. Wer ein klares System aus Typografie, Farbe, Raster und Komponenten aufbaut, verbessert Kennzahlen messbar – von der Landingpage bis zum Checkout. Nächster Schritt: <a href="/kontakt" class="underline">Kostenlos beraten lassen</a> oder unsere <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign‑Leistungen</a> ansehen.
    </p>
  `,
  faqs: [
    {
      question: "Welche Rolle spielt Farbe für die Conversion?",
      answer:
        "Farbe steuert Aufmerksamkeit und Hierarchie. Entscheidend ist nicht „die richtige Farbe“, sondern Kontrast, Konsistenz und eine klare visuelle Sprache für CTAs.",
    },
    {
      question: "Wie messe ich den Effekt von Design?",
      answer:
        "A/B‑Tests, Klick‑Maps, Scroll‑Tiefe, Formularabbrüche sowie Core Web Vitals liefern belastbare Hinweise auf Verbesserungen.",
    },
    {
      question: "Brauche ich ein komplettes Redesign?",
      answer:
        "Nicht zwingend. Häufig reichen gezielte Anpassungen an Typografie, Abständen, Kontrasten und CTA‑Platzierung, um spürbare Effekte zu erzielen.",
    },
  ],
  metaTitle:
    "Wie Grafikdesign die Benutzererfahrung verbessert | Blog",
  metaDescription:
    "Erfahre, wie Typografie, Farbe, Layout und Hierarchie die UX verbessern – mit praxisnahen Maßnahmen und Beispielen.",
};

export default function GrafikdesignUX() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-warum", title: "Warum Grafikdesign zählt" },
    { id: "sec-prinzipien", title: "Design‑Prinzipien" },
    { id: "sec-wirkung", title: "Wirkung in Zahlen" },
    { id: "sec-case", title: "Case Study" },
    { id: "sec-patterns", title: "Patterns, die wirken" },
    { id: "sec-checkliste", title: "UX‑Checkliste" },
    { id: "sec-accessibility", title: "Barrierefreiheit" },
    { id: "sec-fazit", title: "Fazit" },
  ];
  const tags = [
    "UX/UI",
    "Grafikdesign",
    "Conversion",
    "Core Web Vitals",
    "Branding",
  ];

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/wie-grafikdesign-die-benutzererfahrung-verbessert/`}
        />
      </Head>

      {/* Header im Stil der Referenz (Chips, H1, Autor, Bildkarte) */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              UX & Design
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Wie <span className="text-blue-600">Grafikdesign</span> die Benutzererfahrung verbessert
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
                Bleiben Sie auf dem Laufenden rund um Webdesign, UX & Performance.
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
{`/* Beispiel: Visuelle Hierarchie – Überschrift, Lead, CTA */
<h1 className="text-3xl md:text-5xl font-extrabold">Klares Versprechen</h1>
<p className="text-lg text-gray-600">Kurzer Leadtext erklärt den Mehrwert.</p>
<a className="inline-flex rounded-xl bg-blue-600 text-white px-4 py-2">Jetzt starten</a>

/* Beispiel: Kontrast & Spacing – Lesbarkeit erhöhen */
<div className="space-y-3 text-gray-800 leading-7">Absätze mit 1.6 Zeilenhöhe</div>`}
              </pre>
            </div>

            {/* Case Study */}
            <section id="sec-case" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="md:flex items-start gap-6">
                <div className="md:w-2/3">
                  <h2 className="text-2xl font-semibold">Case Study: Klarere Hierarchie, +28% Conversion</h2>
                  <p className="mt-2 text-gray-700">
                    Für eine Landingpage haben wir Typografie‑Skalen vereinheitlicht (H1–H3, 16px Body), Abstände rhythmisiert und den primären CTA visuell priorisiert. Ergebnis: +28% Form‑Submits, −19% Bounce‑Rate, +12% Scrolldepth.
                  </p>
                  <ul className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
                    <li className="rounded-lg border p-3"><span className="font-semibold">Typografie:</span> Modular Scale 1.25</li>
                    <li className="rounded-lg border p-3"><span className="font-semibold">Kontrast:</span> Buttons ≥ 4.5:1</li>
                    <li className="rounded-lg border p-3"><span className="font-semibold">CTA:</span> Sticky am mobilen Viewport</li>
                  </ul>
                </div>
                <div className="md:w-1/3 mt-4 md:mt-0">
                  <div className="rounded-xl overflow-hidden border border-gray-200">
                    <Image src="/assets/images/blog111.png" alt="Vorher/Nachher – Hierarchie" width={600} height={360} className="w-full h-auto object-cover" />
                  </div>
                </div>
              </div>
            </section>

            {/* Middle image */}
            <div className="my-12 rounded-lg overflow-hidden shadow-xl">
              <Image
                src={blog.images[1]}
                alt="Grafikdesign & UX – Illustration"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Patterns, die wirken */}
            <section id="sec-patterns" className="space-y-4">
              <h2 className="text-3xl font-medium">Design‑Patterns, die nachweislich wirken</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[{
                  title: 'Z‑Layout für Hero‑Bereiche',
                  text: 'Leitet den Blick von Logo → Hauptbotschaft → CTA. Ideal auf Landingpages.'
                },{
                  title: 'Kartenraster mit konsistenten Abständen',
                  text: 'Erhöht Scannability und Klickwahrscheinlichkeit, besonders im Blog oder bei Features.'
                },{
                  title: 'Visuell priorisierte Primär‑CTA',
                  text: 'Eine klare Aktion, Farbakzent, ausreichend Whitespace – weniger Entscheidungsparalyse.'
                },{
                  title: 'Progressive Offenlegung',
                  text: 'Komplexität stufenweise zeigen (Akkordeons/Tabs), statt alles gleichzeitig.'
                }].map((c, i) => (
                  <div key={i} className="rounded-2xl border border-gray-200 p-5 bg-white">
                    <p className="font-semibold text-gray-900">{c.title}</p>
                    <p className="mt-1 text-gray-700 text-sm">{c.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* UX‑Checkliste */}
            <section id="sec-checkliste" className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <h2 className="text-2xl font-semibold text-blue-900">Schnelle UX‑Checkliste für dein Design</h2>
              <ul className="mt-3 grid sm:grid-cols-2 gap-3 text-sm text-blue-900/90">
                {[
                  'H1 klar, H2/H3 logisch gestaffelt',
                  'Body‑Text ≥ 16px, Zeilenhöhe 1.6',
                  'Kontrast für Text ≥ 4.5:1',
                  'Primärer CTA prominent und eindeutig',
                  'Konsistente Abstände (8‑px‑Raster)',
                  'Formulare: wenige Felder, klare Labels',
                  'Icons mit Labels, nicht alleinstehend',
                  'Nutzung von realen statt generischen Bildern',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="mt-1 text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Barrierefreiheit */}
            <section id="sec-accessibility" className="rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-2xl font-semibold">Barrierefreiheit: gutes Design ist für alle</h2>
              <p className="mt-2 text-gray-700">
                Farbkontraste, klare Fokus‑States und verständliche Labels sind UX‑Basics. Prüfe Kontraste (AA/AAA), setze sichtbare Fokusrahmen und nutze semantische HTML‑Elemente. Das hilft allen Nutzern und verbessert SEO‑Signale.
              </p>
              <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-gray-200 p-4"><span className="font-semibold">Fließtext:</span> Kontrast ≥ 4.5:1</div>
                <div className="rounded-xl border border-gray-200 p-4"><span className="font-semibold">Große Überschriften:</span> ≥ 3:1</div>
                <div className="rounded-xl border border-gray-200 p-4"><span className="font-semibold">Interaktive Elemente:</span> sichtbarer Fokus</div>
              </div>
              <p className="mt-3 text-gray-700">
                Du willst deine Oberfläche auditieren? <a href="/kontakt" className="underline">Melde dich</a> – wir prüfen Designsystem, Kontraste und semantische Struktur.
              </p>
            </section>

            {/* Text after image */}
            <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} />

            {/* Vorteile vs. Herausforderungen – Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                <p className="font-semibold text-green-800">Vorteile</p>
                <ul className="mt-2 space-y-1 text-sm text-green-900/90">
                  <li>Klarere Orientierung und schnellere Entscheidungen</li>
                  <li>Höhere Click‑Through‑Rates auf CTAs</li>
                  <li>Mehr Vertrauen durch konsistente Gestaltung</li>
                  <li>Positive Effekte auf SEO‑Signale</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
                <p className="font-semibold text-orange-800">Herausforderungen</p>
                <ul className="mt-2 space-y-1 text-sm text-orange-900/90">
                  <li>Designsysteme konsistent pflegen</li>
                  <li>Balance zwischen Marke und Usability</li>
                  <li>Barrierefreiheit konsequent berücksichtigen</li>
                  <li>Kontinuierlich messen und iterieren</li>
                </ul>
              </div>
            </div>

            {/* FAQ Accordion */}
            {blog.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-3xl font-medium">Häufig gestellte Fragen zum Grafikdesign in der UX</h2>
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
                    Möchtest du Design und UX messbar verbessern?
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
          </article>
        </div>
      </section>
    </>
  );
}
