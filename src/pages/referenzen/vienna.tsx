// pages/projects/[slug].jsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";
import HeroImg from "../../../public/assets/images/vie-1.png";
import Section1Img from "../../../public/assets/images/v-1.png";
import Section2Img from "../../../public/assets/images/v-2.png";
import Section3Img from "../../../public/assets/images/v-3.png";
import Section4Img from "../../../public/assets/images/v-4.png";
import Section6Img from "../../../public/assets/images/v-5.png";
import Section7Img from "../../../public/assets/images/vien-11.png";
import Section8Img from "../../../public/assets/images/vien-12.png";
import Section9Img from "../../../public/assets/images/vien-13.png";

const mockProject = {
  title: "Vienna Local Guide",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "ux-konzept", title: "UX-Konzept & IA", image: Section2Img },
    { id: "ui-design", title: "UI-Design & Komponenten", image: Section3Img },
    { id: "cms-setup", title: "CMS & Struktur", image: Section4Img },
    { id: "listing", title: "Listen & Kartenansichten", image: Section6Img },
    { id: "detailseiten", title: "Detailseiten & Inhalte", image: Section7Img },
    { id: "buchungsflow", title: "Anfrage- & Buchungsflow", image: Section8Img },
    { id: "responsive", title: "Mobile‑First & Responsive", image: Section9Img },
  ],
};

export default function ProjectPage() {
  const project = mockProject;
  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({ open: false, index: 0 });
  useEffect(() => {
    if (!lightbox.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox((s) => ({ ...s, open: false }));
      if (e.key === "ArrowRight") setLightbox((s) => ({ ...s, index: (s.index + 1) % project.sections.length }));
      if (e.key === "ArrowLeft") setLightbox((s) => ({ ...s, index: (s.index - 1 + project.sections.length) % project.sections.length }));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox.open, project.sections.length]);

  useEffect(() => {
    const original = document.body.style.overflow;
    if (lightbox.open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = original || "";
    }
    return () => {
      document.body.style.overflow = original || "";
    };
  }, [lightbox.open]);
  const sectionNotes: Record<string, { title: string; desc: string; bullets: string[] }> = {
    challenge: {
      title: "Ausgangslage",
      desc: "Mehrere Zielgruppen (Gäste, Locals) und viel Content – klar strukturieren, ohne zu überladen.",
      bullets: [
        "Mobile‑First Priorität für unterwegs",
        "Zweisprachige Navigation vorbereiten",
        "Klarer Weg zur Anfrage",
      ],
    },
    "ux-konzept": {
      title: "UX‑Konzept",
      desc: "Informationsarchitektur mit wenigen Haupteinstiegen, Filter und klarer Tiefenstruktur.",
      bullets: [
        "Kategorie‑Einstiege + Suchintention",
        "Filter nach Bezirk/Interesse",
        "Konsistente Pfade & Breadcrumbs",
      ],
    },
    "ui-design": {
      title: "UI‑Design",
      desc: "Reduziertes, bildstarkes Design mit guter Lesbarkeit und klaren CTAs.",
      bullets: [
        "Komponentenbibliothek (Karten, Listen, Cards)",
        "Kontrast & Typografie AA",
        "Rastersystem für Ruhe",
      ],
    },
    "cms-setup": {
      title: "CMS & Struktur",
      desc: "Saubere Content‑Modelle sorgen für pflegeleichte Inhalte und Skalierbarkeit.",
      bullets: [
        "Custom Post Types & Taxonomien",
        "Medien‑Naming & Alt‑Texte",
        "Block‑Module für Seiten",
      ],
    },
    listing: {
      title: "Listen & Karten",
      desc: "Schneller Wechsel zwischen Karte und Liste, nutzerfreundliche Filter.",
      bullets: [
        "Toggle Karte/Liste",
        "Sticky Filter mobil",
        "Dezente Skeleton‑Loader",
      ],
    },
    detailseiten: {
      title: "Detailseiten",
      desc: "Klare Struktur für Orte mit Bild, Kurzinfo, Highlights und Anreise.",
      bullets: [
        "Above‑the‑fold Essentials",
        "Abschnitte als Module",
        "Interne Verlinkung zu Themen",
      ],
    },
    buchungsflow: {
      title: "Anfrage & Buchung",
      desc: "Reibungsarme CTAs und kurzer Formular‑Flow für Interesse/Kooperationen.",
      bullets: [
        "Klar sichtbare CTAs",
        "Wenige Pflichtfelder",
        "Tracking für Abbruchpunkte",
      ],
    },
    responsive: {
      title: "Responsive & Performance",
      desc: "Aufgeräumte Interaktionen, verlässliche Layouts und performante Auslieferung.",
      bullets: [
        "CLS vermeiden (feste Container)",
        "Lazy Images & Priorities",
        "Touch‑Targets ≥ 44px",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Vienna Local Guide – Webdesign & Entwicklung in Wien | Referenzen"
        description="Case Study: Vienna Local Guide – moderne, mobile‑optimierte Tourismus‑Website mit klarer Informationsarchitektur, schnellem Performance‑Setup und intuitiver Navigation."
        canonical="https://www.web-austria.at/referenzen/vienna/"
        ogImage="https://www.web-austria.at/assets/images/vie-1.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Vienna Local Guide – Webdesign & Entwicklung in Wien | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Vienna Local Guide – moderne, mobile‑optimierte Tourismus‑Website mit klarer Informationsarchitektur, schnellem Performance‑Setup und intuitiver Navigation."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/vienna/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Vienna Local Guide – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Tourismus‑Webseite aus Wien: klare Struktur, starke Bilder, mobile‑first umgesetzt. Jetzt Referenz ansehen." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/vienna/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/vie-1.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vienna Local Guide – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="Tourismus‑Webseite aus Wien: klare Struktur, starke Bilder, mobile‑first umgesetzt." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/vie-1.png" />

        {/* Breadcrumbs JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.web-austria.at/" },
                { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://www.web-austria.at/referenzen/" },
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/vienna/" },
              ],
            }),
          }}
        />
      </Head>

      <article className="bg-white">
        {/* Page title */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* left side */}
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm text-[#19232D] tracking-wider">
                UI/UX Design, Webentwicklung
              </p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                Vienna Local Guide
              </h1>
              {/* Breadcrumbs */}
              <nav aria-label="Brotkrumen" className="text-sm text-gray-500">
                <ol className="inline-flex items-center gap-2">
                  <li>
                    <Link href="/" className="hover:text-gray-700">Startseite</Link>
                  </li>
                  <li aria-hidden>›</li>
                  <li>
                    <Link href="/referenzen" className="hover:text-gray-700">Referenzen</Link>
                  </li>
                  <li aria-hidden>›</li>
                  <li aria-current="page" className="text-gray-700">{project.title}</li>
                </ol>
              </nav>
              <p className="text-sm md:text-base text-[#353546] ">
                Wien entdecken – digital, stilvoll, intuitiv.<br></br>Für Vienna
                Local Guide entwickelten wir eine inspirierende Plattform für
                Stadtentdecker:innen und Tourist:innen. Das klare, visuell
                geführte<br></br> Design bringt architektonische Highlights,
                Insidertipps und Stadtatmosphäre auf allen Geräten zum Leben.
                Navigation, Branding und UI<br></br> wurden speziell für
                internationales Publikum optimiert – in einem Look, der Wien
                modern interpretiert.
              </p>
              <a
                target="_blank"
                href="https://vienna-local.guide/"
                className="inline-block text-[#0C2CE8] hover:underline underline"
              >
                Zur Webseite
              </a>
            </div>
          </div>
        </section>

        {/* Project overview & SEO copy */}
        <section className="bg-[#F6F7FB] py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-2xl font-semibold">Projektüberblick</h2>
                <p className="text-[#353546]">
                  Ziel war eine performante, visuell geführte Website mit klarem Fokus auf Orientierung und Inspiration. Die Informationsarchitektur ist
                  bewusst reduziert: Nutzer:innen finden schnell die wichtigsten Kategorien, können Inhalte filtern und gelangen in wenigen Klicks zu Buchungs‑ oder Kontaktmöglichkeiten.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Webdesign aus?</h3>
                <p className="text-[#353546]">
                  Großflächige Bilder, klare Typografie und ein kontraststarkes, barrierebewusstes Design. Die Komponenten wurden modular gedacht, sodass
                  spätere Erweiterungen problemlos möglich sind. Performance‑Optimierungen (Cumulative Layout Shift vermeiden, Bildgrößen optimieren) sorgen für schnelle Ladezeiten – besonders mobil.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>UX‑Konzeption & Informationsarchitektur</li>
                  <li>UI‑Design & Komponentenbibliothek</li>
                  <li>Webentwicklung (Next.js, Tailwind)</li>
                  <li>SEO‑Grundlagen & Performance</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Next.js (Pages Router)</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Image‑Optimierung</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* Hero banner */}
        <div className="w-full h-[300px] sm:h-[400px] md:h-[900px] relative mb-3">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            style={{ objectFit: "cover" }}
            placeholder="empty"
            quality={100}
            unoptimized
          />
        </div>

        {/* Local in-page nav */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
            <div className="flex flex-wrap gap-2">
              {[
                { href: "#branding", label: "Branding & CI" },
                { href: "#wordpress", label: "WordPress" },
                { href: "#linkedin", label: "LinkedIn Marketing" },
                { href: "#prozess", label: "Prozess" },
              ].map((i) => (
                <a key={i.href} href={i.href} className="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 text-sm bg-white hover:bg-gray-50">
                  {i.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Branding & CI */}
        <section id="branding" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">Branding</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Logo, Farbwelt & Tonalität</h2>
              <p className="mt-3 text-[#353546]">
                Für den Vienna Local Guide definierten wir ein klares Erscheinungsbild: ein prägnantes Logo, eine warme Farbpalette mit urbanen Akzenten und eine Tonalität, die inspiriert, aber nie überlädt. Das Corporate Design trägt das Navigationsprinzip – Orientierung und Ruhe, unterstützt durch kontrastreiche Akzente.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Logo‑Suite für hell/dunkel, Favicon & Social</li>
                <li>Farbskala inkl. Kontrast‑Checks (AA)</li>
                <li>Typografie‑System für Überschriften & Fließtext</li>
                <li>Component Guidelines für Content‑Module</li>
              </ul>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4">
                {[{h:'#0C2CE8',n:'Primary'},{h:'#0A1733',n:'Ink'},{h:'#F2F6FF',n:'Sky'},{h:'#F5A623',n:'Accent'}].map((c)=> (
                  <div key={c.h} className="rounded-xl overflow-hidden border border-gray-200">
                    <div className="h-20" style={{ backgroundColor: c.h }} />
                    <div className="p-3 text-sm flex items-center justify-between">
                      <span className="text-gray-700">{c.n}</span>
                      <code className="text-gray-500">{c.h}</code>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-gray-200 p-4">
                <p className="text-xs uppercase text-gray-500">Typografie</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">Aa – Headline Beispiel</h3>
                <p className="text-sm text-gray-600">Fließtext für längere Inhalte – gut lesbar, ausreichend Zeilenhöhe, optimiert für mobile Displays.</p>
              </div>
            </div>
          </div>
        </section>

        {/* WordPress & Tech */}
        <section id="wordpress" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-center justify-between">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">WordPress</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">Sauberes Setup mit Fokus auf Performance</h2>
                <p className="mt-3 text-[#353546]">
                  Content‑Pflege via WordPress: modular, sicher und SEO‑stark. Wir setzen auf klare Custom‑Post‑Types, leicht bedienbare Editor‑Blöcke und eine aufgeräumte Medienstruktur – mit Blick auf schnelle Ladezeiten und gute Rankings.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/wordpress-agentur-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Mehr über WordPress&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {t:'Custom Blöcke',d:'Wiederverwendbare Module für Seiten & Listen'},
                {t:'SEO‑Toolkit',d:'Saubere Meta, Schema & interne Links'},
                {t:'Performance',d:'Lazy Images, geringe CLS, Caching'},
                {t:'Security & Pflege',d:'Updates, Backups und Rollenrechte'},
              ].map((f,i)=> (
                <div key={i} className="rounded-2xl bg-white border border-gray-200 p-5 shadow-sm">
                  <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">{['🧩','🔎','⚡','🔒'][i]}</div>
                  <h3 className="mt-3 font-semibold text-gray-900">{f.t}</h3>
                  <p className="mt-1 text-sm text-gray-600">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LinkedIn Marketing */}
        <section id="linkedin" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-center justify-between">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">Kampagnen</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">LinkedIn Marketing für Reichweite & Leads</h2>
                <p className="mt-3 text-[#353546]">
                  Für die Launch‑Phase testeten wir mehrere Visuals und Hooks. Das Zusammenspiel aus präziser Zielgruppe, klarer Botschaft und sauberer Landingpage erhöhte die Interaktionsrate spürbar.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/social-media-agentur-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Social Media Leistungen&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[{k:'CTR',v:'+38%'},{k:'CPL',v:'−27%'},{k:'Engagement',v:'+42%'},{k:'Leads',v:'+21%'}].map((m)=> (
                <div key={m.k} className="rounded-2xl border border-gray-200 p-5 text-center bg-gray-50">
                  <p className="text-xs uppercase text-gray-500">{m.k}</p>
                  <p className="text-2xl font-semibold text-gray-900">{m.v}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-gray-200 p-5">
                <p className="font-medium text-gray-900">Creative‑Varianten</p>
                <p className="mt-1 text-sm text-gray-600">Statisches Visual, Kurzvideo, Karussell – iterativ optimiert nach Hook‑Leistung.</p>
                <div className="mt-4 h-28 flex items-end gap-2">
                  {[40,65,55].map((h,i)=> (
                    <div key={i} className="flex-1 bg-blue-100 rounded-t" style={{height:`${h}%`}} />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 p-5">
                <p className="font-medium text-gray-900">Lead‑Form vs. Landingpage</p>
                <p className="mt-1 text-sm text-gray-600">A/B‑Test zur Conversion‑Stärke – Ergebnis: Landingpage mit klarer Struktur gewinnt.</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-lg bg-gray-50 p-3"><span className="text-gray-500">Lead‑Form</span><p className="text-gray-900 font-semibold">3,1% CVR</p></div>
                  <div className="rounded-lg bg-gray-50 p-3"><span className="text-gray-500">Landingpage</span><p className="text-gray-900 font-semibold">4,2% CVR</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Prozess */}
        <section id="prozess" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">So sind wir vorgegangen</h2>
              <p className="mt-2 text-gray-600">Strukturiert, transparent, mit klaren Meilensteinen.</p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t:'Briefing & Research', d:'Ziele, Zielgruppen, Orte & Use‑Cases' },
                { t:'UX & Content', d:'Sitemap, Wireframes, Microcopy' },
                { t:'UI & Dev', d:'Komponenten, Templates, CMS' },
                { t:'Launch & Campaigns', d:'QA, Tracking, LinkedIn‑Rollout' },
              ].map((c,i)=> (
                <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
                  <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center text-lg">{['🔍','✍️','🧱','🚀'][i]}</div>
                  <h3 className="mt-3 font-semibold text-gray-900">{c.t}</h3>
                  <p className="mt-1 text-sm text-gray-600">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ergebnisse & Learnings */}
        <section className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Ergebnisse</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Klare Nutzerführung von Kategorie bis Anfrage</li>
                  <li>Verbesserte mobile Nutzbarkeit durch optimierte Interaktionen</li>
                  <li>Pflegeleichte Inhalte dank modularer CMS‑Struktur</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Learnings</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Filter und klare Einstiege reduzieren Absprünge</li>
                  <li>Dezente Animationen unterstützen Orientierung, nicht Effekte</li>
                  <li>Konsequente Bildpflege steigert Qualität der Trefferseiten</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Galerie mit Lightbox */}
        <section id="galerie" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold">Galerie</h2>
                <p className="text-sm text-gray-600">Design‑Screens & Module in der Übersicht</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.sections.map((sec, idx) => (
                <button
                  key={sec.id}
                  onClick={() => setLightbox({ open: true, index: idx })}
                  className="group relative rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label={`Bild öffnen: ${sec.title}`}
                >
                  <div className="relative h-56 sm:h-60">
                    <Image
                      src={sec.image}
                      alt={`${project.title} – ${sec.title}`}
                      fill
                      className="object-cover"
                      placeholder="empty"
                      quality={100}
                      unoptimized
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <div className="text-sm font-medium text-white">{sec.title}</div>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </button>
              ))}
            </div>

            {lightbox.open && (
              <div
                role="dialog"
                aria-modal="true"
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 relative"
                onClick={() => setLightbox((s) => ({ ...s, open: false }))}
              >
                <button
                  onClick={() => setLightbox((s) => ({ ...s, open: false }))}
                  aria-label="Schließen"
                  className="absolute top-3 right-3 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow z-50"
                >
                  ×
                </button>
                <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
                  <div className="relative h-[70vh] bg-black">
                    <Image
                      src={project.sections[lightbox.index].image}
                      alt={`${project.title} – ${project.sections[lightbox.index].title}`}
                      fill
                      className="object-contain"
                      placeholder="empty"
                      quality={100}
                      unoptimized
                    />
                  </div>
                  <div className="mt-4 bg-white rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{project.sections[lightbox.index].title}</h3>
                        {sectionNotes[project.sections[lightbox.index].id] && (
                          <>
                            <p className="mt-1 text-sm text-gray-700">{sectionNotes[project.sections[lightbox.index].id].desc}</p>
                            <ul className="mt-2 text-sm text-gray-700 flex flex-wrap gap-x-4 gap-y-1">
                              {sectionNotes[project.sections[lightbox.index].id].bullets.map((b, i) => (
                                <li key={i} className="flex items-center gap-2"><span className="text-blue-600">•</span><span>{b}</span></li>
                              ))}
                            </ul>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => setLightbox((s) => ({ ...s, open: false }))}
                          className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200"
                          aria-label="Schließen"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-y-0 left-0 flex items-center">
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index - 1 + project.sections.length) % project.sections.length }))}
                      className="m-2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900"
                      aria-label="Vorheriges Bild"
                    >
                      ‹
                    </button>
                  </div>
                  <div className="absolute inset-y-0 right-0 flex items-center">
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index + 1) % project.sections.length }))}
                      className="m-2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900"
                      aria-label="Nächstes Bild"
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Internal links & CTA */}
        <section className="bg-white py-14">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">Nächste Schritte</h2>
            <p className="mt-2 text-[#353546]">Mehr Einblicke und passende Leistungen:</p>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/referenzen" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">
                Referenzen Übersicht
              </Link>
              <Link href="/webdesign-und-entwicklungsdienste" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">
                Webdesign & Entwicklung
              </Link>
              <Link href="/website-kosten" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">
                Website‑Kosten berechnen
              </Link>
              <Link href="/blog/warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">
                Blog: Mobile Optimierung
              </Link>
            </div>
            <div className="mt-8">
              <Link href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">
                Unverbindlich Projekt anfragen
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F6F7FB] py-12">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">FAQ zum Projekt</h2>
            <div className="mt-6 space-y-4">
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Welche Ziele wurden priorisiert?</summary>
                <p className="mt-2 text-sm text-gray-700">Schnelle Orientierung, inspirierende Darstellung und eine klare Nutzerführung hin zu Kontakt und Buchungsanfrage – mit besonderem Fokus auf mobile Nutzung.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere semantische Struktur, performante Auslieferung und klare interne Verlinkung. Bilder sind zugänglich beschriftet; Inhalte folgen einer logischen Hierarchie.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Ist die Lösung erweiterbar?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja. Das Designsystem ist komponentenbasiert aufgebaut – neue Bereiche lassen sich ohne Bruch ergänzen.</p>
              </details>
            </div>

            {/* FAQ JSON-LD */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "Welche Ziele wurden priorisiert?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Schnelle Orientierung, inspirierende Darstellung und eine klare Nutzerführung hin zu Kontakt und Buchungsanfrage – mit besonderem Fokus auf mobile Nutzung.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO berücksichtigt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Saubere semantische Struktur, performante Auslieferung und klare interne Verlinkung. Bilder sind zugänglich beschriftet; Inhalte folgen einer logischen Hierarchie.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Ist die Lösung erweiterbar?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Ja. Das Designsystem ist komponentenbasiert aufgebaut – neue Bereiche lassen sich ohne Bruch ergänzen.",
                      },
                    },
                  ],
                }),
              }}
            />
          </div>
        </section>
      </article>
    </>
  );
}
