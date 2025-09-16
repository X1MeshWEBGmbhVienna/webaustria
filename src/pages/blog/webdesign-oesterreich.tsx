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
interface Quote {
  quote_text: string;
  author: string;
}
interface BlogData {
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  images: string[];
  quotes: Quote[];
  contentBeforeImg: string;
  contentAfterImg: string;
  faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
}

const blog: BlogData = {
  title: "Webdesign Österreich",
  excerpt: `<p ><strong>Warum gutes Design für Unternehmen unverzichtbar ist?</strong>
  <span style="font-weight: 300; font-size: 20px;">
 Einleitung Webdesign ist längst nicht mehr nur eine Frage des guten Geschmacks – es ist ein entscheidender Erfolgsfaktor für Unternehmen in Österreich. Egal ob Start-up, KMU oder etabliertes Unternehmen: Wer sichtbar sein, Vertrauen schaffen und online Kunden gewinnen will, braucht eine Website, die nicht nur schön aussieht, sondern auch funktioniert.</span></p>`,
  date: "2025-06-09T08:31:10.000Z",
  readingTime: "3 Min",
  images: ["/assets/images/blog11.png", "/assets/images/blog111.png"],
  contentBeforeImg: `
   <h2
    style="
      color: #000;
      font-family: 'Poppins', sans-serif;
      font-size: 28px;
      font-style: normal;
      font-weight: 400;
    "
  >
    <strong>Was gutes Webdesign ausmacht:</strong>
  </h2>
  <p
    style="
      color: #000;
      font-family: 'Poppins', sans-serif;
      font-size: 28px;
      font-style: normal;
      font-weight: 400;
      line-height: 180%;
      margin: 0;
    "
  >
    Es geht um weit mehr als nur Farben und Layouts – entscheidend sind auch Nutzerführung, Ladezeiten und mobile Optimierung.
  </p>
    <br>
    <ul>
      <li>Benutzerfreundlichkeit: Eine klare Struktur hilft Nutzern, sich intuitiv zurechtzufinden.</li>
      <li>Responsives Design:Die Seite muss auf allen Geräten (Smartphone, Tablet, Desktop) optimal funktionieren.</li>
      <li>Schnelle Ladezeiten: Niemand wartet gerne – auch Google nicht.</li>
      <li>Klarer Call-to-Action: Was soll der Besucher tun? Kontakt aufnehmen, kaufen, abonnieren?</li>
      <li>Suchmaschinenoptimierung (SEO): Nur sichtbare Seiten bringen Ergebnisse.</li>
    </ul>
<br>
    <h2><strong>Wie funktioniert gutes Webdesign technisch?</strong></h2>
    <p>Hinter einem professionellen Webauftritt steckt mehr als nur Design:</p>
    <br>
    <ul>
      <li>HTML/CSS: Struktur und Stil einer Seite werden hier definiert.</li>
      <li>CMS (Content-Management-Systeme): wie WordPress oder Webflow erleichtern die Pflege.</li>
      <li>Hosting & Servergeschwindigkeit: Beeinflussen direkt die Ladezeit und SEO.</li>
      <li>Sicherheitsaspekte: SSL-Zertifikate und DSGVO-konformes Tracking sind Pflicht.</li>
    </ul>
    <br>
    <hr />
    <br>
    <blockquote class="text-2xl font-bold"  style="
font-family: Poppins;
font-size: 48px;
font-style: normal;
font-weight: 600;
line-height: 120%;
    ">
      “Auf ein Design gibt es drei<br> Reaktionen: Ja, Nein und<br> WOW! Und genau auf<br> WOW sollte man hinarbeiten.”
    </blockquote>
    <footer class="text-sm text-gray-700 mb-8">— Milton Glaser</footer>
    <hr />
     <br>
     <h2><strong>Webdesign in Österreich:</strong></h2>
    <p>Lokale Besonderheiten: Unternehmen in Österreich stehen vor spezifischen Herausforderungen:</p>
    <br>
    <ul>
      <li><strong>DSGVO-Konformität:</strong> Datenschutz ist Pflicht, nicht optional.</li>
      <li><strong>Mehrsprachigkeit:</strong> Viele Websites bieten Inhalte auf Deutsch und Englisch (manchmal auch Ungarisch, Slowakisch, etc.).</li>
      <li><strong>Regionale Ausrichtung:</strong> Lokales SEO für Wien, Graz, Linz & Co. ist entscheidend.</li>
      <br>
    </ul>
    <h2><strong>Webdesign-Trends 2025 in Österreich:</strong></h2>
    <ul>
      <li><strong>Dark Mode:</strong> Der dunkle Modus erfreut sich immer größerer Beliebtheit – nicht nur aus ästhetischen Gründen, sondern auch, weil er die Augen bei längerer Nutzung schont. Besonders bei mobilen Geräten wird Dark Mode zunehmend als Standard erwartet.</li>
      <li><strong>Micro-Interactions:</strong> Kleine Animationen, wie Hover-Effekte oder Lade-Indikatoren, machen die Website lebendig. Sie geben dem Nutzer Feedback, lenken die Aufmerksamkeit gezielt und verbessern das Erlebnis ohne zu überfordern.</li>
      <li><strong>Barrierefreiheit:</strong> Websites sollen für alle Menschen zugänglich sein – auch für jene mit Einschränkungen. Dazu gehören kontrastreiche Farben, Bildschirmleser-Kompatibilität und einfache Navigation. In Österreich wird Barrierefreiheit auch rechtlich zunehmend gefordert.</li>
      <li><strong>Storytelling durch Scrolling:</strong> Moderne Websites erzählen Geschichten. Inhalte werden beim Scrollen nach und nach enthüllt, oft mit Hilfe von Parallax-Effekten oder animierten Übergängen. Das steigert die Verweildauer und das emotionale Erlebnis.</li>
    </ul>
  `,
  contentAfterImg: `
    <h2 style="color: #000;
font-family: Poppins;
font-size: 28px;
font-style: normal;
font-weight: 700;
line-height: 180%;">
      <strong>Häufige Fehler, die vermieden werden sollten:</strong>
    </h2>
    <ul>
      <li>Veraltetes oder nicht responsives Design</li>
      <li>Fehlende klare Navigation</li>
      <li>Zu viel Text, zu wenig Struktur</li>
      <li>Keine Kontaktmöglichkeiten sichtbar</li>
      <li>Kein Vertrauen durch Siegel, Testimonials oder Portfolio</li>
    </ul>
  `,
  quotes: [
    {
      quote_text: "Auf ein Design gibt es drei Reaktionen: Ja, Nein und WOW!",
      author: "Milton Glaser",
    },
  ],
  faqs: [
    {
      question: "Professionelle SEO-Optimierung für E-Shops",
      answer:
        "E-Commerce-Shops profitieren erheblich von einer starken Sichtbarkeit in den Suchmaschinenergebnissen. Als unverzichtbarer Vertriebskanal – neben Social-Media-Plattformen – trägt SEO entscheidend zum Umsatzwachstum bei. Für Unternehmen, die nicht in bezahlte Anzeigen investieren möchten oder sich einen Vorsprung vor der Konkurrenz sichern wollen, ist professionelle Suchmaschinenoptimierung essenziell.",
    },
    {
      question: "Lokale SEO-Lösungen für regionale Unternehmen",
      answer: "In der Regel 4–6 Wochen vom Kickoff bis zur Live-Schaltung.",
    },
    {
      question: "SEO für Großunternehmen",
      answer:
        "Webdesign kümmert sich um Aussehen und Struktur, während Webentwicklung die technische Umsetzung (z. B. Programmierung) übernimmt.",
    },
  ],
  metaTitle:
    "Webdesign Österreich – Tipps & Strategien für starke Unternehmensseiten",
  metaDescription:
    "Entdecke, worauf es beim Webdesign in Österreich ankommt. Vermeide Fehler, optimiere deine Seite & stärke deinen Online-Auftritt.",
  content: "",
};

export default function WebdesignOesterreich() {
  // ← initialize to 0 so the first FAQ is open on load
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-einleitung", title: "Einleitung" },
    { id: "sec-technik", title: "Technik & Umsetzung" },
    { id: "sec-fazit", title: "Fazit" },
  ];
  const tags = ["Webdesign", "UX", "Performance", "SEO", "Österreich"]; 

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/webdesign-oesterreich/`}
        />
      </Head>

      {/* Hero im Referenz‑Stil */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              Webdesign
            </span>
            <span className="inline-flex items-center gap-1 text-[12px] text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded-full">
              <Clock size={14} /> {blog.readingTime} Lesezeit
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            {blog.title}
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


      {/* Content + Sidebar im Referenz‑Stil */}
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

          {/* Main Article */}
          <article className="md:w-3/4 space-y-12 prose prose-lg max-w-none text-gray-800">
            {/* Intro */}
            <section id="sec-einleitung" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="prose prose-lg max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: blog.excerpt }} />
              <div className="mt-6" dangerouslySetInnerHTML={{ __html: blog.contentBeforeImg }} />
            </section>

            {/* Middle image */}
            {blog.images[1] && (
              <section id="sec-technik" className="my-2 rounded-2xl overflow-hidden border border-gray-200 shadow">
                <Image
                  src={blog.images[1]}
                  alt="Illustration"
                  width={1200}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </section>
            )}

            {/* Text after image */}
            <section id="sec-fazit" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} />
            </section>

            {/* FAQ Accordion */}
            {blog.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-3xl font-medium">Häufig gestellte Fragen zum Webdesign in Österreich</h2>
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
                    Möchtest du Webdesign und UX messbar verbessern?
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
