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
  title: "Profitieren Sie von Österreichs Digitalisierungsförderungen",
  excerpt: `
    <p>
      <strong>Bis zu 50% fördern lassen – digital schneller wachsen</strong>
      <span style="font-weight: 300; font-size: 20px;">
        In Österreich gibt es zahlreiche Programme, die Digitalisierungsprojekte von KMU und Startups fördern – von Website‑Relaunch über E‑Commerce bis Prozessautomatisierung. Wir zeigen kompakt, wie Sie vorgehen, welche Unterlagen nötig sind und wie Sie Chancen realistisch bewerten.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  readingTime: "6 Min",
  images: [
    "/assets/images/blog11.png",
    "/assets/images/blog111.png",
  ],
  contentBeforeImg: `
    <h2 id="sec-einstieg"><strong>Digitalisierung fördern lassen: So starten Sie richtig</strong></h2>
    <p>
      Ob neue <a href="/webdesign-und-entwicklungsdienste" class="underline">Website</a>, <a href="/onlineshop-agentur-in-wien" class="underline">Onlineshop</a> oder interne Tools – viele Vorhaben sind förderfähig. Wichtig: Ziele definieren, Kosten strukturieren und den Nutzen klar beschreiben. Einen schnellen Überblick zu Budgets bietet unser Bereich <a href="/website-kosten" class="underline">Website‑Kosten</a>.
    </p>
    <div class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-sm text-gray-700">Typische Förderquote</p><p class="text-3xl font-extrabold text-blue-600">30–50%</p></div>
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-sm text-gray-700">Bearbeitungszeit</p><p class="text-3xl font-extrabold text-blue-600">4–10 Wochen</p></div>
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-sm text-gray-700">Geeignet für</p><p class="text-3xl font-extrabold text-blue-600">KMU & Startups</p></div>
    </div>
    <br>
    <div class="rounded-2xl border border-blue-200 bg-blue-50 p-5">
      <p class="font-semibold text-blue-800">Förder‑Tipp</p>
      <p class="text-blue-900/90 text-sm mt-1">Planen Sie Meilensteine (z. B. Konzept → MVP → Launch) – das erhöht die Nachvollziehbarkeit und verbessert die Chancen. Beispielhafte Leistungsbausteine finden Sie unter <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign & Entwicklung</a>.</p>
    </div>
    <br>
    <h3 id="sec-ablauf"><strong>Der Weg zur Förderung – 5 Schritte</strong></h3>
    <ol class="list-decimal pl-5 space-y-2">
      <li><strong>Bedarf klären:</strong> Ziele, Zielgruppen, Anforderungen, KPIs. Inspiration: <a href="/blog/was-ist-webdesign" class="underline">Was ist Webdesign?</a></li>
      <li><strong>Kostenschätzung erstellen:</strong> Module, Zeitplan, Angebote. Richtwerte: <a href="/website-kosten" class="underline">Website‑Kosten</a>.</li>
      <li><strong>Programm auswählen:</strong> Regional, bundesweit oder branchenbezogen – siehe Beispiele unten.</li>
      <li><strong>Antrag einreichen:</strong> Projektbeschreibung, Angebote, Firmenunterlagen, Finanzplan.</li>
      <li><strong>Umsetzung & Nachweis:</strong> Milestones, Rechnungen, Leistungsberichte. Dazu beraten wir gerne – <a href="/kontakt" class="underline">Kontakt</a>.</li>
    </ol>
  `,
  contentAfterImg: `
    <h2 id="sec-foerdermodelle"><strong>Welche Fördermodelle passen zu Ihnen?</strong></h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="rounded-2xl border border-gray-200 p-5 bg-white">
        <p class="text-xs font-semibold text-blue-700 uppercase tracking-wide">KMU‑Programm</p>
        <h3 class="text-lg font-semibold mt-1">Digitalisierung Beratung + Umsetzung</h3>
        <p class="text-sm text-gray-700 mt-2">Gefördert werden Analyse, Strategie, UX, Prototyping und die technische Umsetzung von Web & E‑Commerce.</p>
        <ul class="mt-2 text-sm text-gray-700 space-y-1">
          <li>Förderquote: 30–50%</li>
          <li>Max. Zuschuss: abhängig von Modul</li>
          <li>Einreichung: laufend, Fristen beachten</li>
        </ul>
      </div>
      <div class="rounded-2xl border border-gray-200 p-5 bg-white">
        <p class="text-xs font-semibold text-blue-700 uppercase tracking-wide">E‑Commerce</p>
        <h3 class="text-lg font-semibold mt-1">Online‑Shop & Marktplätze</h3>
        <p class="text-sm text-gray-700 mt-2">Aufbau oder Ausbau eines Shops, Payment, Schnittstellen, PIM, Automatisierung, Performance & SEO.</p>
        <ul class="mt-2 text-sm text-gray-700 space-y-1">
          <li>Förderquote: 20–40%</li>
          <li>Besonders relevant: Core Web Vitals, Accessibility</li>
          <li>Partnerleistungen nachweisbar darstellen</li>
        </ul>
      </div>
      <div class="rounded-2xl border border-gray-200 p-5 bg-white">
        <p class="text-xs font-semibold text-blue-700 uppercase tracking-wide">Innovation</p>
        <h3 class="text-lg font-semibold mt-1">Prototypen & neue Features</h3>
        <p class="text-sm text-gray-700 mt-2">Förderbar sind Prototypen, MVPs und Pilotprojekte – ideal bei neuen digitalen Services und Workflows.</p>
        <ul class="mt-2 text-sm text-gray-700 space-y-1">
          <li>Förderquote: projektabhängig</li>
          <li>Starker Fokus auf Nutzen & Neuheit</li>
          <li>Meilensteine klar definieren</li>
        </ul>
      </div>
    </div>
    <br>
    <h3 id="sec-checkliste"><strong>Checkliste: Bin ich förderfähig?</strong></h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <label class="flex items-start gap-3 rounded-xl border border-gray-200 p-4 bg-white"><input type="checkbox" checked disabled class="mt-1" /><span><strong>KMU/Startup in Österreich</strong><br/><span class="text-sm text-gray-700">Sitz oder Betriebsstätte in AT</span></span></label>
      <label class="flex items-start gap-3 rounded-xl border border-gray-200 p-4 bg-white"><input type="checkbox" checked disabled class="mt-1" /><span><strong>Digitales Vorhaben</strong><br/><span class="text-sm text-gray-700">Website, Shop, Prozessdigitalisierung, Automatisierung, SEO/Performance</span></span></label>
      <label class="flex items-start gap-3 rounded-xl border border-gray-200 p-4 bg-white"><input type="checkbox" checked disabled class="mt-1" /><span><strong>Kein Projektstart vor Zusage</strong><br/><span class="text-sm text-gray-700">Beauftragung erst nach Bewilligung</span></span></label>
      <label class="flex items-start gap-3 rounded-xl border border-gray-200 p-4 bg-white"><input type="checkbox" checked disabled class="mt-1" /><span><strong>Finanzielle Tragfähigkeit</strong><br/><span class="text-sm text-gray-700">Co‑Finanzierung gesichert</span></span></label>
    </div>
    <br>
    <div class="rounded-2xl border border-blue-200 bg-blue-50 p-5">
      <p class="font-semibold text-blue-800">Interner Link‑Hub</p>
      <p class="text-blue-900/90 text-sm mt-1">Mehr Tiefe zum Thema: <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign & Entwicklung</a>, <a href="/website-kosten" class="underline">Website‑Kosten</a>, <a href="/blog/wie-seo-deinen-onlineshop-voranbringen-kann" class="underline">SEO für Onlineshops</a>, <a href="/referenzen" class="underline">Referenzen</a>.</p>
    </div>
    <br>
    <h2 id="sec-faq"><strong>Häufige Fragen zur Förderung</strong></h2>
    <p>Die wichtigsten Punkte bündeln wir im FAQ – und beraten bei Bedarf persönlich. <a href="/kontakt" class="underline">Jetzt Termin vereinbaren</a>.</p>
  `,
  faqs: [
    {
      question: "Kann ich eine Website oder einen Onlineshop fördern lassen?",
      answer:
        "Ja, häufig sind Konzeption, UX/UI, technische Umsetzung, Content, Performance‑Optimierung und SEO förderfähig – abhängig vom Programm.",
    },
    {
      question: "Darf ich vor der Förderzusage starten?",
      answer:
        "In der Regel nein. Angebote können eingeholt werden, die Beauftragung erfolgt erst nach Bewilligung. Details stehen in den jeweiligen Richtlinien.",
    },
    {
      question: "Wie lange dauert die Abwicklung?",
      answer:
        "Je nach Programm 4–10 Wochen bis zur Entscheidung, danach projektabhängig. Planen Sie ausreichend Puffer ein.",
    },
  ],
  metaTitle:
    "Profitieren Sie von Österreichs Digitalisierungsförderungen | Blog",
  metaDescription:
    "Förderprogramme für KMU & Startups in Österreich: Ablauf, Checkliste und Tipps – inkl. interner Links zu Leistungen & Kosten.",
};

export default function FoerderungenAT() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-einstieg", title: "Einstieg & Überblick" },
    { id: "sec-ablauf", title: "Ablauf in 5 Schritten" },
    { id: "sec-foerdermodelle", title: "Fördermodelle" },
    { id: "sec-checkliste", title: "Checkliste" },
    { id: "sec-faq", title: "FAQ" },
  ];
  const tags = [
    "Digitalisierung",
    "Förderungen",
    "KMU",
    "E‑Commerce",
    "Webdesign",
  ];

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/profitieren-sie-von-sterreichs-digitalisierungsfrderungen/`}
        />
      </Head>

      {/* Hero */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              Förderung & Digitalisierung
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Profitieren Sie von Österreichs <span className="text-blue-600">Digitalisierungsförderungen</span>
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

            {/* Timeline / Prozess */}
            <section id="sec-timeline" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Projektablauf anschaulich erklärt</h2>
              <div className="mt-4 grid md:grid-cols-4 gap-4">
                {["Kickoff", "Konzept", "Umsetzung", "Nachweis"].map((step, i) => (
                  <div key={step} className="relative rounded-xl border p-4">
                    <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">{i+1}</div>
                    <p className="font-semibold">{step}</p>
                    <p className="text-sm text-gray-700 mt-1">Kurz, messbar, nachvollziehbar – so werden Förderstellen überzeugt.</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Vergleich / Module */}
            <section className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <h2 className="text-2xl font-semibold">Typische Projektmodule</h2>
              <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border p-4"><span className="font-semibold">UX & Prototyping</span><br/>Research, Wireframes, Usability‑Tests</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">Webentwicklung</span><br/>CMS/Headless, Performance, Accessibility</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">E‑Commerce</span><br/>Checkout, Payment, Schnittstellen</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">SEO & Content</span><br/>Informationsarchitektur, Onpage, Inhalte</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">Automatisierung</span><br/>Workflows, Integrationen, Datenflüsse</div>
                <div className="rounded-xl border p-4"><span className="font-semibold">Analytics</span><br/>Events, Dashboards, KPIs</div>
              </div>
              <p className="mt-3 text-gray-700">Mehr dazu in unseren <a href="/webdesign-und-entwicklungsdienste" className="underline">Leistungen</a> und im Blogbeitrag <a href="/blog/wie-grafikdesign-die-benutzererfahrung-verbessert" className="underline">Grafikdesign & UX</a>.</p>
            </section>

            {/* Text after image */}
            <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} />

            {/* FAQ Accordion */}
            {blog.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-3xl font-medium">FAQ: Digitalisierungsförderungen in Österreich</h2>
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
                    Sie möchten Ihr Vorhaben fördern lassen?
                  </h3>
                  <Link
                    href="/kontakt"
                    className="mt-4 md:mt-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition"
                  >
                    Kostenlose Erstberatung buchen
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

