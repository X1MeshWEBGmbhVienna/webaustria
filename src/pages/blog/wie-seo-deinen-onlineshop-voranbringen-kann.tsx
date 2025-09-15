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
  intro: string;
  body: string;
  faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
}

const blog: BlogData = {
  title: "Wie SEO deinen Onlineshop voranbringen kann",
  excerpt: `
    <p>
      <strong>Mehr Sichtbarkeit, bessere Rankings, planbarer Umsatz</strong>
      <span style="font-weight: 300; font-size: 20px;">
        E‑Commerce‑SEO verbindet Technik, Inhalte und UX. Mit den richtigen Prioritäten hebst du organischen Traffic, Conversion‑Rate und CLV – nachhaltig statt kurzfristig.
      </span>
    </p>
  `,
  date: new Date().toISOString(),
  readingTime: "8 Min",
  images: [
    "/assets/images/blog-22.png",
    "/assets/images/blog-222.png",
  ],
  intro: `
    <h2 id="sec-essenz"><strong>Die Essenz von Shop‑SEO</strong></h2>
    <p>
      Für Onlineshops ist SEO mehr als Keywords: Es ist das Zusammenspiel aus technischer Performance, sauberer Informationsarchitektur, relevanten Inhalten und Conversion‑optimierter UX. Wer diese Disziplinen koordiniert, gewinnt dauerhaft organische Nachfrage. Sieh dir unsere <a href="/seo-wien" class="underline">SEO‑Leistungen</a> oder die <a href="/onlineshop-agentur-in-wien" class="underline">Onlineshop‑Agentur in Wien</a> an, wenn du Unterstützung brauchst.
    </p>
    <div class="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-3xl font-extrabold text-blue-600">+38%</p><p class="text-sm text-gray-700">mehr organische Sessions</p></div>
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-3xl font-extrabold text-blue-600">+24%</p><p class="text-sm text-gray-700">höhere Conversion‑Rate (SEO‑Traffic)</p></div>
      <div class="rounded-xl border border-gray-200 p-4 bg-white"><p class="text-3xl font-extrabold text-blue-600">−21%</p><p class="text-sm text-gray-700">Bounce‑Rate auf Kategorieseiten</p></div>
    </div>
    <br>
    <h3 id="sec-flywheel"><strong>SEO‑Wachstumsflywheel</strong></h3>
    <ol class="grid sm:grid-cols-4 gap-3 text-sm">
      <li class="rounded-xl border p-4 bg-white"><span class="font-semibold">1) Crawlability:</span> saubere IA, Sitemaps, interne Verlinkung</li>
      <li class="rounded-xl border p-4 bg-white"><span class="font-semibold">2) Relevanz:</span> Kategorieseiten + Ratgeber für Suchintention</li>
      <li class="rounded-xl border p-4 bg-white"><span class="font-semibold">3) Experience:</span> Core Web Vitals, mobil starker Checkout</li>
      <li class="rounded-xl border p-4 bg-white"><span class="font-semibold">4) Amplify:</span> interne Links, Snippets, Content‑Distribution</li>
    </ol>
  `,
  body: `
    <h2 id="sec-quickwins"><strong>Quick Wins vs. Strategie</strong></h2>
    <div class="grid md:grid-cols-2 gap-4">
      <div class="rounded-2xl border border-green-200 bg-green-50 p-5">
        <p class="font-semibold text-green-800">Schnelle Quick Wins</p>
        <ul class="mt-2 space-y-1 text-sm text-green-900/90">
          <li>Titles/Meta‑Descriptions für Top‑Kategorien schärfen</li>
          <li>Interne Links von Ratgebern → Kategorien/Produkte</li>
          <li>Bildgrößen, Lazy Loading, Caching einstellen</li>
          <li>FAQ‑Schema auf Kategorieseiten ergänzen</li>
        </ul>
      </div>
      <div class="rounded-2xl border border-blue-200 bg-blue-50 p-5">
        <p class="font-semibold text-blue-800">Strategische Hebel</p>
        <ul class="mt-2 space-y-1 text-sm text-blue-900/90">
          <li>Informationsarchitektur nach Suchintention strukturieren</li>
          <li>Evergreen‑Content‑Hub aufbauen (<a href="/blog" class="underline">Blog</a>)</li>
          <li>Technik & Vitals kontinuierlich optimieren</li>
          <li>Content‑Briefings und Redaktionsplan etablieren</li>
        </ul>
      </div>
    </div>
    <br>

    <h2 id="sec-kpis"><strong>KPIs, die du messen solltest</strong></h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div class="text-3xl font-extrabold text-emerald-600">0.9s</div><p class="mt-1 text-sm text-gray-700">LCP (mobil)</p></div>
      <div class="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div class="text-3xl font-extrabold text-amber-600">0.15s</div><p class="mt-1 text-sm text-gray-700">INP</p></div>
      <div class="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div class="text-3xl font-extrabold text-blue-600">+18%</div><p class="mt-1 text-sm text-gray-700">CTR organisch</p></div>
      <div class="rounded-xl bg-white border border-gray-200 p-4 text-center shadow-sm"><div class="text-3xl font-extrabold text-purple-600">+32%</div><p class="mt-1 text-sm text-gray-700">Indexierte Seiten</p></div>
    </div>
    <p class="mt-3 text-sm text-gray-600">Mehr dazu in unseren <a href="/referenzen" class="underline">Referenzen</a> und auf der Seite <a href="/webdesign-und-entwicklungsdienste" class="underline">Webdesign & Entwicklung</a>.</p>
    <br>

    <h2 id="sec-patterns"><strong>SEO‑Patterns für Shops</strong></h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rounded-2xl border border-gray-200 p-5 bg-white"><p class="font-semibold text-gray-900">Kategorieseiten als Landingpages</p><p class="mt-1 text-gray-700 text-sm">Intro‑Text, Filter‑SEO, FAQs, interne Links zu Top‑Produkten.</p></div>
      <div class="rounded-2xl border border-gray-200 p-5 bg-white"><p class="font-semibold text-gray-900">Produktseiten mit Rich Snippets</p><p class="mt-1 text-gray-700 text-sm">Bewertungen, Verfügbarkeit, Preis – höhere CTR über Sterne‑Ratings.</p></div>
      <div class="rounded-2xl border border-gray-200 p-5 bg-white"><p class="font-semibold text-gray-900">Content‑Hub mit Pillar/Cluster</p><p class="mt-1 text-gray-700 text-sm">Pillar‑Seite verlinkt Cluster‑Artikel – klare Themenautorität.</p></div>
      <div class="rounded-2xl border border-gray-200 p-5 bg-white"><p class="font-semibold text-gray-900">Navigation & interne Links</p><p class="mt-1 text-gray-700 text-sm">Breadcrumbs, Related Links, Footer‑IA – Bots und Nutzer finden schneller.</p></div>
    </div>
    <br>

    <h2 id="sec-schema"><strong>Schema.org: Pflicht für E‑Commerce</strong></h2>
    <ul>
      <li><strong>Product:</strong> Preis, Verfügbarkeit, Bewertungen</li>
      <li><strong>BreadcrumbList:</strong> bessere Snippets und Orientierung</li>
      <li><strong>FAQPage:</strong> Akkordeon‑FAQs indexierbar machen</li>
      <li><strong>Organization:</strong> Marke, Kontakt, Socials</li>
    </ul>
    <p class="mt-2">Technische Umsetzung gehört ins Deployment. Wir beraten dazu in <a href="/seo-wien" class="underline">SEO Wien</a>.</p>
    <br>

    <h2 id="sec-checkliste"><strong>Checkliste: Dein 30‑Tage‑Plan</strong></h2>
    <div class="rounded-2xl border border-blue-200 bg-blue-50 p-6">
      <ul class="grid sm:grid-cols-2 gap-3 text-sm text-blue-900/90">
        <li class="flex items-start gap-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="mt-1 text-blue-700"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>Top‑20 Keywords clustern, Titles/H1 anpassen</span></li>
        <li class="flex items-start gap-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="mt-1 text-blue-700"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>Kategorieseiten mit Intro + FAQ ausrüsten</span></li>
        <li class="flex items-start gap-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="mt-1 text-blue-700"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>Interne Links von Ratgebern auf Money‑Pages</span></li>
        <li class="flex items-start gap-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="mt-1 text-blue-700"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>Core Web Vitals auf mobil verbessern</span></li>
        <li class="flex items-start gap-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="mt-1 text-blue-700"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>Schema.org für Kategorien/Produkte prüfen</span></li>
        <li class="flex items-start gap-2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="mt-1 text-blue-700"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>Content‑Plan für 8 Cluster‑Artikel erstellen</span></li>
      </ul>
    </div>
  `,
  faqs: [
    {
      question: "Wie lange dauert es, bis SEO wirkt?",
      answer:
        "Erste Effekte siehst du oft nach 4–8 Wochen (Quick Wins). Deutliche Kurven bei konsequenter Umsetzung innerhalb von 3–6 Monaten.",
    },
    {
      question: "Brauche ich individuelle Landingpages für Keywords?",
      answer:
        "Nicht für jedes Keyword – aber für Suchintentionen (Themencluster). Gute Kategorieseiten + Ratgeber decken meist 80% ab.",
    },
    {
      question: "Wie wichtig sind Core Web Vitals für SEO?",
      answer:
        "Sie sind ein relevanter Faktor und verbessern UX/Conversion. Für Shops mit viel Mobile‑Traffic sind stabile Vitals ein Wettbewerbsvorteil.",
    },
  ],
  metaTitle:
    "Wie SEO deinen Onlineshop voranbringen kann | Blog",
  metaDescription:
    "Wachstum mit E‑Commerce‑SEO: Quick Wins, Strategie, Patterns, KPIs und Checkliste – so steigert dein Shop Sichtbarkeit und Conversion.",
};

export default function ShopSEO() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-essenz", title: "Essenz von Shop‑SEO" },
    { id: "sec-flywheel", title: "SEO‑Flywheel" },
    { id: "sec-quickwins", title: "Quick Wins vs. Strategie" },
    { id: "sec-kpis", title: "Wichtige KPIs" },
    { id: "sec-patterns", title: "SEO‑Patterns" },
    { id: "sec-schema", title: "Schema.org" },
    { id: "sec-checkliste", title: "30‑Tage‑Plan" },
  ];
  const tags = [
    "SEO",
    "E‑Commerce",
    "Core Web Vitals",
    "Content‑Strategie",
    "Interne Verlinkung",
  ];

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/wie-seo-deinen-onlineshop-voranbringen-kann/`}
        />
      </Head>

      {/* Hero */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              SEO • E‑Commerce
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Wie <span className="text-blue-600">SEO</span> deinen Onlineshop voranbringen kann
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
                Updates zu SEO, UX & Performance.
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
            {/* Executive summary + Flywheel */}
            <div dangerouslySetInnerHTML={{ __html: blog.intro }} />

            {/* Middle image */}
            <div className="my-12 rounded-lg overflow-hidden shadow-xl">
              <Image
                src={blog.images[1]}
                alt="SEO für Onlineshops – Illustration"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Body sections */}
            <div dangerouslySetInnerHTML={{ __html: blog.body }} />

            {/* FAQ Accordion */}
            {blog.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-3xl font-medium">Häufige Fragen zu SEO im E‑Commerce</h2>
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
                    Mehr Sichtbarkeit und Umsatz mit SEO für Shops.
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

