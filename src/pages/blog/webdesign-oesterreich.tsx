import React, { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Twitter, Youtube } from "lucide-react";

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
  content: string;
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

  return (
    <>
      <Head>
        <title>{blog.metaTitle}</title>
        <meta name="description" content={blog.metaDescription} />
      </Head>

      {/* Hero Section */}
      <section className="bg-white pt-20 px-3 md:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-start">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            {blog.title}
          </h1>
          <div
            className="prose prose-lg max-w-none text-xl text-gray-700"
            dangerouslySetInnerHTML={{ __html: blog.excerpt }}
          />
        </div>
        <div className="max-w-7xl mx-auto mt-4 flex flex-wrap gap-8 text-sm text-gray-600">
          <div>
            <span className="font-semibold">Datum: </span>
            {new Date(blog.date).toLocaleDateString("de-DE", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div>
            <span className="font-semibold">Lesezeit: </span>
            {blog.readingTime}
          </div>
        </div>
        {blog.images[0] && (
          <div className="mt-10 max-w-7xl mx-auto rounded overflow-hidden">
            <Image
              src={blog.images[0]}
              alt={blog.title}
              width={1200}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </section>

      {/* Content + Sidebar */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="hidden md:block md:w-1/3 sticky top-24 self-start px-4">
            <Image
              src="/assets/images/author.svg"
              alt="Autor Web Österreich"
              width={300}
              height={300}
            />
            <hr className="border-gray-200 my-6" />
            <ul className="space-y-6 text-gray-700">
              <li className="flex justify-between">
                <span className="font-semibold  text-sm">Datum</span>
                <span className="text-sm">14 July 2025</span>
              </li>
              <li className="flex justify-between">
                <span className="font-semibold  text-sm">Lesezeit</span>
                <span className="text-sm">{blog.readingTime}</span>
              </li>
              <li className="flex justify-between">
                <span className="font-semibold  text-sm">Teilen</span>
                <div className="flex space-x-4 mt-2">
                  <Instagram size={20} className="hover:text-pink-500" />
                  <Twitter size={20} className="hover:text-blue-400" />
                  <Youtube size={20} className="hover:text-red-600" />
                </div>
              </li>
            </ul>
          </aside>

          {/* Main Article */}
          <article className="md:w-3/5 space-y-12 prose prose-lg max-w-none text-gray-800">
            {/* Text before image */}
            <div dangerouslySetInnerHTML={{ __html: blog.contentBeforeImg }} />

            {/* Middle image */}
            <div className="my-12 rounded-lg overflow-hidden shadow-xl">
              <Image
                src={blog.images[1]}
                alt="Illustration"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Text after image */}
            <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} />

            {/* FAQ Accordion */}
            {blog.faqs.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-3xl font-medium">
                  Häufig gestellte Fragen zum
                  <br />
                  Webdesign in Österreich
                </h2>
                {blog.faqs.map((item, idx) => (
                  <div key={idx}>
                    {openFaqIndex === idx ? (
                      <div
                        className="bg-gray-900 text-white p-6 rounded-lg shadow-md cursor-pointer"
                        onClick={() => setOpenFaqIndex(null)}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">
                            {String(idx + 1).padStart(2, "0")}. {item.question}
                          </span>
                          <span className="text-2xl">−</span>
                        </div>
                        <p>{item.answer}</p>
                      </div>
                    ) : (
                      <button
                        className="w-full text-left py-4 flex justify-between items-center border-b border-gray-200 hover:bg-gray-50"
                        onClick={() => setOpenFaqIndex(idx)}
                      >
                        <span className="font-medium">
                          {String(idx + 1).padStart(2, "0")}. {item.question}
                        </span>
                        <span className="text-2xl">+</span>
                      </button>
                    )}
                  </div>
                ))}
              </section>
            )}

            {/* End CTA */}
            <section>
              <p className="font-poppins text-[18px] text-black mb-6">
                Webdesign ist kein Luxus, sondern Grundlage in einem digitalen
                Markt wie Österreich ist eine starke Website ein Muss. Sie ist
                nicht nur Aushängeschild, sondern aktiver Vertriebs- und
                Kommunikationskanal. Wer hier spart, spart am falschen Ende.
              </p>
              <p className="font-poppins text-[18px] text-black border-l-4 border-cta-border pl-4">
                Erfahre mehr über unsere Leistungen rund um
                <a href="/" className="underline font-medium">
                  {" "}
                  professionelles Webdesign in Österreich
                </a>
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
