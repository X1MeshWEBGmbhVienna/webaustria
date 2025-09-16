// pages/referenzen/lick.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

// Assets (Lick)
import HeroImg from "../../../public/assets/images/lick-11.png";
import Section1Img from "../../../public/assets/images/lick-12.png";
import Section2Img from "../../../public/assets/images/lick-13.png";
import Section3Img from "../../../public/assets/images/lick-14.png";
import Section4Img from "../../../public/assets/images/lick-16.png";
import Section5Img from "../../../public/assets/images/lick-17.png";

const projectConfig = {
  title: "Elisabeth Lick",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "branding", title: "Logo & Corporate Design", image: Section2Img },
    { id: "ux", title: "UX‑Struktur & Navigation", image: Section3Img },
    { id: "wordpress", title: "WordPress Entwicklung", image: Section4Img },
    { id: "seo", title: "SEO & Performance", image: Section5Img },
  ],
};

export default function ProjectPage() {
  const project = projectConfig;
  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({ open: false, index: 0 });

  // Keyboard navigation for lightbox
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

  // Prevent background scroll when lightbox open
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
      desc: "Portfolio‑Seite mit starkem Bildfokus, klarer Typografie und schnellem Weg zu Kontakt & Arbeiten – reduziert, aber nicht kühl.",
      bullets: [
        "Visuelles Storytelling mit Ruhe",
        "Mobile‑First Layout & Navigation",
        "Schnelle Kontaktmöglichkeit",
      ],
    },
    branding: {
      title: "Logo & CI",
      desc: "Feinsinnige Markenwelt: Wortmarke, ruhige Farbpalette und typografische Hierarchie – elegant, zurückhaltend, präzise.",
      bullets: [
        "Logo‑Varianten inkl. Favicon",
        "Harmonische Farbskala (AA geprüft)",
        "Typografie‑System für Headlines & Copy",
      ],
    },
    ux: {
      title: "UX & IA",
      desc: "Knappe Informationsarchitektur: Start, Arbeiten, Über mich, Kontakt. Fokussierte CTAs und klare Tiefenstruktur für Cases.",
      bullets: [
        "Reduzierte Menüs & Breadcrumbs",
        "Bild‑First Komponenten & Raster",
        "Klare CTAs entlang des Scrolls",
      ],
    },
    wordpress: {
      title: "WordPress Entwicklung",
      desc: "Sauberes Block‑Setup und Custom‑Post‑Types für Projekte. Medienstruktur mit Alt‑Texten und Crops für konsistente Thumbs.",
      bullets: [
        "CPT: Arbeiten & Kategorien",
        "Editor‑Blöcke für Case‑Module",
        "Pflegeleichte Medienstruktur",
      ],
    },
    seo: {
      title: "SEO & Performance",
      desc: "Strukturierte Meta, sinnvolle Headings, performante Auslieferung. Bilder komprimiert, CLS reduziert, saubere interne Links.",
      bullets: [
        "Title/Description & Schema",
        "Lazy Images & fester Viewport",
        "Interne Verlinkung zu Cases",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Elisabeth Lick – Logo, CI, UI/UX, WordPress, SEO | Referenzen"
        description="Case Study: Elisabeth Lick – Logo, Corporate Design, UX & UI, WordPress Entwicklung, SEO & Performance. Reduziertes Portfolio mit Bildfokus."
        canonical="https://www.web-austria.at/referenzen/lick/"
        ogImage="https://www.web-austria.at/assets/images/lick-11.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Elisabeth Lick – Logo, CI, UI/UX, WordPress, SEO | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Elisabeth Lick – Logo, Corporate Design, UX & UI, WordPress Entwicklung, SEO & Performance. Reduziertes Portfolio mit Bildfokus."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/lick/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Elisabeth Lick – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Logo & CI, UX & UI, WordPress Entwicklung sowie SEO & Performance – alles aus einer Hand." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/lick/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/lick-11.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Elisabeth Lick – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="Logo & CI, UX & UI, WordPress Entwicklung sowie SEO & Performance." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/lick-11.png" />

        {/* Breadcrumbs JSON‑LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.web-austria.at/" },
                { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://www.web-austria.at/referenzen/" },
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/lick/" },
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
              <p className="text-sm text-[#19232D] tracking-wider">Logo, CI, UI/UX, WordPress, SEO</p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                {project.title}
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
                Reduzierte Gestaltung, die Raum für Bilder lässt. Für Elisabeth Lick entwickelten wir eine klare Portfolio‑Seite mit präziser Typografie,
                eleganter Farbwelt und konsistentem Bild‑Raster. Das Designsystem bleibt im Hintergrund – die Arbeiten sprechen.
              </p>
              {/* Optional live link (falls vorhanden) */}
              {/* <a target="_blank" href="https://..." className="inline-block text-[#0C2CE8] hover:underline underline">Zur Webseite</a> */}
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
                  Ziel war ein ruhiger, kuratierter Auftritt mit einer Bild‑first‑Erfahrung. Die Informationsarchitektur konzentriert sich auf das Wesentliche: Arbeiten, Info, Kontakt. Alle Module sind modular aufgebaut und leicht erweiterbar.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Webdesign aus?</h3>
                <p className="text-[#353546]">
                  Großzügige Weißräume, feine Linien, klare Hierarchie. Die Komponentenbibliothek stellt Raster, Bildkacheln und Textmodule bereit – mit verlässlichen Abständen und Fokus auf Lesbarkeit. Performance‑Optimierungen sorgen für flüssige Interaktionen.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Logo & Corporate Design</li>
                  <li>UX‑Konzeption & UI‑Design</li>
                  <li>WordPress Entwicklung</li>
                  <li>SEO‑Grundlagen & Performance</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress (Block Editor)</li>
                  <li>Custom Post Types / ACF</li>
                  <li>SCSS / Tailwind Utility‑Klassen</li>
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
                { href: "#seo", label: "SEO & Performance" },
                { href: "#galerie", label: "Galerie" },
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
                Die Marke trägt den Auftritt: feine Wortmarke, klare Typografie, eine ruhige Farbwelt mit wenigen Akzenten. Das CI stützt die Bildpräsentation – niemals umgekehrt.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Logo‑Suite für hell/dunkel, Favicon & Social</li>
                <li>Farbskala inkl. Kontrast‑Checks (AA)</li>
                <li>Typografie‑System (Headlines, Fließtext, Captions)</li>
                <li>Raster & Komponentenrichtlinien</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
              <div className="relative h-64 sm:h-80">
                <Image src={Section2Img} alt="Logo & CI – Komponenten" fill className="object-cover" quality={100} unoptimized />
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
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">Sauberes Setup mit Fokus auf Pflege</h2>
                <p className="mt-3 text-[#353546]">
                  Reduzierte Blöcke, klare Felder, konsistentes Medien‑Naming: Das CMS ist schnell zu warten und bleibt erweiterbar – von neuen Projekten bis zu Sektionen.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/wordpress-agentur-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Mehr über WordPress&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {t:'Custom Blöcke',d:'Module für Case‑Galerien & Text'},
                {t:'SEO‑Toolkit',d:'Saubere Meta & strukturierte Daten'},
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

        {/* SEO & Ergebnisse */}
        <section id="seo" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-6 items-start">
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">SEO & Performance</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Saubere Headings & strukturierte Daten</li>
                  <li>Komprimierte Bilder, Lazy Loading</li>
                  <li>Interne Verlinkung der Arbeiten</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Prozess</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Briefing & Moodboards</li>
                  <li>UX‑Flows & Raster</li>
                  <li>UI‑Design & Komponenten</li>
                  <li>WordPress Implementierung</li>
                  <li>SEO‑Setup & Go‑Live</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Ergebnisse</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Klares visuelles Profil</li>
                  <li>Ruhige Bildpräsentation</li>
                  <li>Pflegeleichte Inhalte</li>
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
                <p className="mt-2 text-sm text-gray-700">Ein ruhiger, konzentrierter Auftritt, der die Arbeiten im Vordergrund zeigt – mit klarer Navigation und schneller Kontaktmöglichkeit.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere semantische Struktur, performante Auslieferung und sinnvolle interne Verlinkung der Cases. Bilder mit Alt‑Texten und stabilen Platzhaltern.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Ist die Lösung erweiterbar?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja. Das Designsystem ist komponentenbasiert – neue Projekte, Seiten oder Sprachen lassen sich ohne Bruch ergänzen.</p>
              </details>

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
                          text: "Ein ruhiger, konzentrierter Auftritt, der die Arbeiten im Vordergrund zeigt – mit klarer Navigation und schneller Kontaktmöglichkeit.",
                        },
                      },
                      {
                        "@type": "Question",
                        name: "Wie wurde SEO berücksichtigt?",
                        acceptedAnswer: {
                          "@type": "Answer",
                          text: "Saubere semantische Struktur, performante Auslieferung und sinnvolle interne Verlinkung der Cases. Bilder mit Alt‑Texten und stabilen Platzhaltern.",
                        },
                      },
                      {
                        "@type": "Question",
                        name: "Ist die Lösung erweiterbar?",
                        acceptedAnswer: {
                          "@type": "Answer",
                          text: "Ja. Das Designsystem ist komponentenbasiert – neue Projekte, Seiten oder Sprachen lassen sich ohne Bruch ergänzen.",
                        },
                      },
                    ],
                  }),
                }}
              />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
