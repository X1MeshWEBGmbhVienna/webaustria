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
  // faqs: FAQ[];
  metaTitle: string;
  metaDescription: string;
}

const blog: BlogData = {
  title: "WAS IST WEB\nDESIGN",
  excerpt: `<p ><strong>Einführung in die Grundlagen des Webdesigns</strong><br>
  <span style="font-weight: 300; font-size: 20px;">
 Webdesign ist mehr als nur die visuelle Gestaltung einer Website. Es ist eine Kunst und Wissenschaft, die verschiedene Disziplinen vereint, um eine ansprechende und funktionale Online-Präsenz zu schaffen.</span></p>`,
  date: "2025-06-09T08:31:10.000Z",
  readingTime: "5 Min",
  images: ["/assets/images/blogwas.png", "/assets/images/blog111.png"],
  contentBeforeImg: `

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
    Die Planung, Erstellung und Wartung von Websites sind die Hauptaufgaben im Webdesign. Es umfasst Aspekte wie Grafikdesign, Benutzererfahrung (UX), Schnittstellendesign (UI) und Suchmaschinenoptimierung (SEO). Jedes Element spielt eine entscheidende Rolle, um eine Website zu erstellen, die sowohl ästhetisch ansprechend als auch benutzerfreundlich ist.<br>
Webdesign ist auch ein dynamisches Feld. Es entwickelt sich ständig weiter, um den sich ändernden Technologien und Benutzererwartungen gerecht zu werden. Aktuelle Trends wie minimalistische Layouts, mobile Priorität und interaktive Elemente sind nur einige Beispiele dafür.<br>
In diesem Artikel werden wir die Grundlagen des Webdesigns erkunden. Wir werden uns mit den verschiedenen Elementen des Webdesigns befassen, aktuelle Trends aufzeigen und Inspirationen für Ihr nächstes Projekt liefern. Ob Sie ein Webdesign-Anfänger sind oder Ihr Wissen erweitern möchten, dieser Leitfaden wird Ihnen einen umfassenden Überblick über das Thema bieten.

  </p>
    <br>
    <h2 style="font-size: 20px;"><strong>Was ist Webdesign?</strong></h2><br>
  <p>Webdesign ist der Prozess der Erstellung von Websites. Es umfasst die Struktur, das Layout und die visuelle Gestaltung. Dabei spielen Benutzererfahrung und Interaktivität eine wichtige Rolle.<br>
Ein gut gestaltetes Webdesign sorgt dafür, dass sich Benutzer auf der Website leicht zurechtfinden. Es verbessert das Benutzererlebnis und trägt dazu bei, dass Besucher länger verweilen. Die dabei verwendeten Techniken sind vielseitig und erfordern Geschick und Kreativität.<br>
Webdesign geht über visuelle Gestaltung hinaus. Es umfasst auch technologische Aspekte wie die Optimierung von Ladezeiten und die Anpassung an verschiedene Geräte. Ein erfolgreiches Design muss daher ästhetische und technische Anforderungen zugleich erfüllen.<br>
Im Webdesign sind auch Marketingüberlegungen entscheidend. Eine gut gestaltete Website trägt zur Markenbildung bei und verbessert die Conversion-Raten. Webdesigner berücksichtigen daher stets<br> die Zielgruppe und deren Bedürfnisse.
Die ständige Weiterentwicklung des Internets bringt auch neue Herausforderungen. Trends ändern sich, und Webdesigner müssen auf dem Laufenden bleiben, um ihre Fähigkeiten aktuell zu halten. Dies macht das Feld spannend und anspruchsvoll zugleich.
</p>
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
      “Wenn du denkst, Mathe ist schwer, versuch’s mal mit Webdesign.“
    </blockquote>
    <footer class="text-sm text-gray-700 mb-8">Trish Parr</footer>
    <hr />
     <br>
     <h2 style="font-size: 20px; color: #333;"><strong>Die Elemente des Webdesigns</strong></h2><br>
    <p>Webdesign setzt sich aus mehreren Kernelementen zusammen. Jedes Element spielt eine eigene Rolle im Gesamtdesign einer Website.
Zu den wichtigsten Elementen zählen:<br>
<li>Grafikdesign und visuelle Ästhetik</li>
<li>Benutzererfahrung (UX) und Schnittstellendesign (UI)</li>
<li>Suchmaschinenoptimierung (SEO) und Performance</li>
Diese Elemente wirken zusammen, um eine harmonische und <br>funktionale Website zu schaffen. Grafiken und Bilder setzen visuelle<br> Akzente. Sie fördern das Engagement und verdeutlichen Botschaften.
Die Benutzererfahrung fokussiert auf die Interaktion der Nutzer. Ein intuitives UI sorgt für eine reibungslose Navigation und Nutzerfreundlichkeit. Dabei ist es wichtig, alle Details zu berücksichtigen.
SEO ist entscheidend, um die Sichtbarkeit in Suchmaschinen zu erhöhen. Eine schnelle Ladezeit und hohe Performance verbessern das Ranking und die Benutzerzufriedenheit.
Grafikdesign und visuelle Ästhetik<br>
Grafikdesign ist entscheidend für den ersten Eindruck einer Website. Es umfasst Farben, Layouts und Bilder, die zusammen eine visuelle Identität schaffen.
Ein durchdachtes Design lenkt die Aufmerksamkeit auf wesentliche Inhalte. Es fördert die Nutzerbindung durch ansprechende visuelle Elemente.
<br>
<br>
Grafikdesign beeinflusst die gesamte Wahrnehmung der Marke. Ein kohärentes Design unterstützt die Markenbotschaft und erzielt positive Emotionen.
Benutzererfahrung (UX) und Schnittstellendesign (UI)
Benutzererfahrung konzentriert sich auf die Zufriedenheit der Nutzer. Ein gutes UI-Design sorgt für klare und einfache Interaktionen.
Es schafft eine nahtlose Navigation und verbessert die Nutzbarkeit der Website. Hierbei spielen auch psychologische Faktoren eine Rolle.
<br>
<br>
Ein benutzerzentriertes Design unterstützt die Zielsetzungen der Website. Es hilft den Nutzern, schnell die gesuchten Informationen zu finden.
Suchmaschinenoptimierung (SEO) und Performance
Eine effektive SEO-Strategie erhöht die Sichtbarkeit in Suchmaschinen. Ladezeiten und Performance beeinflussen das Nutzerverhalten und das Google-Ranking.
Suchmaschinen bewerten die Geschwindigkeit und Relevanz der Inhalte. Schnelle, gut optimierte Seiten schaffen eine bessere Benutzererfahrung.
SEO-Optimierung umfasst technische Details und Inhalt. Beides trägt dazu bei, dass die Website in den Suchergebnissen höher eingestuft wird.</p>
    <br>
    <br>
       <h2 style="font-size: 20px; color: #333;"><strong>Webdesign Inspiration</strong></h2><br>
 <p>Inspiration im Webdesign findet sich in vielen Bereichen. Kreative Ansätze können durch bestehende Designs oder frische Ideen angeregt werden.
Designer nutzen oft Farbpsychologie, um Stimmungen zu erzeugen. Typografie spielt ebenfalls eine wichtige Rolle, um eine Botschaft zu vermitteln.
<br>
<br>
Bildmaterial und Multimedia erhöhen die Attraktivität. Sie unterstützen die visuelle Erzählweise und die Markenpräsentation.
Farbpsychologie und Typografie
Farben beeinflussen die Wahrnehmung stark. Sie können Emotionen auslösen und die Markenidentität verstärken.
Typografie ist entscheidend für die Lesbarkeit. Sie vermittelt Stil und fördert die Benutzererfahrung.
Bildmaterial und Multimedia-Inhalte
Visuelle Inhalte ziehen sofort die Aufmerksamkeit auf sich. Bilder, Videos und Animationen beleben die Website.
Multimedia hilft, komplexe Informationen verständlich zu machen. Sie bereichern die Benutzererfahrung und das Engagement.
</p>
<br>
<br>
<h2 style="font-size: 20px; color: #333;"><strong>Die Bedeutung von Webdesign für Markenidentität und Conversion</strong></h2><br>
 <p> <a href="/blog/webdesign-oesterreich" style=" text-decoration: underline; S">
    Webdesign Österreich
  </a> ist entscheidend für die Markenbildung. Es formt<br> den ersten Eindruck und beeinflusst die Glaubwürdigkeit.<br>
Ein durchdachtes Design kann die Conversion-Raten steigern. <br>Es lenkt die Nutzer in Richtung gewünschter Aktionen.<br>
Konsistentes Branding erhöht die Wiedererkennung. Webdesign spielt <br>eine Schlüsselrolle bei der Schaffung einer starken Markenidentität.
</p>
<br>
<br>
<h2 style="font-size: 20px; color: #333;"><strong>Fazit und nächste Schritte im Webdesign</strong></h2><br>
 <p>Zusammengefasst ist Webdesign ein komplexes und dynamisches Feld.<br> Es erfordert sowohl kreativen als auch technischen Sachverstand.<br> Eine starke Webpräsenz ist für den Erfolg heute unerlässlich.<br>
Um weiterzukommen, sollten Sie mit den aktuellen Trends vertraut bleiben <br>und regelmäßig Weiterbildungen besuchen. Experimentieren Sie mit neuen<br> Technologien und Tools, um Ihr Design kontinuierlich zu verbessern.
</p>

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
  // faqs: [
  //   {
  //     question: "Professionelle SEO-Optimierung für E-Shops",
  //     answer:
  //       "E-Commerce-Shops profitieren erheblich von einer starken Sichtbarkeit in den Suchmaschinenergebnissen. Als unverzichtbarer Vertriebskanal – neben Social-Media-Plattformen – trägt SEO entscheidend zum Umsatzwachstum bei. Für Unternehmen, die nicht in bezahlte Anzeigen investieren möchten oder sich einen Vorsprung vor der Konkurrenz sichern wollen, ist professionelle Suchmaschinenoptimierung essenziell.",
  //   },
  //   {
  //     question: "Lokale SEO-Lösungen für regionale Unternehmen",
  //     answer: "In der Regel 4–6 Wochen vom Kickoff bis zur Live-Schaltung.",
  //   },
  //   {
  //     question: "SEO für Großunternehmen",
  //     answer:
  //       "Webdesign kümmert sich um Aussehen und Struktur, während Webentwicklung die technische Umsetzung (z. B. Programmierung) übernimmt.",
  //   },
  // ],
  metaTitle: " Was ist Webdesign? Definition, Funktionen & Beispiele",
  metaDescription:
    "Erfahre, was Webdesign ist, welche Elemente dazu gehören und warum gutes Design entscheidend für den Erfolg einer Website ist. Jetzt Grundlagen verstehen.",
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
            WAS IST WEB
            <br />
            DESIGN
          </h1>
          <div
            className="prose prose-lg max-w-none text-xl text-gray-700"
            dangerouslySetInnerHTML={{ __html: blog.excerpt }}
          />
        </div>
        <div className="max-w-7xl mx-auto mt-4 flex flex-wrap gap-8 text-sm text-gray-600">
          <div>
            <span className="font-semibold">Datum: </span>
            <span className="text-sm">25 Juli 2025</span>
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
                <span className="text-sm">25 Juli 2025</span>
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

          <article className="md:w-3/5 space-y-12 prose prose-lg max-w-none text-gray-800">
            <div dangerouslySetInnerHTML={{ __html: blog.contentBeforeImg }} />

            {/* <div className="my-12 rounded-lg overflow-hidden shadow-xl">
              <Image
                src={blog.images[1]}
                alt="Illustration"
                width={1200}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div> */}

            {/* <div dangerouslySetInnerHTML={{ __html: blog.contentAfterImg }} /> */}

            {/* {blog.faqs.length > 0 && (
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
            )} */}

            {/* <section>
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
            </section> */}
          </article>
        </div>
      </section>
    </>
  );
}
