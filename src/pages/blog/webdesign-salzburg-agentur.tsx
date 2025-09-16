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
  title: "WEBDESIGN SALZBURG",
  excerpt: `<p ><strong>Warum Webdesign in Salzburg ein echter Game-Changer ist</strong>
  <span style="font-weight: 300; font-size: 20px;">
Salzburg ist nicht nur Mozartstadt und Touristenmagnet, sondern auch ein florierender Wirtschaftsstandort mit zahlreichen kleinen und mittelständischen Unternehmen. In einer Welt, in der über 90 % der Kundensuchen online beginnen, ist ein professioneller Webauftritt kein Extra, sondern eine Grundvoraussetzung.</span></p>`,
  date: "2025-08-18:31:10.000Z",
  readingTime: "3 Min",
  images: ["/assets/images/blog-22.png", "/assets/images/blog-222.png"],
  contentBeforeImg: `
   <h2
    style="
      color: #000;
      font-family: 'Poppins', sans-serif;
      font-size: 20px;
      font-style: normal;
      font-weight: 400;
    "
  >
    <strong>Was macht gutes Webdesign in Salzburg aus?</strong>
  </h2>
  <p
    style="
      color: #000;
      font-family: 'Poppins', sans-serif;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 180%;
      margin: 0;
    "
  >
   Benutzerfreundlichkeit: Eine klare Struktur hilft Nutzern, sich intuitiv zurechtzufinden.
Responsives Design: Die Seite muss auf allen Geräten (Smartphone, Tablet, Desktop) optimal funktionieren.
Schnelle Ladezeiten: Niemand wartet gerne – auch Google nicht.
Klarer Call-to-Action: Was soll der Besucher tun? Kontakt aufnehmen, kaufen, abonnieren?
Suchmaschinenoptimierung (SEO): Nur sichtbare Seiten bringen Ergebnisse.
  </p>
   
 
<br>
    <h2><strong>Wie funktioniert gutes Webdesign technisch?</strong></h2>
    <p>Hinter einem professionellen Webauftritt steckt mehr als nur Design:HTML/CSS: Struktur und Stil einer Seite werden hier definiert.
CMS (Content-Management-Systeme) wie WordPress oder Webflow erleichtern die Pflege.
Hosting & Servergeschwindigkeit: Beeinflussen direkt die Ladezeit und SEO.
Sicherheitsaspekte: SSL-Zertifikate und DSGVO-konformes Tracking sind Pflicht.</p>
  
   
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
      “Wenn Sie denken, gutes Design sei teuer, dann sollten Sie sich einmal die Kosten von schlechtem Design ansehen.”
    </blockquote>
    <footer class="text-sm text-gray-700 mb-8">Ralf Speth</footer>
    <hr />
     <br>
       <h2
    style="
      color: #000;
      font-family: 'Poppins', sans-serif;
      font-size: 20px;
      font-style: normal;
      font-weight: 400;
    "
  ><strong>Welche Salzburger Unternehmen profitieren besonders von professionellem Webdesign?</strong></h2>
    
    <br>
    <ul>
      <li><strong>Hotels & Pensionen:</strong> Buchungsformular, Bildergalerien, Mehrsprachigkeit.</li>
      <li><strong>Beauty & Friseure:</strong>  Preisliste, Services, Google-Bewertungen</li>
      <li><strong>Ärzte & Therapeuten:</strong>DSGVO, Seriosität, Terminvereinbarung</li>
           <li><strong>Handwerk & Service:</strong>Schnelle Ladezeit, CTA-Buttons, mobile UX</li>
                <li><strong>Online-Shops :</strong>System, Zahlungsmethoden, SEO-Produkte</li
   
    </ul>
       <br>
      <p>Wenn Sie auch Kunden außerhalb Salzburg erreichen wollen, lesen Sie unseren Beitrag zu <a href="https://www.web-austria.at/blog/webdesign-oesterreich/ " style="text-decoration:underline;">Webdesign Österreich</a> mit Tipps für alle Bundesländer.</p>
      </br>
      <br>
      <h2
    style="
      color: #000;
      font-family: 'Poppins', sans-serif;
      font-size: 20px;
      font-style: normal;
      font-weight: 400;
    "
  ><strong>Individuelle Webdesign-Pakete mit Fokus auf lokales SEO und Mehrsprachigkeit</strong></h2><br>
   <p>Wir bieten hochwertige Webdesign-Pakete, zugeschnitten auf die unterschiedlichen Bedürfnisse von Unternehmen – auf Wunsch auch mehrsprachig (z. B. Ungarisch, Slowakisch usw.).
<br></br>
Regionale Ausrichtung:
Lokales SEO ist entscheidend, insbesondere für Wien, Graz, Linz und andere Städte in Österreich.
<br></br>
Transparente Preisgestaltung:
Die Kosten richten sich nach Umfang und Designanspruch, den gewünschten Integrationen (z. B. Buchungssysteme, Zahlungsanbieter) sowie optionalen Services wie professionelle Texte, Fotografie oder Mehrsprachigkeit.</p>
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
      quote_text: "Häufige Fragen",
      author: " In der Regel 2–4 Wochen",
    },
  ],
  faqs: [
    {
      question: "Wie lange dauert die Erstellung einer Website?",
      answer: " In der Regel 2–4 Wochen",
    },
    {
      question: "Ist SEO inklusive?",
      answer: "Ja, Onpage-Optimierung ist standardmäßig dabei ",
    },
    {
      question: "Redesign möglich?",
      answer: "Klar, wir überarbeiten bestehende Seiten komplett",
    },
  ],
  metaTitle:
    "Webdesign in Salzburg – Grundlagen, Trends und regionale Besonderheiten",
  metaDescription:
    "Was macht gutes Webdesign in Salzburg aus? Ein Blick auf lokale SEO-Faktoren, Mehrsprachigkeit und praxisnahe Tipps für Unternehmen, die online sichtbar werden wollen.",
  content: "",
};

export default function WebdesignOesterreich() {
  // ← initialize to 0 so the first FAQ is open on load
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const toc = [
    { id: "sec-einleitung", title: "Einleitung" },
    { id: "sec-themen", title: "Themen & Beispiele" },
    { id: "sec-faq", title: "FAQ" },
  ];
  const tags = ["Webdesign", "Salzburg", "Lokales SEO", "Mehrsprachig"]; 

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
        <link
          rel="canonical"
          href={`https://www.web-austria.at/blog/webdesign-salzburg-agentur/`}
        />
      </Head>

      {/* Hero im Referenz‑Stil */}
      <Section id="blog-hero" bg="bg-white" padding="py-8 md:py-10" innerClassName="">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              Webdesign Salzburg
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
            {/* Intro & erster Block */}
            <section id="sec-einleitung" className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <div className="prose prose-lg max-w-none text-gray-800" dangerouslySetInnerHTML={{ __html: blog.excerpt }} />
              <div className="mt-6" dangerouslySetInnerHTML={{ __html: blog.contentBeforeImg }} />
            </section>

            {/* Middle image */}
            {blog.images[1] && (
              <section id="sec-themen" className="my-2 rounded-2xl overflow-hidden border border-gray-200 shadow">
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
            <section className="rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-6">
              <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} />
            </section>

            {/* FAQ Accordion */}
            {blog.faqs.length > 0 && (
              <section id="sec-faq" className="space-y-4">
                <h2 className="text-3xl font-medium">Häufige Fragen</h2>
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
                    Jetzt kostenlos beraten lassen – Webdesign, das konvertiert.
                  </h3>
                  <Link
                    href="/kontakt"
                    className="mt-4 md:mt-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white text-gray-900 hover:bg-gray-100 transition"
                  >
                    Kontakt aufnehmen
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
