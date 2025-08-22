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
  title: "WEBDESIGN SALZBurg",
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
            <span className="text-sm">18 August 2025</span>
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
                <span className="text-sm">18 August 2025</span>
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
                  Häufige Fragen <br />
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
              <p className="font-poppins text-[16px] text-black border-l-4 border-cta-border pl-4">
                Jetzt kostenlos beraten lassen: Kontaktformular oder direkt
                anrufen: +43 676 6559798<br></br> Wir analysieren Ihre Branche,
                Zielgruppe und Ihre Ziele – und liefern ein Webdesign, das
                konvertiert.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
