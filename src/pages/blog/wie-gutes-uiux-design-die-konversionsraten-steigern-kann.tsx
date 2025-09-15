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
  title: "Wie gutes UI/UX‑Design die Konversionsraten steigern kann",
  excerpt: `
    <p>
      <strong>Design verkauft – wenn es Reibung entfernt</strong>
      <span style="font-weight: 300; font-size: 20px;">
        UI/UX‑Design schafft Orientierung, reduziert Denkaufwand und baut Vertrauen auf. Mit klarer Hierarchie, wertvollen Microinteractions und barrierefreien Mustern verwandeln sich Besuche in Abschlüsse – von Lead‑Formularen bis Checkout.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  readingTime: "8 Min",
  images: [
    "/assets/images/ui-ux-news.png",
    "/assets/images/ui-ux2.webp",
  ],
  metaTitle: "Wie gutes UI/UX‑Design die Konversionsraten steigern kann | Blog",
  metaDescription:
    "UX, die verkauft: Muster, Formular‑Optimierung, Vertrauen, Mobile & Accessibility. Ein praxisnaher 30‑Tage‑Plan mit internen Links und Case‑Hinweisen.",
};

export default function UIUXConversionPost() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-kern", title: "Warum UI/UX verkauft" },
    { id: "sec-patterns", title: "Conversion‑Patterns" },
    { id: "sec-formular", title: "Formular‑Reibung" },
    { id: "sec-trust", title: "Vertrauen & Proof" },
    { id: "sec-mobile", title: "Mobile zuerst" },
    { id: "sec-access", title: "Accessibility lohnt" },
    { id: "sec-experimente", title: "Experimente & Messung" },
    { id: "sec-plan", title: "30‑Tage‑Plan" },
    { id: "sec-faq", title: "FAQ" },
  ];
  const tags = ["UI/UX", "Conversion", "Formulare", "Trust", "Mobile", "A11y"];

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/wie-gutes-uiux-design-die-konversionsraten-steigern-kann/`}
        />
      </Head>

      {/* Hero */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              UI/UX & Conversion
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Wie gutes <span className="text-blue-600">UI/UX‑Design</span> die Konversionsraten steigern kann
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
                UX‑Tipps, Webdesign & Conversion‑Optimierung direkt in die Inbox.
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
            <section id="sec-kern" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Warum gutes UI/UX verkauft</h2>
              <p className="mt-2 text-gray-700">
                Conversion entsteht, wenn Orientierung, Tempo und Vertrauen zusammenkommen. UI/UX ist der Leim: klare Prioritäten, wenige Ablenkungen, starke
                Rückmeldungen. Wer seine Oberfläche systematisch gestaltet, senkt Reibung an jeder Stelle des Funnels. Mehr Beispiele findest du in
                <a href="/webdesign-und-entwicklungsdienste" className="underline"> Webdesign & Entwicklung</a>, in unserem Beitrag zu
                <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline"> Grafik & UX</a> und im Bereich
                <a href="/seo-wien" className="underline"> SEO Wien</a>.
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-emerald-600">−28%</p><p className="text-gray-700">weniger Abbrüche durch Fokus</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-blue-600">+18%</p><p className="text-gray-700">mehr Klicks auf den Primär‑CTA</p></div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white"><p className="text-3xl font-extrabold text-amber-600">+22%</p><p className="text-gray-700">höhere Lead‑Qualität</p></div>
              </div>
            </section>

            {/* Conversion‑Patterns */}
            <section id="sec-patterns" className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <div className="flex items-center gap-2 text-blue-800 font-semibold mb-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
                Conversion‑Patterns, die wirken
              </div>
              <ol className="grid md:grid-cols-4 gap-3 text-sm">
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">1) Visuelle Hierarchie:</span> klare H1, Lead, Primär‑CTA</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">2) Microinteractions:</span> Hover, Focus, Inline‑Bestätigung</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">3) Progressive Disclosure:</span> erst Wichtiges, Details später</li>
                <li className="rounded-xl border border-blue-200 bg-white p-4"><span className="font-semibold">4) Social Proof:</span> Logos, Bewertungen, Cases</li>
              </ol>
              <p className="mt-3 text-blue-900/90 text-sm">
                Inspiration: <a href="/referenzen" className="underline">Referenzen</a>, <a href="/blog/warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2" className="underline">Mobile‑Optimierung</a> und
                <a href="/onlineshop-agentur-in-wien" className="underline"> Onlineshop‑Leistungen</a>.
              </p>
            </section>

            {/* Formular‑Reibung */}
            <section id="sec-formular" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Formular‑Reibung gezielt senken</h2>
              <div className="mt-3 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border p-4"><span className="font-semibold">Felder minimieren:</span> nur Notwendiges, Rest später</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">Inline‑Validierung:</span> sofortiges Feedback, keine Rätsel</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">Klare Labels:</span> oben, konsistent, ausreichend Abstand</div>
              </div>
              <p className="mt-3 text-gray-700">
                Für B2B‑Leads funktionieren mehrstufige Formulare mit Fortschrittsanzeige oft besser als alles‑auf‑einmal. Plane sauber und kalkuliere Budget: Sieh dir
                <a href="/website-kosten" className="underline"> Website‑Kosten</a> an.
              </p>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 mt-4">
                <p className="font-semibold text-emerald-800">Kleines Playbook</p>
                <pre className="text-white bg-[#1E2A44] rounded-xl p-4 text-sm overflow-x-auto shadow-md mt-2">
{`/* CTA‑Formel */
Primär‑CTA = Verb + Nutzen ("Jetzt Angebot erhalten")
Sekundär‑CTA = Sicherheitsnetz ("Später vergleichen")

/* Formular‑Checks */
[] Pflichtfelder minimiert
[] Inline‑Validierung aktiv
[] Fehlermeldungen konkret & hilfreich
[] AutoFill & Mobile‑Keyboards gesetzt`}
                </pre>
              </div>
            </section>

            {/* Vertrauen & Proof */}
            <section id="sec-trust" className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
              <h2 className="text-2xl font-semibold text-amber-900">Vertrauen sichtbar machen</h2>
              <div className="mt-2 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border border-amber-200 bg-white p-4"><span className="font-semibold">Siegel & Zertifikate:</span> dort, wo Entscheidung fällt</div>
                <div className="rounded-xl border border-amber-200 bg-white p-4"><span className="font-semibold">Bewertungen:</span> echte Stimmen, verifizierte Profile</div>
                <div className="rounded-xl border border-amber-200 bg-white p-4"><span className="font-semibold">Cases & Logos:</span> passender Kontext, präzise Zahlen</div>
              </div>
              <p className="mt-3 text-amber-900/90 text-sm">
                Beispiele in unseren <a href="/referenzen" className="underline">Referenzen</a> und im Beitrag
                <a href="/blog/wie-seo-deinen-onlineshop-voranbringen-kann" className="underline"> E‑Commerce‑SEO</a>.
              </p>
            </section>

            {/* Mobile zuerst */}
            <section id="sec-mobile" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Mobile zuerst – aber ohne Kompromisse</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-emerald-600">0.9s</div><p className="mt-1 text-gray-700">LCP (mobil)</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-amber-600">0.15s</div><p className="mt-1 text-gray-700">INP</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-indigo-600">0.02</div><p className="mt-1 text-gray-700">CLS</p></div>
                <div className="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div className="text-3xl font-extrabold text-blue-600"><span className="align-middle">↑</span></div><p className="mt-1 text-gray-700">CTR & Scrolldepth</p></div>
              </div>
              <p className="mt-3 text-gray-700">
                Performance wirkt direkt auf Nutzung und SEO. Mehr Hintergründe in
                <a href="/blog/warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2" className="underline"> Mobile‑Optimierung</a> und
                <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline"> Grafik & UX</a>.
              </p>
            </section>

            {/* Accessibility */}
            <section id="sec-access" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Accessibility lohnt sich – messbar</h2>
              <div className="mt-2 grid md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border p-4"><span className="font-semibold">Kontraste:</span> Text ≥ 4.5:1, große H‑Überschriften ≥ 3:1</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">Fokus‑Zustände:</span> sichtbar, Tastaturpfade konsistent</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">Semantik:</span> echte Buttons/Links, ARIA sparsam</div>
              </div>
              <p className="mt-3 text-gray-700">
                Barrierearme Oberflächen werden schneller verstanden – das senkt Abbruchraten. Wir prüfen dein Interface gern im Rahmen unserer
                <a href="/webdesign-und-entwicklungsdienste" className="underline"> Webdesign‑Leistungen</a>.
              </p>
            </section>

            {/* Experimente & Messung */}
            <section id="sec-experimente" className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <h2 className="text-2xl font-semibold text-indigo-900">Experimente & Messung: lernen statt raten</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">A/B‑Tests:</span> Headlines, CTAs, Formularschritte</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Klick‑Maps:</span> Orientierung & Ablenkungen erkennen</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">Trichter:</span> Drop‑offs je Schritt, Ursachen priorisieren</div>
                <div className="rounded-xl border border-indigo-200 bg-white p-4"><span className="font-semibold">KPIs:</span> CTR, INP, Conversion‑Rate, Uplift</div>
              </div>
              <p className="mt-3 text-indigo-900/90 text-sm">
                Du willst Unterstützung? <a href="/kontakt" className="underline">Kostenloses Gespräch</a> oder unsere
                <a href="/referenzen" className="underline"> Referenzen ansehen</a>.
              </p>
            </section>

            {/* Bildkarte */}
            {blog.images[1] && (
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
                <Image src={blog.images[1]} alt={blog.title} width={1464} height={830} className="w-full h-auto object-cover" />
              </div>
            )}

            {/* 30‑Tage‑Plan */}
            <section id="sec-plan" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-2xl font-semibold text-emerald-900">30‑Tage‑Plan: UI/UX, das konvertiert</h2>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Woche 1:</span> Heuristik, Trichter, Hypothesen</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Woche 2:</span> Hierarchie, CTAs, Formular‑MVP</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Woche 3:</span> Proof & Mobile‑Optimierung</div>
                <div className="rounded-xl border border-emerald-200 bg-white p-4"><span className="font-semibold">Woche 4:</span> A/B‑Tests, Feinschliff, Handover</div>
              </div>
              <p className="mt-3 text-emerald-900/90 text-sm">
                Budget im Blick? Sieh <a href="/website-kosten" className="underline">Website‑Kosten</a>. Für End‑to‑End Setup –
                <a href="/webdesign-und-entwicklungsdienste" className="underline"> unsere Leistungen</a>.
              </p>
            </section>

            {/* End CTA */}
            <section>
              <div className="rounded-2xl bg-blue-600 text-white overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.35)]">
                <div className="p-6 md:p-8 md:flex items-center justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    Willst du UI/UX & Conversion messbar steigern?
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
              <h2 className="text-3xl font-medium">Häufige Fragen zu UI/UX & Conversion</h2>
              {[
                {
                  question: "Welche UI/UX‑Hebel bringen am schnellsten Conversion‑Uplift?",
                  answer:
                    "Klarere Hierarchie auf hero‑und oberhalb‑der‑Falz, präzise CTAs und reduzierte Formularfelder liefern oft binnen Wochen spürbare Effekte.",
                },
                {
                  question: "Wie kombiniere ich UI/UX mit SEO?",
                  answer:
                    "Strukturierte Inhalte, saubere Semantik und Performance stärken Ranking‑Signale und verbessern gleichzeitig Nutzbarkeit. Siehe /seo-wien und unseren Grafik‑Artikel.",
                },
                {
                  question: "Wie messe ich Erfolg systematisch?",
                  answer:
                    "Trichter mit klaren KPIs (CTR, INP, Conversion‑Rate), A/B‑Tests und regelmäßige Heuristiken – ergänzt um Nutzerfeedback.",
                },
                {
                  question: "Was ist ein guter nächster Schritt?",
                  answer:
                    "Starte mit einem UI/UX‑Audit und einem fokussierten Formular‑Redesign. Als Nächstes: Proof sichtbar machen und Mobile priorisieren. /kontakt und /referenzen helfen beim Einstieg.",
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

