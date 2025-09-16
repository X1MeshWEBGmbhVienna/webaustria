// pages/referenzen/pizzaboy.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

// Assets
import HeroImg from "../../../public/assets/images/pizz-1.png";
import Section1Img from "../../../public/assets/images/pi-1.png";
import Section2Img from "../../../public/assets/images/pi-2.png";
import Section3Img from "../../../public/assets/images/pi-ger3.png";
import Section4Img from "../../../public/assets/images/pi-4.png";
import Section5Img from "../../../public/assets/images/pi-5.png";

const projectConfig = {
  title: "Pizza Boy",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "speisekarte", title: "Digitale Speisekarte", image: Section2Img },
    { id: "ui-design", title: "UI‑Design & Komponenten", image: Section3Img },
    { id: "mehrsprachig", title: "Mehrsprachigkeit", image: Section4Img },
    { id: "responsive", title: "Mobile‑First & Performance", image: Section5Img },
  ],
};

export default function ProjectPage() {
  const project = projectConfig;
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
      desc: "Viele Gerichte, wechselnde Angebote und klarer Fokus auf Mobile – alles schnell auffindbar und appetitlich inszeniert.",
      bullets: [
        "Sofortiger Zugriff auf Speisekarte",
        "Klarer Weg zu Bestellung & Kontakt",
        "Lokale SEO‑Signale stärken",
      ],
    },
    speisekarte: {
      title: "Digitale Speisekarte",
      desc: "Strukturierte Karte mit Kategorien, Preisen und Specials. Bilder, Allergen‑Hinweise und logische Reihenfolge sorgen für Orientierung.",
      bullets: [
        "Kategorien & Filter (Pizza, Pasta, Drinks)",
        "Allergen‑Kennzeichnung & Optionen",
        "Aktions‑Badges für Tages‑Deals",
      ],
    },
    "ui-design": {
      title: "UI‑Design & CI",
      desc: "Logo‑Suite, Farbwelt und Typografie inspiriert vom Steinofen – warm, kräftig, kontraststark. Komponentenbibliothek für schnelle Pflege.",
      bullets: [
        "Logo, Design, Corporate Identity",
        "Tailwind‑Komponenten für Karten & Listen",
        "Barrierebewusste Typografie (AA)",
      ],
    },
    mehrsprachig: {
      title: "Mehrsprachig",
      desc: "Deutsch und Englisch vorbereitet – klare Umschaltung und konsistente Slugs. Inhalte zentral gepflegt, Texte wiederverwendbar.",
      bullets: [
        "Language Toggle oben rechts",
        "Kontextsensitive Labels",
        "SEO‑freundliche URL‑Struktur",
      ],
    },
    responsive: {
      title: "Mobile‑First & Performance",
      desc: "Schnelle Ladezeiten und verlässliche Layouts – auch unter Last. Bilder optimiert, Interaktionen großflächig und reaktionsschnell.",
      bullets: [
        "CLS vermeiden, feste Container",
        "Lazy Images & Priorities",
        "Touch‑Targets ≥ 44px",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Pizza Boy – Logo, CI, UI/UX, Tailwind, SEO | Referenzen"
        description="Case Study: Pizza Boy – Logo, Corporate Design, UI/UX, HTML & Tailwind CSS Entwicklung, Digitale Speisekarte, Mehrsprachig und lokale SEO."
        canonical="https://www.web-austria.at/referenzen/pizzaboy/"
        ogImage="https://www.web-austria.at/assets/images/pizz-1.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Pizza Boy – Logo, CI, UI/UX, Tailwind, SEO | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Pizza Boy – Logo, Corporate Design, UI/UX, HTML & Tailwind CSS Entwicklung, Digitale Speisekarte, Mehrsprachig und lokale SEO."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/pizzaboy/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Pizza Boy – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Logo, CI, UI/UX, Tailwind‑Entwicklung, digitale Speisekarte, Mehrsprachig und lokale SEO – alles aus einer Hand." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/pizzaboy/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/pizz-1.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pizza Boy – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="Logo, CI, UI/UX, Tailwind‑Entwicklung, digitale Speisekarte, Mehrsprachig und lokale SEO." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/pizz-1.png" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.web-austria.at/" },
                { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://www.web-austria.at/referenzen/" },
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/pizzaboy/" },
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
              <p className="text-sm text-[#19232D] tracking-wider">Logo, CI, UI/UX, Entwicklung</p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                Pizza Boy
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
                Pizza‑Liebe trifft auf präzises Digital‑Handwerk. Für das Restaurant PIZZABOY in Eisenstadt entwickelten wir Marke, Designsystem und eine
                performante Website: klare Navigation, appetitstarke Bildsprache und eine digitale Speisekarte, die auf jedem Gerät überzeugt – mehrsprachig, schnell und suchmaschinenfreundlich.
              </p>
              <a
                target="_blank"
                href="https://www.pizza-boy.at/"
                rel="noopener noreferrer"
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
                  Ziel war ein unverwechselbarer Markenauftritt mit schneller Auffindbarkeit der beliebtesten Gerichte. Die Informationsarchitektur ist bewusst reduziert: Kategorien, Specials und Kontakt sind sofort sichtbar – ideal für mobile Nutzer:innen.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Webdesign aus?</h3>
                <p className="text-[#353546]">
                  Wärmende Farbakzente, klare Typografie und ein komponentenbasiertes UI auf Tailwind CSS. Die Speisekarte lässt sich leicht pflegen und erweitert sich nahtlos – Aktionen, neue Gerichte oder saisonale Menüs können in wenigen Klicks ergänzt werden.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Logo & Corporate Design</li>
                  <li>UI/UX‑Konzeption & Designsystem</li>
                  <li>HTML & Tailwind CSS Entwicklung</li>
                  <li>Digitale Speisekarte</li>
                  <li>Mehrsprachigkeit (DE/EN)</li>
                  <li>SEO‑Grundlagen & Local SEO</li>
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
                { href: "#seo", label: "SEO & Local" },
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
                Für Pizza Boy entwickelten wir eine eigenständige Markenwelt: markantes Logo, warme Farbpalette und eine Typografie, die Lesbarkeit mit Charakter verbindet. Das Corporate Design schafft ein ruhiges, appetitliches Umfeld für Bilder und Speisenbeschreibungen.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Logo‑Suite für hell/dunkel, Favicon & Social</li>
                <li>Farbskala inkl. Kontrast‑Checks (AA)</li>
                <li>Typografie‑System für Überschriften & Fließtext</li>
                <li>Komponentenrichtlinien für Speisekarten‑Module</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
              <div className="relative h-64 sm:h-80">
                <Image src={Section3Img} alt="UI‑Komponenten & Branding" fill className="object-cover" quality={100} unoptimized />
              </div>
            </div>
          </div>
        </section>

        {/* SEO & Prozess */}
        <section id="seo" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-6 items-start">
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">SEO & Local</h2>
                <p className="mt-2 text-sm text-gray-700">Saubere Semantik, schnelle Auslieferung und klare interne Verlinkung. Lokale Signale für bessere Auffindbarkeit in Maps & Suche.</p>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Saubere Headings & strukturierte Daten</li>
                  <li>Komprimierte Bilder, Lazy Loading</li>
                  <li>Optimierte Kontakt & Öffnungszeiten</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Prozess</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Kickoff & Markenleitplanken</li>
                  <li>UX‑Flows & IA für Speisekarte</li>
                  <li>UI‑Design, Komponenten, Prototypen</li>
                  <li>HTML & Tailwind Implementierung</li>
                  <li>SEO‑Setup & Go‑Live</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Ergebnisse</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Schneller Zugriff auf Top‑Gerichte</li>
                  <li>Verbesserte mobile Nutzbarkeit</li>
                  <li>Markenkonsistenz über alle Touchpoints</li>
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
                <p className="mt-2 text-sm text-gray-700">Schnelle Orientierung, appetitliche Darstellung und eine klare Nutzerführung hin zu Speisekarte, Bestellung und Kontakt – mit besonderem Fokus auf mobile Nutzung.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere semantische Struktur, performante Auslieferung und klare interne Verlinkung. Lokale SEO‑Signale (Öffnungszeiten, Adresse, strukturierte Daten) verbessern die Sichtbarkeit.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Ist die Lösung erweiterbar?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja. Das Designsystem ist komponentenbasiert – neue Kategorien, Aktionen oder Sprachen lassen sich ohne Bruch ergänzen.</p>
              </details>
            </div>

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
                        text: "Schnelle Orientierung, appetitliche Darstellung und eine klare Nutzerführung hin zu Speisekarte, Bestellung und Kontakt – mit besonderem Fokus auf mobile Nutzung.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO berücksichtigt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Saubere semantische Struktur, performante Auslieferung und klare interne Verlinkung. Lokale SEO‑Signale (Öffnungszeiten, Adresse, strukturierte Daten) verbessern die Sichtbarkeit.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Ist die Lösung erweiterbar?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Ja. Das Designsystem ist komponentenbasiert – neue Kategorien, Aktionen oder Sprachen lassen sich ohne Bruch ergänzen.",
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
