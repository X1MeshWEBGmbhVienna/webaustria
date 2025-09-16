// pages/referenzen/alushaj.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";
import HeroImg from "../../../public/assets/images/al-1.png";
import Section1Img from "../../../public/assets/images/alush-1.png";
import Section2Img from "../../../public/assets/images/alush-2.png";
import Section3Img from "../../../public/assets/images/alush-3.png";
import Section4Img from "../../../public/assets/images/alush-4.png";
import Section5Img from "../../../public/assets/images/da-ger.png";

const mockProject = {
  title: "Alushaj Sanierungen & Installationen",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Ausgangslage", image: Section1Img },
    { id: "ux-ui", title: "UX‑Konzept & UI‑Design", image: Section2Img },
    { id: "acf", title: "WordPress & ACF Module", image: Section3Img },
    { id: "seo", title: "SEO & Content Struktur", image: Section4Img },
    { id: "beratung", title: "KMU Digital & Strategie", image: Section5Img },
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
      desc: "Lokales Handwerksunternehmen mit breitem Leistungsportfolio – Ziel: seriöser, moderner Auftritt mit klaren Kontaktwegen und starker Sichtbarkeit in Wien.",
      bullets: [
        "Schneller Zugang zu Notfall‑Services",
        "Leistungsübersicht ohne Überfrachtung",
        "Vertrauen durch Referenzen & Qualität",
      ],
    },
    "ux-ui": {
      title: "UX‑Konzept & UI",
      desc: "Klar gegliederte Informationsarchitektur, modulare Startseite und saubere Service‑Templates für Wiedererkennung.",
      bullets: [
        "Startseiten‑Module nach Nutzerintention",
        "CTA‑Leiste mit Notfallnummer mobil sticky",
        "Konsistente Komponenten & States",
      ],
    },
    acf: {
      title: "WordPress mit ACF",
      desc: "Flexibles System für Inhalte: wiederverwendbare Blöcke und klare Felder, damit das Team Inhalte selbst pflegt.",
      bullets: [
        "ACF Flexible Content für Sektionen",
        "Custom Post Types für Leistungen",
        "Saubere Rollen & Rechte",
      ],
    },
    seo: {
      title: "SEO & Struktur",
      desc: "Lokale Sichtbarkeit durch saubere Onpage‑Basis, strukturierte Daten und interne Verlinkung.",
      bullets: [
        "Schema.org für Local Business",
        "Optimierte Headlines & Copy",
        "Schnelle Ladezeiten mobil",
      ],
    },
    beratung: {
      title: "KMU Digital & Strategie",
      desc: "Beratung zu Förderung, Positionierung und Maßnahmenplan. Fokus: Leads und Seriosität.",
      bullets: [
        "Ist‑Analyse & Maßnahmenplan",
        "Förderberatung KMU Digital",
        "Tracking & Auswertung der Leads",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Alushaj Sanierungen & Installationen – Webdesign, WordPress & SEO | Referenzen"
        description="Case Study: Alushaj – UI/UX, WordPress mit ACF, SEO‑Setup und KMU Digital Beratung. Strukturierte Leistungen, klare CTAs und lokale Sichtbarkeit in Wien."
        canonical="https://www.web-austria.at/referenzen/alushaj/"
        ogImage="https://www.web-austria.at/assets/images/al-1.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Alushaj Sanierungen & Installationen – Webdesign, WordPress & SEO | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Alushaj – UI/UX, WordPress mit ACF, SEO‑Setup und KMU Digital Beratung. Strukturierte Leistungen, klare CTAs und lokale Sichtbarkeit in Wien."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/alushaj/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Alushaj – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="UI/UX, WordPress mit ACF, SEO und KMU Digital Beratung – moderner Auftritt für Handwerksbetrieb in Wien." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/alushaj/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/al-1.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Alushaj – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="UI/UX, WordPress mit ACF, SEO und KMU Digital Beratung – moderner Auftritt für Handwerksbetrieb in Wien." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/al-1.png" />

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
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/alushaj/" },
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
              <p className="text-sm text-[#19232D] tracking-wider">
                UI/UX, WordPress mit ACF, SEO, KMU Digital, Strategie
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
                Für den Wiener Handwerksbetrieb entwickelten wir einen vertrauenswürdigen, klar strukturierten Online‑Auftritt. Das Design ist reduziert und mobil stark, die Inhalte sind modular aufgebaut – mit Fokus auf schnelle Kontaktaufnahme und transparente Leistungsdarstellung.
              </p>
              <a
                target="_blank"
                href="https://d-alushaj.at/"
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
                  Ziel war ein seriöser Auftritt mit starker lokaler Präsenz. Die Struktur führt Nutzer:innen in drei Schritten zur Anfrage: Leistung wählen, Details erfassen, Kontakt aufnehmen. Inhalte sind über ACF pflegbar – von Startseiten‑Bühnen bis Referenzmodulen.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Webdesign aus?</h3>
                <p className="text-[#353546]">
                  Übersichtlich, kontrastreich, ohne Ablenkung. Die UI‑Komponenten (Hero, Leistungs‑Cards, Kontakt‑CTA, Testimonials) sind als Module angelegt. Technisch achten wir auf schnelle Ladezeiten, saubere Semantik und klare interne Verlinkung.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>UI/UX‑Konzeption & Design</li>
                  <li>WordPress Entwicklung mit ACF</li>
                  <li>SEO‑Grundlagen & Onpage</li>
                  <li>KMU Digital Beratung</li>
                  <li>Strategieberatung & Tracking</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress, PHP</li>
                  <li>ACF (Flexible Content)</li>
                  <li>Tailwind/SCSS je nach Modul</li>
                  <li>Performance & Schema.org</li>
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
                { href: "#wordpress", label: "WordPress & ACF" },
                { href: "#seo", label: "SEO" },
                { href: "#kmu", label: "KMU Digital" },
                { href: "#strategie", label: "Strategie" },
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
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Klar, vertrauenswürdig, mobil stark</h2>
              <p className="mt-3 text-[#353546]">
                Wir priorisieren die häufigsten Aufgaben: Leistungen vergleichen, Notfallnummer finden, Angebot anfragen. Das Design schafft Ruhe – mit klaren Hierarchien, guter Lesbarkeit und eindeutigen Interaktionen.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Service‑Navigation mit wenigen Haupteinstiegen</li>
                <li>Sticky Kontakt/CTA mobil</li>
                <li>Komponentenbibliothek für konsistentes UI</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
              <Image src={Section2Img} alt="UX & UI" className="w-full h-auto" placeholder="empty" quality={100} unoptimized />
            </div>
          </div>
        </section>

        {/* WordPress & ACF */}
        <section id="wordpress" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-center justify-between">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">CMS</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">WordPress mit ACF – modular & pflegeleicht</h2>
                <p className="mt-3 text-[#353546]">
                  Inhalte lassen sich über flexible ACF‑Blöcke verwalten: Hero, Leistungs‑Grid, Referenzen, FAQ und CTA. Das reduziert Pflegeaufwand und hält das Erscheinungsbild konsistent.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/wordpress-agentur-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Mehr über WordPress&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {t:'Flexible Blöcke',d:'Sektionen per Drag & Drop kombinieren'},
                {t:'CPT Leistungen',d:'Saubere Struktur für Services & Referenzen'},
                {t:'Performance',d:'Bildoptimierung, Caching, wenig CLS'},
                {t:'Sicherheit',d:'Rollenrechte, Backups, Updates'},
              ].map((f,i)=> (
                <div key={i} className="rounded-2xl bg-white border border-gray-200 p-5 shadow-sm">
                  <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">{['🧩','🗂️','⚡','🔒'][i]}</div>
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
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Lokale Sichtbarkeit mit sauberer Onpage‑Basis</h2>
              <p className="mt-3 text-[#353546]">
                Strukturierte Daten, interne Verlinkung und klare Inhalte sorgen für Sichtbarkeit in Wien. Wir setzen auf semantische Headings, präzise Snippets und performante Auslieferung.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>LocalBusiness Schema & Öffnungszeiten</li>
                <li>Service‑Landeseiten mit interner Verlinkung</li>
                <li>Bild‑SEO und Core Web Vitals</li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">
              <Image src={Section4Img} alt="SEO" className="w-full h-auto" placeholder="empty" quality={100} unoptimized />
            </div>
          </div>
        </section>

        {/* KMU Digital & Strategie */}
        <section id="kmu" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-center justify-between">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">Beratung</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">KMU Digital & Strategieberatung</h2>
                <p className="mt-3 text-[#353546]">
                  Von der Ist‑Analyse bis zum Maßnahmenplan: Wir unterstützen bei der Förderabwicklung und setzen priorisierte Schritte um – mit Fokus auf messbare Leads.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/services" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Unsere Leistungen&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[{k:'Leads',v:'+24%'},{k:'Anrufe',v:'+31%'},{k:'Ladezeit',v:'−28%'},{k:'Sichtbarkeit',v:'+19%'}].map((m)=> (
                <div key={m.k} className="rounded-2xl border border-gray-200 p-5 text-center bg-white">
                  <p className="text-xs uppercase text-gray-500">{m.k}</p>
                  <p className="text-2xl font-semibold text-gray-900">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Galerie */}
        <section id="galerie" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold">Galerie</h2>
                <p className="text-sm text-gray-600">Screens & Module aus dem Projekt</p>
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
                      priority
                      sizes="100vw"
                      placeholder="empty"
                      quality={100}
                      unoptimized
                    />
                  </div>
                  {/* Controls */}
                  <div className="absolute inset-0 flex items-center justify-between px-2">
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index - 1 + project.sections.length) % project.sections.length }))}
                      className="h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow"
                      aria-label="Vorheriges Bild"
                    >
                      ‹
                    </button>
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index + 1) % project.sections.length }))}
                      className="h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow"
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

        {/* Prozess */}
        <section id="strategie" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">So sind wir vorgegangen</h2>
              <p className="mt-2 text-gray-600">Pragmatisch, modular, mit klarem Fokus auf Leads.</p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t:'Briefing & Research', d:'Ziele, Zielgruppen, Leistungen' },
                { t:'UX & Content', d:'Sitemap, Templates, Microcopy' },
                { t:'UI & Dev', d:'Module, ACF, CMS' },
                { t:'Launch & Tracking', d:'QA, Analytics, Feinschliff' },
              ].map((c,i)=> (
                <div key={i} className="rounded-2xl bg-[#F6F7FB] border border-gray-200 p-6">
                  <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center text-lg border border-gray-200">{['🔍','✍️','🧱','🚀'][i]}</div>
                  <h3 className="mt-3 font-semibold text-gray-900">{c.t}</h3>
                  <p className="mt-1 text-sm text-gray-600">{c.d}</p>
                </div>
              ))}
            </div>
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
                <p className="mt-2 text-sm text-gray-700">Schnelle Kontaktaufnahme, klare Leistungsdarstellung und lokale Sichtbarkeit – mit besonderem Fokus auf mobile Nutzung.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde WordPress umgesetzt?</summary>
                <p className="mt-2 text-sm text-gray-700">Über ACF‑Module und Custom Post Types – Inhalte können ohne Code gepflegt und flexibel kombiniert werden.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere Semantik, lokale Schema‑Daten, klare interne Verlinkung und performante Auslieferung.</p>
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
                        text: "Schnelle Kontaktaufnahme, klare Leistungsdarstellung und lokale Sichtbarkeit – mit besonderem Fokus auf mobile Nutzung.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde WordPress umgesetzt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Über ACF‑Module und Custom Post Types – Inhalte können ohne Code gepflegt und flexibel kombiniert werden.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO berücksichtigt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Saubere Semantik, lokale Schema‑Daten, klare interne Verlinkung und performante Auslieferung.",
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
