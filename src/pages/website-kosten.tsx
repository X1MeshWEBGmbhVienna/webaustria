import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import CostCalculator from "../components/CostCalculator";

const WebsiteKostenPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faq = [
    {
      q: "Was darf eine Website kosten?",
      a: "Die Kosten hängen stark vom Umfang ab. Eine kleine Unternehmensseite startet bei ca. €3.000, während komplexe Shops deutlich teurer sein können.",
    },
    {
      q: "Wie viel kostet die Erstellung einer Website?",
      a: "Je nach Design, Funktionen und Content müssen Sie in Österreich und Deutschland mit €3.000 bis €25.000 rechnen.",
    },
    {
      q: "Was kostet eine professionelle Website?",
      a: "Eine professionelle Business-Website mit SEO, individuellem Design und CMS startet bei ca. €6.000.",
    },
    {
      q: "Welche Faktoren bestimmen den Preis einer Website?",
      a: "Design, Funktionalität, SEO, Content, Hosting, Wartung und die Wahl zwischen Freelancer oder Agentur sind entscheidend.",
    },
    {
      q: "Gibt es laufende Kosten für eine Website?",
      a: "Ja, für Hosting, Updates, Sicherheit und Support. Diese variieren zwischen €20 und €200 pro Monat.",
    },
    {
      q: "Lohnt sich ein Freelancer oder eine Agentur?",
      a: "Ein Freelancer ist günstiger, eine Agentur bietet jedoch langfristige Stabilität, mehr Know-how und zuverlässige Betreuung.",
    },
    {
      q: "Kann man eine Website auch günstig erstellen lassen?",
      a: "Ja, es gibt Baukasten-Systeme ab wenigen Euro im Monat. Für Unternehmen sind diese jedoch selten ausreichend, da sie kaum flexibel, skalierbar oder professionell optimiert sind.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.web-austria.at/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Website Kosten",
        item: "https://www.web-austria.at/website-kosten",
      },
    ],
  };

  return (
    <>
      <Head>
        <title>Website Kosten 2025: Preise & Rechner – Web Austria</title>
        <meta
          name="description"
          content="Was kostet eine Website? Kostenrechner, Preisbeispiele, Freelancer vs. Agentur und FAQs. Jetzt Website-Kosten berechnen."
        />
        <link rel="canonical" href="https://www.web-austria.at/website-kosten" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </Head>

      <main className="bg-white">
        {/* Hero */}
        <section className="bg-[#0B1220] text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                Website Kosten: Preise, Faktoren & Rechner
              </h1>
              <p className="mt-4 text-indigo-100 md:text-lg">
                Wie viel kostet eine Website? Diese Frage stellen sich viele Unternehmen in Österreich und Deutschland. Die kurze Antwort: Es hängt von Umfang, Design und Funktionen ab. Mit unserem Kostenrechner erhalten Sie in wenigen Minuten einen transparenten Überblick über die tatsächlichen Kosten. Darunter finden Sie konkrete Preisbeispiele, die wichtigsten Kostenfaktoren und Antworten auf die häufigsten Fragen.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a href="#kostenrechner" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_10px_28px_rgba(37,99,235,0.45)] transition">
                  Kosten jetzt berechnen
                </a>
                <Link href="/kontakt" className="inline-flex items-center justify-center px-4 py-3 rounded-xl text-indigo-100 bg-white/5 border border-white/10 hover:bg-white/10 transition">
                  Angebot anfordern
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Sektion 1: Interaktiver Kostenrechner */}
        <section id="kostenrechner" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Website-Kosten schnell berechnen</h2>
              <p className="mt-3 text-gray-600 md:text-lg">
                Mit unserem Rechner erhalten Sie in 2 Minuten eine realistische Kostenspanne – transparent und individuell.
              </p>
            </div>
            <div className="mt-8">
              <CostCalculator />
            </div>
          </div>
        </section>

        {/* Sektion 2: Konkrete Preisbeispiele */}
        <section className="bg-[#F8F9FF]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Beispiele für Website-Kosten</h2>
              <p className="mt-3 text-gray-600 md:text-lg">
                Damit Sie eine klare Vorstellung bekommen, haben wir typische Projekte und deren Kosten zusammengestellt:
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[{
                title: "Basis-Website (5 Seiten)",
                desc: "Design-Template, DSGVO-Basis, Kontaktformular",
                price: "€3.000–€5.000"
              }, {
                title: "Business-Website (10–15 Seiten)",
                desc: "individuelles Design, SEO-Grundoptimierung, Blog",
                price: "€6.000–€10.000"
              }, {
                title: "Online-Shop (bis 200 Produkte)",
                desc: "Produktvarianten, Zahlung, Versand, Basis-PIM",
                price: "€12.000–€25.000"
              }].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  <div className="mt-4 inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-sm">
                    {item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sektion 3: Kostenfaktoren */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Welche Faktoren bestimmen die Kosten?</h2>
              <p className="mt-3 text-gray-600 md:text-lg">
                Die Kosten für eine Website setzen sich aus verschiedenen Bereichen zusammen. Diese Faktoren haben den größten Einfluss:
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Design & Benutzerfreundlichkeit", text: "individuelles UI/UX oder Template-Lösung" },
                { title: "Funktionalität", text: "einfache Formulare oder komplexe Shops, Mitgliederbereiche und Schnittstellen" },
                { title: "SEO & Performance", text: "technische Optimierungen, Ladezeit und Sichtbarkeit" },
                { title: "Content & Struktur", text: "Anzahl der Seiten, Mehrsprachigkeit, Content-Übernahme" },
                { title: "Hosting & Sicherheit", text: "Server, SSL, Backups und Datenschutz" },
                { title: "Wartung & Support", text: "laufende Updates, Bugfixes und Erweiterungen" },
              ].map((f, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 p-6 bg-white">
                  <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sektion 4: Freelancer vs. Agentur */}
        <section className="bg-[#0B1220] text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold">Freelancer oder Agentur – was passt zu Ihnen?</h2>
              <p className="mt-3 text-indigo-200 md:text-lg">
                Viele fragen sich, ob ein Freelancer günstiger ist als eine Agentur. Beides hat Vor- und Nachteile:
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-semibold">Freelancer</h3>
                <ul className="mt-4 space-y-2 text-indigo-100">
                  <li>• günstigere Einstiegskosten</li>
                  <li>• oft spezialisiert</li>
                  <li>• begrenzte Kapazitäten und Ausfallrisiko</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-semibold">Agentur</h3>
                <ul className="mt-4 space-y-2 text-indigo-100">
                  <li>• höhere Kosten</li>
                  <li>• komplettes Team: Design, Entwicklung, SEO</li>
                  <li>• langfristige Betreuung und Stabilität</li>
                </ul>
              </div>
            </div>

            <p className="mt-6 text-indigo-200">
              Fazit: Für einfache Projekte kann ein Freelancer reichen. Für nachhaltige Lösungen und größere Anforderungen ist eine Agentur die bessere Wahl.
            </p>

            <div className="mt-8">
              <Link href="/webdesign-und-entwicklungsdienste" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_10px_28px_rgba(37,99,235,0.45)] transition">
                Warum Web Austria? → Mehr erfahren
              </Link>
            </div>
          </div>
        </section>

        {/* Sektion 5: Laufende Kosten */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Was kostet die laufende Betreuung?</h2>
              <p className="mt-3 text-gray-600 md:text-lg">
                Neben den einmaligen Erstellungskosten fallen auch laufende Kosten an, die Sie berücksichtigen sollten:
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[{
                title: "Hosting und Domain",
                note: "ab ca. €20 pro Monat",
              },{
                title: "Technische Updates & Backups",
                note: "ab ca. €50 pro Monat",
              },{
                title: "SEO & Betreuung",
                note: "individuell je nach Zielsetzung",
              },{
                title: "Support & Weiterentwicklung",
                note: "nach Aufwand oder als Servicepaket",
              }].map((item, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 p-6 bg-white">
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-gray-600">
              Bei Web Austria bieten wir auf Wunsch ein Vollkasko-Paket an, das Hosting, Updates und Backups bereits enthält.
            </p>
          </div>
        </section>

        {/* Sektion 6: FAQ */}
        <section className="bg-[#F8F9FF]" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold text-gray-900">Häufige Fragen zu Website-Kosten</h2>
            </div>
            <div className="mt-6 space-y-3">
              {faq.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                  <button
                    className="w-full text-left px-4 md:px-5 py-4 flex items-center justify-between gap-3 text-gray-900 hover:bg-gray-50"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                  >
                    <span className="font-medium">{item.q}</span>
                    <span className={`transition-transform ${openFaq === idx ? "rotate-90" : ""}`}>▸</span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-4 md:px-5 pb-4 text-sm text-gray-700">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sektion 7: Abschluss-CTA */}
        <section className="bg-[#0B1220] text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-bold">Ihr nächstes To-do: Website-Kosten berechnen</h2>
              <p className="mt-3 text-indigo-200 md:text-lg">
                Nutzen Sie unseren Rechner oder fordern Sie direkt ein unverbindliches Angebot an. Wir zeigen Ihnen transparent, welche Lösung am besten zu Ihrem Unternehmen passt.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a href="#kostenrechner" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_10px_28px_rgba(37,99,235,0.45)] transition">
                  Kosten berechnen
                </a>
                <Link href="/kontakt" className="inline-flex items-center justify-center px-4 py-3 rounded-xl text-indigo-100 bg-white/5 border border-white/10 hover:bg-white/10 transition">
                  Jetzt unverbindliches Angebot anfordern
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky CTA (mobile) */}
        <div className="md:hidden fixed inset-x-4 bottom-4 z-40">
          <a href="#kostenrechner" className="block w-full text-center px-5 py-3 rounded-xl text-white bg-blue-600 shadow-[0_10px_28px_rgba(37,99,235,0.45)]">
            Kosten berechnen
          </a>
        </div>
      </main>
    </>
  );
};

export default WebsiteKostenPage;

