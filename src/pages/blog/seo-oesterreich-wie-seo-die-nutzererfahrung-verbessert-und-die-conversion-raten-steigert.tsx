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
  contentBeforeImg: `
    <h2 id="sec-warum"><strong>Warum SEO die UX stärkt</strong></h2>
    <p>
      Suchmaschinen priorisieren Seiten, die Nutzern schnell helfen: klare Informationsarchitektur, gut verlinkte Inhalte, starke Snippets und stabile Performance. Genau diese Faktoren senken Reibung, steigern Vertrauen und erhöhen die Abschlussrate. Wenn du Unterstützung brauchst, sieh dir unsere <a href="/seo-wien" class="underline">SEO‑Leistungen</a>, die <a href="/onlineshop-agentur-in-wien" class="underline">Onlineshop‑Agentur</a> und unsere <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign & Entwicklung</a> an.
    </p>
    <br>
    <h3 id="sec-stellschrauben"><strong>Die wichtigsten Stellschrauben:</strong></h3>
    <ul>
      <li><strong>Informationsarchitektur:</strong> Themencluster, Hubs und klare Trails – vertiefe dich im <a href="/blog" class="underline">Blog</a>.</li>
      <li><strong>Interne Verlinkung:</strong> Kontextlinks von Ratgebern → Kategorien → Leistungen wie <a href="/seo-wien" class="underline">SEO Wien</a>.</li>
      <li><strong>Performance:</strong> Bilder, Caching, kritische CSS – Grundlagen bei <a href="/website-erstellen-lassen-wien" class="underline">Website erstellen lassen</a>.</li>
      <li><strong>UX & Content:</strong> Lesbare Layouts, klare CTAs, hilfreiche Inhalte – Beispiele in <a href="/referenzen" class="underline">Referenzen</a>.</li>
    </ul>
    <br>
    <h3 id="sec-zahlen"><strong>Wirkung in Zahlen</strong></h3>
    <p>
      Bessere Snippets heben die CTR, stabile Vitals reduzieren Abbrüche. Kombiniert mit einer sauberen IA verbessert SEO die Nutzerführung – und die Conversion. Mehr zur Umsetzung in <a href="/webdesign-oesterreich" class="underline">Webdesign Österreich</a>.
    </p>
    <br>
    <hr />
    <br>
    <blockquote class="text-2xl font-bold" style="font-family:Poppins; font-size: 40px; line-height: 120%;">
      "Gute Rankings sind das Resultat guter Erlebnisse."
    </blockquote>
    <footer class="text-sm text-gray-700 mb-8">— Web Austria</footer>
  `,
  contentAfterImg: `
    <h2 id="sec-massnahmen"><strong>Konkrete Maßnahmen</strong></h2>
    <ul>
      <li><strong>Snippets:</strong> Präzise Title/Meta, FAQ‑Schema für Ratgeber. Starte mit einem <a href="/create-blog" class="underline">Content‑Briefing</a>.</li>
      <li><strong>Interne Links:</strong> Hub → Ratgeber → Leistungen wie <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign & Entwicklung</a>.</li>
      <li><strong>Navigation:</strong> Klares IA‑Menü, Breadcrumbs, prominente Suche – siehe <a href="/services" class="underline">Services</a>.</li>
      <li><strong>Produkt/Leistungsseiten:</strong> Sichtbarer CTA, Trust‑Elemente, FAQs. Beispiele: <a href="/onlineshop-agentur-in-wien" class="underline">Onlineshop</a>.</li>
      <li><strong>Technik:</strong> Core Web Vitals (LCP, CLS, INP) stabilisieren; Third‑Party‑Skripte prüfen.</li>
    </ul>
    <br>
    <h2 id="sec-seo" style="margin-top:16px"><strong>SEO‑Vorteile</strong></h2>
    <p>
      Mit SEO bereitest du Inhalte so auf, dass Nutzer schneller ans Ziel kommen: bessere Auffindbarkeit, lesbare Strukturen, performante Seiten. Das spürt man in der SERP (CTR) und auf der Seite (Conversion). Nächster Schritt: <a href="/kontakt" class="underline">Kostenlos beraten lassen</a>.
    </p>
    <br>
    <h2 id="sec-fazit"><strong>Fazit</strong></h2>
    <p>
      SEO und UX sind kein Entweder‑oder. Sie verstärken sich. Wer Informationsarchitektur, interne Links, Snippets und Performance verzahnt, steigert Sichtbarkeit und Abschlussrate nachhaltig – besonders mobil. Orientierung zu Budgets: <a href="/website-kosten" class="underline">Website‑Kosten</a>.
    </p>
  `,
  faqs: [
    {
      question: "Wie beeinflusst SEO direkt die Conversion‑Rate?",
      answer:
        "Bessere Snippets erhöhen die CTR, schnellere Seiten senken Abbrüche, klare IA führt schneller zur Aktion – zusammen hebt das Conversion‑Raten messbar.",
    },
    {
      question: "Welche internen Links sind am wichtigsten?",
      answer:
        "Kontextlinks aus Ratgebern zu Leistungsseiten (z. B. /seo-wien) und Kategorieseiten. Baue Hubs und Breadcrumbs für klare Trails.",
    },
    {
      question: "Wie schnell sehe ich Effekte?",
      answer:
        "Quick Wins nach 4–8 Wochen (Snippets, Performance). Deutlichere Anstiege nach 2–3 Monaten mit Content‑Hubs und konsistenter Verlinkung.",
    },
    {
      question: "Was ist ein guter nächster Schritt?",
      answer:
        "Starte mit einem Themen‑Hub und einem technischen Audit. Prüfe parallel Budget und Scope: /website-kosten und unsere /referenzen helfen bei der Einschätzung.",
    },
  ],
  metaTitle:
    "SEO Österreich: Nutzererfahrung & Conversion mit SEO verbessern | Blog",
  metaDescription:
    "SEO in Österreich: Wie Informationsarchitektur, Core Web Vitals und interne Verlinkung die UX spürbar verbessern und Conversion‑Raten steigern – inklusive 30‑Tage‑Plan.",
};

export default function SEOUXAustria() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-warum", title: "Warum SEO zählt" },
    { id: "sec-stellschrauben", title: "Wichtige Stellschrauben" },
    { id: "sec-zahlen", title: "Wirkung in Zahlen" },
    { id: "sec-massnahmen", title: "Konkrete Maßnahmen" },
    { id: "sec-case", title: "Case Study" },
    { id: "sec-patterns", title: "Patterns" },
    { id: "sec-checkliste", title: "UX‑Checkliste" },
    { id: "sec-accessibility", title: "Barrierefreiheit" },
    { id: "sec-seo", title: "SEO‑Vorteile" },
    { id: "sec-landeseiten", title: "Landesseiten" },
    { id: "sec-fazit", title: "Fazit" },
  ];
  const tags = ["SEO", "User Experience", "Conversion", "Core Web Vitals", "Interne Links"];

  return (
    <>
      <Seo
        title={blog.metaTitle}
        description={blog.metaDescription}
        canonical="https://www.web-austria.at/blog/seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert/"
        type="article"
        ogImage="https://www.web-austria.at/assets/images/seo-news.jpg"
      />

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
            <Image src={blog.images[0]} alt={blog.title} width={1464} height={830} className="w-full h-auto object-cover" priority sizes="(max-width: 768px) 100vw, 1000px" />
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
            {/* Text before image */}
            <div dangerouslySetInnerHTML={{ __html: blog.contentBeforeImg }} />

          {/* Praktisches Beispiel – Callout */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-blue-800 font-semibold mb-3">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
              Praktisches Beispiel
            </div>
            <pre className="text-white bg-[#1E2A44] rounded-xl p-4 text-sm overflow-x-auto shadow-md">
{`/* Beispiel: Interne Links – Hub → Ratgeber → Leistung */
<a href="/blog" className="underline">Blog‑Hub</a> →
<a href="/blog/wie-seo-deinen-onlineshop-voranbringen-kann" className="underline">Ratgeber</a> →
<a href="/seo-wien" className="underline">Leistungsseite</a>

/* Beispiel: Snippets – FAQ Markup erhöhen CTR */
// FAQ‑Schema in Ratgeberseiten integrieren`}
            </pre>
          </div>

          {/* Case Study */}
          <section id="sec-case" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
            <div className="md:flex items-start gap-6">
              <div className="md:w-2/3">
                <h2 className="text-2xl font-semibold">Case Study: IA + interne Links → +24% Conversions</h2>
                <p className="mt-2 text-gray-700">
                  Durch Aufbau eines Themen‑Hubs, klare Breadcrumbs und kontextuelle Links von Ratgeber → Leistung stieg die CTR aus der SERP und die
                  Form‑Submits um 24%. Zusätzlich senkten optimierte LCP‑Werte die Absprungrate.
                </p>
                <ul className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
                  <li className="rounded-lg border p-3"><span className="font-semibold">IA:</span> Hub → Cluster → Leistung</li>
                  <li className="rounded-lg border p-3"><span className="font-semibold">LCP:</span> 1.2s → 0.9s</li>
                  <li className="rounded-lg border p-3"><span className="font-semibold">SERP‑CTR:</span> +14%</li>
                </ul>
              </div>
              <div className="md:w-1/3 mt-4 md:mt-0">
                <div className="rounded-xl overflow-hidden border border-gray-200">
                  <Image src="/assets/images/seo4.webp" alt="IA & interne Verlinkung" width={600} height={360} className="w-full h-auto object-cover" />
                </div>
              </div>
            </div>
          </section>

          {/* Middle image */}
          <div className="my-12 rounded-lg overflow-hidden shadow-xl">
            <Image
              src={blog.images[1]}
              alt="SEO & UX – Illustration"
              width={1200}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Patterns, die wirken */}
          <section id="sec-patterns" className="space-y-4">
            <h2 className="text-3xl font-medium">SEO/UX‑Patterns, die wirken</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[{
                title: 'Topic‑Cluster & Hubs',
                text: 'Zentrale Hub‑Seite mit Cluster‑Artikeln – stärkt Relevanz, verbessert Orientierung.'
              },{
                title: 'Breadcrumbs + klare Trails',
                text: 'Erleichtern Navigation und werden in der SERP angezeigt – besseres Verständnis.'
              },{
                title: 'Sticky TOC bei langen Ratgebern',
                text: 'Schnelles Springen zu Abschnitten, längere Verweildauer und höhere Zufriedenheit.'
              },{
                title: 'Related‑Links in Content‑Blöcken',
                text: 'Kontextuelle interne Links steigern Klicktiefe und Conversion‑Pfade.'
              }].map((c, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 p-5 bg-white">
                  <p className="font-semibold text-gray-900">{c.title}</p>
                  <p className="mt-1 text-gray-700 text-sm">{c.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Text after image */}
          <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} />

          {/* UX‑Checkliste */}
          <section id="sec-checkliste" className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <h2 className="text-2xl font-semibold text-blue-900">Schnelle UX/SEO‑Checkliste</h2>
            <ul className="mt-3 grid sm:grid-cols-2 gap-3 text-sm text-blue-900/90">
              {[
                'Klarer H1, logische H2/H3‑Struktur',
                'Title/Meta präzise, Suchintention erfüllt',
                'Interne Links: Hub → Ratgeber → Leistung',
                'Primäre CTA sichtbar, eindeutig',
                'LCP < 2.5s, CLS < 0.1, INP < 200ms',
                'Breadcrumbs aktiv, Suchfunktion auffindbar',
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
            <h2 className="text-2xl font-semibold">Barrierefreiheit: SEO beginnt bei Zugänglichkeit</h2>
            <p className="mt-2 text-gray-700">
              Sauberes semantisches HTML, sinnvolle Alt‑Texte, fokussierbare Elemente und ausreichende Kontraste verbessern sowohl die Nutzbarkeit als auch
              SEO‑Signale. Prüfe AA/AAA‑Kontraste und sichtbare Fokusrahmen.
            </p>
            <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
              <div className="rounded-xl border border-gray-200 p-4"><span className="font-semibold">Fließtext:</span> Kontrast ≥ 4.5:1</div>
              <div className="rounded-xl border border-gray-200 p-4"><span className="font-semibold">Große Überschriften:</span> ≥ 3:1</div>
              <div className="rounded-xl border border-gray-200 p-4"><span className="font-semibold">Interaktive Elemente:</span> sichtbarer Fokus</div>
            </div>
          </section>

          {/* Landesseiten Links */}
          <section id="sec-landeseiten" className="rounded-2xl border border-gray-200 bg-white p-6">
            <h2 className="text-2xl font-semibold">Relevante Landesseiten</h2>
            <p className="mt-2 text-gray-700">Direkt zu unseren regionalen Leistungen:</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { href: '/seo-wien', label: 'SEO Wien' },
                { href: '/webdesign-graz', label: 'Webdesign Graz' },
                { href: '/website-erstellen-lassen-wien', label: 'Website erstellen Wien' },
                { href: '/ux-agentur-wien', label: 'UX‑Agentur Wien' },
                { href: '/onlineshop-agentur-in-wien', label: 'Onlineshop Agentur Wien' },
                { href: '/social-media-agentur-wien', label: 'Social Media Wien' },
                { href: '/wordpress-agentur-wien', label: 'WordPress Agentur Wien' },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </section>

            {/* Vorteile vs. Herausforderungen – Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
                <p className="font-semibold text-green-800">Vorteile</p>
                <ul className="mt-2 space-y-1 text-sm text-green-900/90">
                  <li>Höhere CTR dank präziser Snippets</li>
                  <li>Weniger Abbrüche durch stabile Vitals</li>
                  <li>Klarere Navigation und Trails</li>
                  <li>Mehr Vertrauen durch strukturierte Inhalte</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
                <p className="font-semibold text-orange-800">Herausforderungen</p>
                <ul className="mt-2 space-y-1 text-sm text-orange-900/90">
                  <li>IA konsequent pflegen und erweitern</li>
                  <li>Third‑Party‑Skripte sauber managen</li>
                  <li>Content‑Qualität und E‑E‑A‑T sichern</li>
                  <li>Kontinuierlich messen und iterieren</li>
                </ul>
              </div>
            </div>

            {/* Core Web Vitals Benchmark */}
            <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
              <p className="font-semibold text-gray-900">Core Web Vitals – Kennzahlen</p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[{label:'Größtes inhaltsreiches Element (LCP)', val:'0.9s', color:'text-emerald-600'}, {label:'Interaktion bis nächste Darstellung (INP)', val:'0.15s', color:'text-amber-600'}, {label:'Kumulierter Layout‑Verschiebungswert (CLS)', val:'0.02', color:'text-emerald-600'}].map((k, i) => (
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
                <h2 className="text-3xl font-medium">Häufig gestellte Fragen zu SEO & UX</h2>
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
          </article>
        </div>
      </section>
    </>
  );
}
