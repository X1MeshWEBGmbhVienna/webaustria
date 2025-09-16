// pages/referenzen/notrufe.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

// Images
import HeroImg from "../../../public/assets/images/no-1.png";
import Section1Img from "../../../public/assets/images/not-1.png";
import Section2Img from "../../../public/assets/images/not-2.png";
import Section3Img from "../../../public/assets/images/not-3.png";
import Section4Img from "../../../public/assets/images/not-4.png";
import Section5Img from "../../../public/assets/images/not-5.png";
import Section6Img from "../../../public/assets/images/not-6.png";

const mockProject = {
  title: "Notruf Niederösterreich",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "ux-konzept", title: "UX‑Konzept & IA", image: Section2Img },
    { id: "ui-design", title: "UI‑Design & Komponenten", image: Section3Img },
    { id: "wordpress", title: "WordPress (Divi) & Module", image: Section4Img },
    { id: "seo", title: "SEO & Performance", image: Section5Img },
    { id: "einsatzflow", title: "Einsatz‑ & Kontaktflow", image: Section6Img },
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
      desc: "Einsatzkritische Informationen müssen barrierearm, klar und schnell zugänglich sein – mobil und Desktop.",
      bullets: [
        "Sofort sichtbare Notfall‑CTAs",
        "Klarer Pfad zu Hilfe & Info",
        "Hohe Lesbarkeit unter Stress",
      ],
    },
    "ux-konzept": {
      title: "UX‑Konzept",
      desc: "Informationsarchitektur nach Situationen (Notfall, Beratung, Ausbildung). Primäre CTAs und eindeutige Orientierung je Seite.",
      bullets: [
        "Sticky Notfall‑Leiste mobil",
        "Sitemap mit 3 Haupteinstiegen",
        "Mikro‑Copy für Sicherheit",
      ],
    },
    "ui-design": {
      title: "UI‑Design",
      desc: "Reduziertes, seriöses Interface mit starken Kontrasten, klarer Typografie und dezenten Status‑Rückmeldungen.",
      bullets: [
        "Komponenten: Cards, Alerts, CTA‑Blöcke",
        "AA/AAA‑Kontraste im Fokus",
        "Rastersystem für Ruhe",
      ],
    },
    wordpress: {
      title: "WordPress (Divi)",
      desc: "Modularer Aufbau in Divi: wiederverwendbare Sektionen, saubere Abstände und globale Styles für konsistente Pflege.",
      bullets: [
        "Globale Tokens (Farben/Typo)",
        "Sektionen als Divi‑Module",
        "Medienpflege mit Alt‑Texten",
      ],
    },
    seo: {
      title: "SEO & Performance",
      desc: "Technische SEO‑Basis, klare Headings, strukturierte Daten und performante Medienauslieferung.",
      bullets: [
        "Meta/OG & strukturierte Daten",
        "Bild‑Optimierung & Lazyload",
        "Interne Verlinkung je Bereich",
      ],
    },
    einsatzflow: {
      title: "Einsatz‑ & Kontaktflow",
      desc: "Schnell von der Landung zur passenden Aktion: Notruf, Rückruf, Kontaktformular – klar priorisiert und gut erreichbar.",
      bullets: [
        "Above‑the‑fold Notfall‑CTA",
        "Kurzer Formular‑Flow",
        "Tracking für Abbruchpunkte",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Notruf Niederösterreich – UI/UX, WordPress (Divi) & SEO | Referenzen"
        description="Case Study: Notruf Niederösterreich – UI/UX‑Konzept, WordPress‑Entwicklung mit Divi und SEO‑Grundlagen für einen einsatzkritischen, barrierearmen Webauftritt."
        canonical="https://www.web-austria.at/referenzen/notrufe/"
        ogImage="https://www.web-austria.at/assets/images/no-1.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Notruf Niederösterreich – UI/UX, WordPress (Divi) & SEO | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Notruf Niederösterreich – UI/UX‑Konzept, WordPress‑Entwicklung mit Divi und SEO‑Grundlagen für einen einsatzkritischen, barrierearmen Webauftritt."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/notrufe/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Notruf Niederösterreich – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="UI/UX, WordPress (Divi) und SEO für einen klaren, performanten und barrierearmen Auftritt – einsatzbereit auf allen Geräten." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/notrufe/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/no-1.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Notruf Niederösterreich – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="UI/UX, WordPress (Divi) und SEO für einen klaren, performanten und barrierearmen Auftritt." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/no-1.png" />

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
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/notrufe/" },
              ],
            }),
          }}
        />
      </Head>

      <article className="bg-white">
        {/* Page title */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm text-[#19232D] tracking-wider">UI/UX, WordPress (Divi), SEO</p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">{project.title}</h1>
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
                Einsatzkritische Informationen, schnell und verlässlich. Für Notruf Niederösterreich entwickelten wir einen ruhigen, klar strukturierten
                Webauftritt mit starker Nutzerführung – von Notfall‑CTA bis Kontakt. Das Setup kombiniert UI/UX‑Exzellenz mit einem skalierbaren WordPress‑
                System auf Divi‑Basis und einer soliden SEO‑Grundlage.
              </p>
              <span aria-disabled className="inline-block text-[#0C2CE8] opacity-80 cursor-not-allowed">Noch in der Programmierung</span>
            </div>
          </div>
        </section>

        {/* Project overview & services */}
        <section className="bg-[#F6F7FB] py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-2xl font-semibold">Projektüberblick</h2>
                <p className="text-[#353546]">
                  Ziel war ein performanter, barrierearmer Auftritt mit klarer Orientierung und eindeutigen Handlungsoptionen. Inhalte sind modular aufgebaut
                  und lassen sich in Divi effizient pflegen – ideal für Erweiterungen und Einsatz‑Aktualisierungen.
                </p>
                <h3 className="text-xl font-semibold mt-6">Design & Struktur</h3>
                <p className="text-[#353546]">
                  Ein ruhiges, seriöses Design mit starker Typografie, sichtbaren CTAs und konsistenter Komponentenlogik. Das fördert Vertrauen und reduziert
                  kognitive Last – gerade in stressigen Situationen.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>UX‑Konzeption & Informationsarchitektur</li>
                  <li>UI‑Design & Komponenten</li>
                  <li>WordPress Entwicklung (Divi Theme)</li>
                  <li>SEO‑Grundlagen & Performance</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress</li>
                  <li>Divi Theme</li>
                  <li>Structured Data & Meta</li>
                  <li>Bild‑Optimierung</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* Hero banner */}
        <div className="w-full h-[300px] sm:h-[400px] md:h-[900px] relative mb-3">
          <Image src={project.heroImage} alt={project.title} fill style={{ objectFit: "cover" }} placeholder="empty" quality={100} unoptimized />
        </div>

        {/* Local in-page nav */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
            <div className="flex flex-wrap gap-2">
              {[
                { href: "#branding", label: "Branding & CI" },
                { href: "#wordpress", label: "WordPress" },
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

        {/* Branding & CI */}
        <section id="branding" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">Branding</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Einsatzklar, barrierearm, vertrauensbildend</h2>
              <p className="mt-3 text-[#353546]">
                Für Notruf Niederösterreich setzten wir auf eine ruhige, funktionale Bildsprache. Die Farbwelt unterstützt Orientierung, Kontraste sind bewusst
                stark gewählt. Typografie bleibt konsequent gut lesbar – auch in Bewegung oder unter Stress.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Farb-/Typo‑System mit AA/AAA‑Checks</li>
                <li>Komponentenrichtlinien für konsistente Seiten</li>
                <li>Klares Icon‑/Statuskonzept</li>
                <li>Barrierebewusste Interaktionen</li>
              </ul>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4">
                {[{h:'#0C2CE8',n:'Primary'},{h:'#0A1733',n:'Ink'},{h:'#ECEDF0',n:'Cloud'},{h:'#00BFA6',n:'Accent'}].map((c)=> (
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
                <p className="text-sm text-gray-700">Komponentenbibliothek mit wiederverwendbaren Sektionen (Hero, Leistungs‑Grid, Hinweise, CTA) für schnelle Pflege und konsistentes Wachstum.</p>
              </div>
            </div>
          </div>
        </section>

        {/* WordPress & Divi */}
        <section id="wordpress" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">WordPress</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Modular mit Divi – einfach skalierbar</h2>
              <p className="mt-3 text-[#353546]">
                Das CMS wurde mit Divi so konfiguriert, dass Inhalte in klaren Bausteinen gepflegt werden: wiederverwendbare Sektionen, globale Styles
                und definierte Abstände. So bleibt die Wartung effizient – und Erweiterungen gelingen ohne Bruch im Design.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Globale Farb-/Typo‑Tokens</li>
                <li>Sektionen als Divi‑Module</li>
                <li>Saubere Media‑Library (Alt‑Texte, Benennungen)</li>
                <li>Kontakt/CTA klar strukturiert</li>
              </ul>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white">
              <Image src={Section4Img} alt="Divi Module" className="w-full h-auto" placeholder="empty" quality={100} unoptimized />
            </div>
          </div>
        </section>

        {/* SEO */}
        <section id="seo" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">SEO</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Strukturiert, performant, verständlich</h2>
              <p className="mt-3 text-[#353546]">
                Saubere Semantik, verständliche Überschriftenhierarchie und strukturierte Daten sorgen für Sichtbarkeit. Medien werden optimiert ausgeliefert,
                interne Verlinkung lenkt sinnvoll zwischen Bereichen.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Meta/OG gepflegt, JSON‑LD für FAQ/Organisation</li>
                <li>Bildgrößen & Lazyload optimiert</li>
                <li>Interne Verlinkung je Use‑Case</li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-700">Mobilnutzung priorisiert: klare CTAs, ausreichend große Touch‑Targets und stabile Layouts ohne CLS.</p></div>
              <div className="rounded-xl border border-gray-200 p-4"><p className="text-sm text-gray-700">Sprechende URLs und konsistente Breadcrumbs erleichtern Orientierung und Crawling.</p></div>
            </div>
          </div>
        </section>

        {/* Prozess */}
        <section id="prozess" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">Prozess</h2>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              {[{t:'Discovery & IA',d:'Ziele, Zielgruppen, Szenarien. Sitemap & Flows nach Situationen.'},{t:'UI‑Design',d:'Komponenten, States, CTAs. Barrierearmut und Lesbarkeit im Fokus.'},{t:'WordPress (Divi)',d:'Module, globale Styles, Medienpflege. Klarer Pflegeprozess.'},{t:'SEO & QA',d:'Onpage‑Checks, strukturierte Daten, Performance‑Feinschliff.'}].map((i)=> (
                <div key={i.t} className="rounded-2xl bg-white border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900">{i.t}</h3>
                  <p className="mt-2 text-sm text-gray-700">{i.d}</p>
                </div>
              ))}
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
              <Link href="/referenzen" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Referenzen Übersicht</Link>
              <Link href="/webdesign-und-entwicklungsdienste" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Webdesign & Entwicklung</Link>
              <Link href="/website-kosten" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Website‑Kosten berechnen</Link>
              <Link href="/blog/warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Blog: Mobile Optimierung</Link>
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
                <summary className="cursor-pointer font-medium text-gray-900">Welche Ziele standen im Fokus?</summary>
                <p className="mt-2 text-sm text-gray-700">Klare Orientierung, barrierearme Bedienung und schnelle Handlungsoptionen – mit besonderem Fokus auf mobile Nutzung.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere Semantik, strukturierte Daten und performante Auslieferung. Interne Verlinkung sorgt für klare Pfade und Auffindbarkeit.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Ist die Seite leicht erweiterbar?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja. Dank Divi‑Modulen lassen sich neue Sektionen konsistent ergänzen – ohne zusätzlichen Design‑Overhead.</p>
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
                      name: "Welche Ziele standen im Fokus?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Klare Orientierung, barrierearme Bedienung und schnelle Handlungsoptionen – mit besonderem Fokus auf mobile Nutzung.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO berücksichtigt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Saubere Semantik, strukturierte Daten und performante Auslieferung. Interne Verlinkung sorgt für klare Pfade und Auffindbarkeit.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Ist die Seite leicht erweiterbar?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Ja. Dank Divi‑Modulen lassen sich neue Sektionen konsistent ergänzen – ohne zusätzlichen Design‑Overhead.",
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
