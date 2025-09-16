// pages/projects/[slug].jsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";
import HeroImg from "../../../public/assets/images/ele-1.png";
import Section1Img from "../../../public/assets/images/e-1.png";
import Section2Img from "../../../public/assets/images/e-2.png";
import Section3Img from "../../../public/assets/images/e-3.png";
import Section4Img from "../../../public/assets/images/e-4.png";
import Section5Img from "../../../public/assets/images/e-5.png";

const mockProject = {
  title: "Elektro Kohlbacher",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "ux-konzept", title: "UX-Konzept & IA", image: Section2Img },
    { id: "ui-design", title: "UI-Design & Komponenten", image: Section3Img },
    { id: "wordpress", title: "WordPress + ACF Struktur", image: Section4Img },
    { id: "seo", title: "SEO & Local Sichtbarkeit", image: Section5Img },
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
      desc: "Handwerksbetrieb, viele Leistungsfelder und regionale Zielgruppen. Aufgabe: seriöser Auftritt, schnelle Orientierung und Kontaktanbahnung.",
      bullets: [
        "Mobile‑First Nutzung vor Ort",
        "Leistungen klar gruppieren",
        "Schneller Weg zu Angebot",
      ],
    },
    "ux-konzept": {
      title: "UX‑Konzept",
      desc: "Wir strukturieren nach Bedarfsfällen (Neuinstallation, Sanierung, Störung). Filterbare Leistungen und eindeutige Einstiege führen zügig zu Kontakt.",
      bullets: [
        "Sitemap mit 3 Haupteinstiegen",
        "FAQs für Einwände/Unsicherheiten",
        "Mikro‑Copy für Vertrauen",
      ],
    },
    "ui-design": {
      title: "UI‑Design",
      desc: "Klar, robust, zugänglich. Ein rasterbasiertes Layout mit markanten CTAs, Icon‑Sets für Leistungsblöcke und ruhiger Typografie.",
      bullets: [
        "Komponenten (Cards, Feature‑Listen)",
        "AA‑Kontrast & klare CTAs",
        "Dezente Motion für Feedback",
      ],
    },
    wordpress: {
      title: "WordPress & ACF",
      desc: "Inhalte wurden modular mit ACF aufgebaut: Leistungen, Referenzen, Team und Kontakt‑Module lassen sich flexibel kombinieren.",
      bullets: [
        "Custom Post Types für Leistungen",
        "ACF Flexible Content‑Blöcke",
        "Saubere Medienspezifika & Alt‑Texte",
      ],
    },
    seo: {
      title: "SEO & Local",
      desc: "Lokale Sichtbarkeit durch strukturierte Daten, klare interne Verlinkung und optimierte Ladezeiten – besonders wichtig für mobile Nutzer.",
      bullets: [
        "LocalBusiness Schema & FAQs",
        "PageSpeed & Bildgrößen",
        "Gezielte Landingpages je Leistung",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Elektro Kohlbacher – Webdesign, WordPress & SEO | Referenzen"
        description="Case Study: Elektro Kohlbacher – klare UX, modularer WordPress‑Aufbau mit ACF und lokale SEO für einen Elektrotechnikbetrieb."
        canonical="https://www.web-austria.at/referenzen/elektro/"
        ogImage="https://www.web-austria.at/assets/images/ele-1.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Elektro Kohlbacher – Webdesign, WordPress & SEO | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Elektro Kohlbacher – klare UX, modularer WordPress‑Aufbau mit ACF und lokale SEO für einen Elektrotechnikbetrieb."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/elektro/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Elektro Kohlbacher – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Klarer Webauftritt für Elektrotechnik: UX‑Konzept, UI‑Design, WordPress mit ACF und Local SEO." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/elektro/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/ele-1.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Elektro Kohlbacher – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="UX, WordPress (ACF) und Local SEO für einen Elektrotechnikbetrieb." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/ele-1.png" />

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
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/elektro/" },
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
                UI/UX Design, WordPress (ACF), SEO
              </p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                Elektro Kohlbacher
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
                Klarer Auftritt für verlässliche Technik. Für den Elektrotechnikbetrieb entwickelten wir einen modernen, mobil optimierten Webauftritt
                mit strukturierter Leistungsdarstellung, starker visueller Führung und klaren Kontaktwegen – maßgeschneidert für regionale Zielgruppen.
              </p>
              <a
                target="_blank"
                href="https://elektro-kohlbacher.at/"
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
                  Ziel war ein seriöses, schnelles und pflegeleichtes Setup. Nutzer:innen finden Leistungen nach Anwendungsfall und gelangen ohne Umwege zur Anfrage.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Webdesign aus?</h3>
                <p className="text-[#353546]">
                  Reduziertes, robustes Design mit klaren CTAs, Icon‑unterstützten Leistungsblöcken und durchgängiger Typografie. Der modulare Aufbau erlaubt
                  einfache Erweiterungen, etwa zusätzliche Services oder Referenzen.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>UX‑Konzeption & Informationsarchitektur</li>
                  <li>UI‑Design & Komponentenbibliothek</li>
                  <li>WordPress Entwicklung mit ACF</li>
                  <li>SEO‑Grundlagen & Local SEO</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress + ACF</li>
                  <li>Tailwind/SCSS Komponenten</li>
                  <li>Bild‑Optimierung</li>
                  <li>Tracking & Consent vorbereitet</li>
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
                { href: "#leistungen", label: "Leistungen" },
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

        {/* Leistungsübersicht */}
        <section id="leistungen" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">Überblick</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Leistungen & Komponenten</h2>
              <p className="mt-3 text-[#353546]">
                Von der Struktur bis zur Auslieferung: Wir konzipierten die Inhalte, entwickelten eine leichtgewichtige Komponentenbibliothek und sorgten für
                schnelle Ladezeiten – gerade mobil.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Leistungsseiten mit FAQ & Kontakt‑CTA</li>
                <li>Referenzen als Vertrauenstreiber</li>
                <li>Team & Notfall‑Hinweise klar platziert</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900">Kennzahlen & Fokus</h3>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-white p-3 border border-gray-200"><span className="text-gray-500">LCP mobil</span><p className="text-gray-900 font-semibold">≤ 2,5s</p></div>
                <div className="rounded-lg bg-white p-3 border border-gray-200"><span className="text-gray-500">Kontakt klicks</span><p className="text-gray-900 font-semibold">+30%</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* WordPress */}
        <section id="wordpress" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">CMS</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">WordPress + ACF</h2>
              <p className="mt-3 text-[#353546]">
                Inhalte werden über ACF‑Module gepflegt. So bleiben Seiten konsistent, erweiterbar und für das Team leicht wartbar – ohne Abhängigkeit von Page‑Buildern.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Flexible Content‑Blöcke (Hero, Features, FAQs)</li>
                <li>Custom Post Types für Leistungen & Referenzen</li>
                <li>Saubere Mediathek und Alt‑Text‑Guidelines</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white">
              <div className="relative h-64">
                <Image src={Section4Img} alt="WordPress & ACF" fill className="object-cover" placeholder="empty" quality={100} unoptimized />
              </div>
            </div>
          </div>
        </section>

        {/* SEO */}
        <section id="seo" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white order-2 md:order-1">
              <div className="relative h-64">
                <Image src={Section5Img} alt="SEO & Local" fill className="object-cover" placeholder="empty" quality={100} unoptimized />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="uppercase text-xs tracking-wider text-blue-600">Sichtbarkeit</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">SEO & Local</h2>
              <p className="mt-3 text-[#353546]">
                Strukturierte Inhalte, lokale Signale und saubere Technik: Wir fokussierten Suchintentionen (z. B. Installation, Störung, Beratung) und stellten die wichtigsten Kontaktwege präsent dar.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>LocalBusiness Markup & FAQPage</li>
                <li>Interne Verlinkung zwischen Leistungsseiten</li>
                <li>Bildkompression & Lazy‑Loading</li>
              </ul>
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
                { t:'Briefing & Research', d:'Ziele, Zielgruppen, Leistungsportfolio' },
                { t:'UX & Content', d:'Sitemap, Wireframes, Microcopy' },
                { t:'UI & Dev', d:'Komponenten, WordPress + ACF' },
                { t:'Launch & Tracking', d:'QA, Performance, Local SEO' },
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

        {/* Galerie mit Lightbox */}
        <section id="galerie" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold">Galerie</h2>
                <p className="text-sm text-gray-600">Screens & Module in der Übersicht</p>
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
                <p className="mt-2 text-sm text-gray-700">Schnelle Orientierung, klare Leistungsdarstellung und direkte Kontaktwege – mit Fokus auf mobile Nutzung.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Lokale Signale, strukturierte Daten und interne Verlinkung. Performante Auslieferung und zugängliche Bilder.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Ist die Lösung erweiterbar?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja. Dank ACF‑Modulen lassen sich weitere Leistungsbereiche oder Referenzen ohne Bruch ergänzen.</p>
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
                        text: "Schnelle Orientierung, klare Leistungsdarstellung und direkte Kontaktwege – mit Fokus auf mobile Nutzung.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO berücksichtigt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Lokale Signale, strukturierte Daten und interne Verlinkung. Performante Auslieferung und zugängliche Bilder.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Ist die Lösung erweiterbar?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Ja. Dank ACF‑Modulen lassen sich weitere Leistungsbereiche oder Referenzen ohne Bruch ergänzen.",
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
