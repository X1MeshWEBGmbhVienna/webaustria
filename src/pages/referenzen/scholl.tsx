// pages/referenzen/scholl.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

// Images
import HeroImg from "../../../public/assets/images/scholl-home.png";
import Section1Img from "../../../public/assets/images/s-1.png";
import Section2Img from "../../../public/assets/images/s-2.png";
import Section3Img from "../../../public/assets/images/s-3.png";
import Section4Img from "../../../public/assets/images/s-4.png";
import Section5Img from "../../../public/assets/images/s-5.png";
import Section6Img from "../../../public/assets/images/bau.png";

const mockProject = {
  title: "Scholl Stahlbau",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Ausgangslage & Ziel", image: Section1Img },
    { id: "ux", title: "UX‑Konzept & UI‑Design", image: Section2Img },
    { id: "divi", title: "WordPress mit Divi", image: Section3Img },
    { id: "seo", title: "SEO & Struktur", image: Section4Img },
    { id: "performance", title: "Performance & Mobil", image: Section5Img },
    { id: "galerie", title: "Referenzmodule & Cases", image: Section6Img },
  ],
};

export default function ProjectPage() {
  const project = mockProject;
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

  // Prevent background scroll when lightbox is open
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
      desc: "Industrie‑Website für Stahlbau: Klare Darstellung von Leistungen, Referenzen und Zertifizierungen – modern, mobil stark und SEO‑sauber.",
      bullets: [
        "Schneller Überblick über Segmente (Halle, Tragwerk, Sonderbau)",
        "Vertrauen durch Zertifikate & Referenzen",
        "Kontaktwege klar platziert",
      ],
    },
    ux: {
      title: "UX & UI",
      desc: "Strukturierte Nutzerführung mit Fokus auf Projektbeispiele. Reduzierte, robuste UI – passend zur Marke: solide, verlässlich, präzise.",
      bullets: [
        "Klarer Einstieg über Leistungssegmente",
        "Referenz‑Filter nach Branche/Umfang",
        "Komponenten für Wiederverwendung",
      ],
    },
    divi: {
      title: "WordPress mit Divi",
      desc: "Divi als modulare Basis: sauber konfigurierte Sektionen, globale Styles und Templates für Leistungen & Cases.",
      bullets: [
        "Globale Presets für Typo & Farben",
        "Leistungs‑ und Referenz‑Templates",
        "Saubere Editor‑Guidelines",
      ],
    },
    seo: {
      title: "SEO & Struktur",
      desc: "Onpage‑Grundlagen, semantische Headings und interne Verlinkung von Leistungen zu Referenzen – inklusive strukturierter Daten.",
      bullets: [
        "Schema.org für Organization & Product/Service",
        "Präzise Snippets & Alt‑Texte",
        "Interne Verlinkung & Breadcrumbs",
      ],
    },
    performance: {
      title: "Performance & Mobil",
      desc: "Saubere Media‑Handhabung, Lazy‑Loading, Caching & minimale CLS‑Risiken. Mobil klare Touch‑Targets und ruhige Layouts.",
      bullets: [
        "Bildoptimierung & WebP",
        "Caching & CDN‑Vorbereitung",
        "44px Touch‑Targets, klare CTAs",
      ],
    },
    galerie: {
      title: "Referenzen",
      desc: "Beispiele aus Stahlbau‑Projekten – von Hallenbau über Tragwerksanpassungen bis Sonderlösungen.",
      bullets: [
        "Kurzinfos je Projekt (Ort, Umfang)",
        "Bilder‑Serien & Highlights",
        "Anfrage‑CTA in Nähe der Inhalte",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Scholl Stahlbau – UI/UX, WordPress (Divi) & SEO | Referenzen"
        description="Case Study: Scholl Stahlbau – UX/UI, WordPress mit Divi, SEO und Performance. Klare Leistungssegmente, starke Referenzgalerie und mobil optimierte Nutzerführung."
        canonical="https://www.web-austria.at/referenzen/scholl/"
        ogImage="https://www.web-austria.at/assets/images/scholl-home.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Scholl Stahlbau – UI/UX, WordPress (Divi) & SEO | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Scholl Stahlbau – UX/UI, WordPress mit Divi, SEO und Performance. Klare Leistungssegmente, starke Referenzgalerie und mobil optimierte Nutzerführung."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/scholl/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Scholl Stahlbau – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="UX/UI, WordPress (Divi) und SEO – moderne Industrie‑Website mit klarer Struktur und starker Referenzgalerie." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/scholl/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/scholl-home.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Scholl Stahlbau – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="UX/UI, WordPress (Divi) und SEO – moderne Industrie‑Website mit klarer Struktur und starker Referenzgalerie." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/scholl-home.png" />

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
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/scholl/" },
              ],
            }),
          }}
        />
      </Head>

      <article className="bg-white">
        {/* Page title */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* left */}
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm text-[#19232D] tracking-wider">
                UI/UX, WordPress mit Divi, SEO, Performance
              </p>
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
                Für Scholl Stahlbau konzipierten und entwickelten wir eine robuste, vertrauensbildende Web‑Präsenz: klare Leistungssegmente, aussagekräftige Referenzen
                und eine moderne, mobile Nutzerführung. Die Website basiert auf WordPress mit Divi – modular aufgebaut, leicht erweiterbar und SEO‑sauber strukturiert.
              </p>
              {/* Optional external link; ersetzen, sobald live */}
              {/* <a target="_blank" href="#" className="inline-block text-[#0C2CE8] hover:underline underline">Zur Webseite</a> */}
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
                  Ziel war eine performante Industrie‑Website, die Kompetenz und Erfahrung sichtbar macht. Inhalte werden über wiederverwendbare Sektionen gepflegt
                  und leiten von den Leistungen direkt in passende Referenzen mit Kontaktmöglichkeit.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Webdesign aus?</h3>
                <p className="text-[#353546]">
                  Reduziertes, präzises UI mit starken Bildern und klarer Typografie. Divi‑Layouts sind konsistent über Presets definiert, wodurch Pflege und Ausbau unkompliziert bleiben.
                  Technisch setzen wir auf saubere Semantik, Bildoptimierung und ruhige Layouts für mobile Nutzung.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>UX‑Konzeption & UI‑Design</li>
                  <li>WordPress Entwicklung mit Divi</li>
                  <li>SEO‑Onpage & strukturierte Daten</li>
                  <li>Performance‑Optimierung</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress, PHP</li>
                  <li>Divi Theme (globale Presets)</li>
                  <li>Tailwind/SCSS je Modul</li>
                  <li>Bild‑Optimierung, Caching</li>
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
                { href: "#ux", label: "UX & UI" },
                { href: "#wordpress", label: "WordPress (Divi)" },
                { href: "#seo", label: "SEO" },
                { href: "#prozess", label: "Prozess" },
              ].map((i) => (
                <a key={i.href} href={i.href} className="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 text-sm bg-white hover:bg-gray-50">
                  {i.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* UX & UI */}
        <section id="ux" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">UX & UI</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Strukturiert, robust und markenkonform</h2>
              <p className="mt-3 text-[#353546]">
                Fokus auf Orientierung: Leistungssegmente, Projektbeispiele und Kontaktwege sind schnell erreichbar. Das Design transportiert die Markenwerte – Stabilität,
                Präzision und Vertrauen – mit klarer Typografie und ruhigen Layouts.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Segment‑Navigation mit klaren Einstiegen</li>
                <li>Referenzmodule mit Keyfacts</li>
                <li>Komponentenbibliothek für Konsistenz</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
              <Image src={Section2Img} alt="UX & UI" className="w-full h-auto" placeholder="empty" quality={100} unoptimized />
            </div>
          </div>
        </section>

        {/* WordPress & Divi */}
        <section id="wordpress" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-center justify-between">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">CMS</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">WordPress mit Divi – modular & pflegeleicht</h2>
                <p className="mt-3 text-[#353546]">
                  Divi‑Sektionen wurden als wiederverwendbare Bausteine angelegt: Hero, Leistungs‑Grids, Referenzen, FAQ und CTAs. Globale Presets stellen Typografie,
                  Farben und Abstände konsistent ein und erleichtern die Weiterentwicklung.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/wordpress-agentur-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Mehr über WordPress&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {t:'Globale Presets',d:'Typo, Farben, Spacing einheitlich'},
                {t:'Templates',d:'Leistung & Referenz konsistent'},
                {t:'Performance',d:'Bilder, Caching, wenig CLS'},
                {t:'Redaktion',d:'Guidelines für saubere Pflege'},
              ].map((f,i)=> (
                <div key={i} className="rounded-2xl bg-white border border-gray-200 p-5 shadow-sm">
                  <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">{['🎛️','🗂️','⚡','✍️'][i]}</div>
                  <h3 className="mt-3 font-semibold text-gray-900">{f.t}</h3>
                  <p className="mt-1 text-sm text-gray-600">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO */}
        <section id="seo" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">SEO</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Saubere Onpage‑Basis & klare Verlinkung</h2>
              <p className="mt-3 text-[#353546]">
                Semantische Struktur, präzise Snippets und strukturierte Daten. Leistungs‑ und Referenzseiten sind logisch verknüpft und stärken relevante Keywords
                entlang der Customer‑Journey.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Schema.org für Organization & Service</li>
                <li>Interne Verlinkung Leistung → Referenz</li>
                <li>Bild‑SEO und Core Web Vitals</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
              <Image src={Section4Img} alt="SEO & Struktur" className="w-full h-auto" placeholder="empty" quality={100} unoptimized />
            </div>
          </div>
        </section>

        {/* Prozess & Ergebnisse */}
        <section id="prozess" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Prozess</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Kickoff & Scope – Ziele, Segmente, Content</li>
                  <li>UX‑Flows & Wireframes – klare Pfade, CTAs</li>
                  <li>UI‑Design – Komponenten & Presets</li>
                  <li>Umsetzung in WordPress/Divi</li>
                  <li>SEO & Performance‑Feinschliff</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Ergebnisse</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Überzeugende Referenzgalerie mit Filtersicht</li>
                  <li>Klare Leistungssegmente mit schnellen Einstiegen</li>
                  <li>Pflegeleichte Module dank Divi‑Presets</li>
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
                        <h3 className="text-lg font-semibold text-gray-900">{sectionNotes[project.sections[lightbox.index].id]?.title || project.sections[lightbox.index].title}</h3>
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
              <Link href="/wordpress-agentur-wien" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">
                WordPress Agentur Wien
              </Link>
              <Link href="/website-kosten" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">
                Website‑Kosten berechnen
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
                <p className="mt-2 text-sm text-gray-700">Schneller Zugang zu Leistungssegmenten, überzeugende Referenzen und klare Kontaktwege – mit besonderem Fokus auf mobile Nutzung.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde WordPress mit Divi umgesetzt?</summary>
                <p className="mt-2 text-sm text-gray-700">Über modulare Sektionen, globale Presets und konsistente Templates – die Inhalte bleiben pflegeleicht und erweiterbar.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere Semantik, strukturierte Daten, präzise Snippets und durchdachte interne Verlinkung zwischen Leistungen und Referenzen.</p>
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
                        text: "Schneller Zugang zu Leistungssegmenten, überzeugende Referenzen und klare Kontaktwege – mit besonderem Fokus auf mobile Nutzung.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde WordPress mit Divi umgesetzt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Über modulare Sektionen, globale Presets und konsistente Templates – die Inhalte bleiben pflegeleicht und erweiterbar.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO berücksichtigt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Saubere Semantik, strukturierte Daten, präzise Snippets und durchdachte interne Verlinkung zwischen Leistungen und Referenzen.",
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
