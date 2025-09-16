// pages/referenzen/marku.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

// Assets (MARKU)
import HeroImg from "../../../public/assets/images/mark-ref.png";
import Gal1 from "../../../public/assets/images/ma-1.png";
import Gal2 from "../../../public/assets/images/ma-2.png";
import Gal3 from "../../../public/assets/images/ma-3.png";
import Gal4 from "../../../public/assets/images/ma-4.png";
import Gal5 from "../../../public/assets/images/ma-5.png";
import Gal6 from "../../../public/assets/images/marku.png";
import Gal7 from "../../../public/assets/images/marku1.png";
import Gal8 from "../../../public/assets/images/mark-1.png";

const project = {
  title: "MARKU Steuerberatung",
  heroImage: HeroImg,
  sections: [
    { id: "branding", title: "Branding & CI", image: Gal6 },
    { id: "ux", title: "UX‑Konzept & IA", image: Gal1 },
    { id: "ui", title: "UI‑Design & Komponenten", image: Gal2 },
    { id: "acf", title: "WordPress mit ACF", image: Gal3 },
    { id: "seo", title: "SEO & Performance", image: Gal4 },
    { id: "module", title: "Seitenmodule & Cases", image: Gal5 },
    { id: "detail", title: "Detailseiten & Inhalte", image: Gal7 },
    { id: "visuals", title: "Marken‑Visuals", image: Gal8 },
  ],
};

export default function ProjectPage() {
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
  }, [lightbox.open]);

  useEffect(() => {
    const original = document.body.style.overflow;
    if (lightbox.open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original || "";
    };
  }, [lightbox.open]);

  const notes: Record<string, { title: string; desc: string; bullets: string[] }> = {
    branding: {
      title: "Logo, Farbwelt & Tonalität",
      desc: "Zeitgemäßes Erscheinungsbild für eine Steuerberatung, die Vertrauen, Klarheit und Persönlichkeit ausstrahlt.",
      bullets: [
        "Logo‑Suite für hell/dunkel, Favicon & Social",
        "Farbpalette inkl. Kontrast‑Checks (AA)",
        "Typografie‑System für Headline & Fließtext",
      ],
    },
    ux: {
      title: "UX‑Konzept",
      desc: "Sitemap mit klaren Einstiegen (Leistungen, Team, Kontakt) und kurzen Wegen zur Anfrage.",
      bullets: [
        "Kontakt & Termin prominent platziert",
        "Strukturierte Leistungsübersicht",
        "Nutzerführung für Privat/Unternehmen",
      ],
    },
    ui: {
      title: "UI‑Design",
      desc: "Reduzierte, seriöse UI mit modularen Komponenten. Visuelle Ruhe, klare CTAs, hochlesbare Typo.",
      bullets: [
        "Komponentenbibliothek (Cards, Tabellen, FAQs)",
        "Barrierearme Kontraste",
        "Micro‑Interactions dezent eingesetzt",
      ],
    },
    acf: {
      title: "WordPress + ACF",
      desc: "Flexibles CMS mit Custom Post Types, wiederverwendbaren ACF‑Blöcken und sauberer Rollenverwaltung.",
      bullets: [
        "Custom Blöcke für Seitenmodule",
        "ACF Felder für Inhalte & SEO",
        "Pflegeleicht, erweiterbar, sicher",
      ],
    },
    seo: {
      title: "SEO & Performance",
      desc: "Onpage‑Optimierung, strukturierte Daten, interne Verlinkung und performante Auslieferung.",
      bullets: [
        "Schema.org & saubere Meta",
        "Bildpflege, Alt‑Texte, Lazy Loading",
        "CLS vermeiden, Caching nutzen",
      ],
    },
    module: {
      title: "Seitenmodule",
      desc: "Wiederverwendbare Module für Case‑Teaser, Team, Leistungen und Wissensbeiträge.",
      bullets: [
        "Hero, Statistiken, FAQs",
        "Kontakt & Terminmodule",
        "Referenzen‑Teaser",
      ],
    },
    detail: {
      title: "Detailseiten",
      desc: "Klare Struktur: Above‑the‑fold Essentials, kurze Benefits, FAQ und Next Steps.",
      bullets: [
        "Interne Links zu verwandten Themen",
        "CTA‑Platzierung konsistent",
        "Lesbare Absätze & Checklisten",
      ],
    },
    visuals: {
      title: "Marken‑Visuals",
      desc: "Ikonografie und Bildsprache, die Seriosität und Zugänglichkeit verbindet.",
      bullets: [
        "Illustrationen & Piktogramme",
        "Bildstil für Website & Social",
        "Vorlagen für Präsentationen",
      ],
    },
  };

  return (
    <>
      <Seo
        title="MARKU Steuerberatung – Branding, UI/UX, WordPress (ACF), SEO | Referenzen"
        description="Case Study: MARKU Steuerberatung – Logo & CI, UX/UI‑Design, WordPress mit ACF, SEO & Performance. Klarer Auftritt, schnelle Orientierung, mehr Anfragen."
        canonical="https://www.web-austria.at/referenzen/marku/"
        ogImage="https://www.web-austria.at/assets/images/mark-ref.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>MARKU Steuerberatung – Branding, UI/UX, WordPress (ACF), SEO | Referenzen</title>
        <meta
          name="description"
          content="Case Study: MARKU Steuerberatung – Logo & CI, UX/UI‑Design, WordPress mit ACF, SEO & Performance. Klarer Auftritt, schnelle Orientierung, mehr Anfragen."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/marku/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="MARKU Steuerberatung – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Branding, UX/UI, WordPress (ACF) und SEO für eine moderne Steuerberatung aus Wien." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/marku/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/mark-ref.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MARKU Steuerberatung – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="Branding, UX/UI, WordPress (ACF) und SEO – klar, seriös, nutzerfreundlich." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/mark-ref.png" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.web-austria.at/" },
                { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://www.web-austria.at/referenzen/" },
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/marku/" },
              ],
            }),
          }}
        />
      </Head>

      <article className="bg-white">
        {/* Title */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm text-[#19232D] tracking-wider">Logo & CI, UI/UX, WordPress (ACF), SEO</p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">{project.title}</h1>
              <nav aria-label="Brotkrumen" className="text-sm text-gray-500">
                <ol className="inline-flex items-center gap-2">
                  <li><Link href="/" className="hover:text-gray-700">Startseite</Link></li>
                  <li aria-hidden>›</li>
                  <li><Link href="/referenzen" className="hover:text-gray-700">Referenzen</Link></li>
                  <li aria-hidden>›</li>
                  <li aria-current="page" className="text-gray-700">{project.title}</li>
                </ol>
              </nav>
              <p className="text-sm md:text-base text-[#353546] ">
                Moderner Webauftritt für eine Steuerberatung in Wien – seriös, klar und nutzerfreundlich. Wir entwickelten Branding, UX/UI‑Design und eine
                flexible WordPress‑Lösung mit ACF. Die Struktur macht Inhalte schnell auffindbar und führt konsequent zur Anfrage.
              </p>
              <a target="_blank" href="https://www.marku-steuerberatung.wien/" className="inline-block text-[#0C2CE8] hover:underline underline">Zur Webseite</a>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="bg-[#F6F7FB] py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-2xl font-semibold">Projektüberblick</h2>
                <p className="text-[#353546]">Ziel: Ein performanter, vertrauensvoller Auftritt mit klarer Struktur und kurzen Wegen zur Kontaktaufnahme. Inhalte sind modular aufgebaut, damit das Team die Seite eigenständig erweitern kann.</p>
                <h3 className="text-xl font-semibold mt-6">Fokus</h3>
                <p className="text-[#353546]">Markenkonsistenz, Lesbarkeit, SEO‑Grundlagen und ein CMS, das ohne Aufwand neue Leistungen, Cases und Team‑Infos ermöglicht.</p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Logo, Design & Corporate Identity</li>
                  <li>UX‑Konzeption & UI‑Design</li>
                  <li>WordPress Entwicklung mit ACF</li>
                  <li>SEO‑Basics & Performance</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress, ACF</li>
                  <li>Tailwind CSS / SCSS</li>
                  <li>Schema & Meta</li>
                  <li>Image‑Optimierung</li>
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* Hero banner */}
        <div className="w-full h-[300px] sm:h-[400px] md:h-[900px] relative mb-3">
          <Image src={project.heroImage} alt={project.title} fill style={{ objectFit: "cover" }} placeholder="empty" quality={100} unoptimized />
        </div>

        {/* Local nav */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
            <div className="flex flex-wrap gap-2">
              {[
                { href: "#branding", label: "Branding & CI" },
                { href: "#ux-ui", label: "UX/UI" },
                { href: "#wordpress", label: "WordPress (ACF)" },
                { href: "#seo", label: "SEO" },
                { href: "#prozess", label: "Prozess" },
              ].map((i) => (
                <a key={i.href} href={i.href} className="inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 text-sm bg-white hover:bg-gray-50">{i.label}</a>
              ))}
            </div>
          </div>
        </section>

        {/* Branding & CI */}
        <section id="branding" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">Branding</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">{notes.branding.title}</h2>
              <p className="mt-3 text-[#353546]">{notes.branding.desc}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                {notes.branding.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            </div>
            <div className="relative w-full h-72 md:h-96 bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
              <Image src={Gal6} alt="Branding & CI – MARKU" fill className="object-cover" placeholder="empty" quality={100} unoptimized />
            </div>
          </div>
        </section>

        {/* UX/UI */}
        <section id="ux-ui" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">UX & UI</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">{notes.ux.title}</h2>
              <p className="mt-3 text-[#353546]">{notes.ux.desc}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                {notes.ux.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">{notes.ui.title}</h3>
              <p className="mt-2 text-[#353546]">{notes.ui.desc}</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                {notes.ui.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[Gal1, Gal2, Gal7, Gal8].map((img, i) => (
                <div key={i} className="relative h-40 md:h-48 rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                  <Image src={img} alt={`UX/UI – ${i}`} fill className="object-cover" placeholder="empty" quality={100} unoptimized />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WordPress (ACF) */}
        <section id="wordpress" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-center justify-between">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">CMS</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">{notes.acf.title}</h2>
                <p className="mt-3 text-[#353546]">{notes.acf.desc}</p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/wordpress-agentur-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Mehr über WordPress&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {t:'Custom Blöcke',d:'Module für Seiten & Cases'},
                {t:'SEO‑Toolkit',d:'Meta, Schema & interne Links'},
                {t:'Performance',d:'Lazy Images, geringe CLS, Caching'},
                {t:'Security & Pflege',d:'Updates, Backups, Rollenrechte'},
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

        {/* SEO */}
        <section id="seo" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">SEO</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">{notes.seo.title}</h2>
              <p className="mt-3 text-[#353546]">{notes.seo.desc}</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                {notes.seo.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            </div>
            <div className="relative w-full h-72 md:h-96 bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
              <Image src={Gal4} alt="SEO & Performance – MARKU" fill className="object-cover" placeholder="empty" quality={100} unoptimized />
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
                { t:'Briefing & Research', d:'Ziele, Zielgruppen, Use‑Cases' },
                { t:'UX & Content', d:'Sitemap, Wireframes, Microcopy' },
                { t:'UI & Dev', d:'Komponenten, ACF, Templates' },
                { t:'Launch & Tracking', d:'QA, Schema, Analytics' },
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
                    <Image src={sec.image} alt={`${project.title} – ${sec.title}`} fill className="object-cover" placeholder="empty" quality={100} unoptimized />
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
                  <div className="absolute inset-0 flex items-center justify-between p-2 pointer-events-none">
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index - 1 + project.sections.length) % project.sections.length }))}
                      aria-label="Vorheriges Bild"
                      className="pointer-events-auto h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow"
                    >
                      ‹
                    </button>
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index + 1) % project.sections.length }))}
                      aria-label="Nächstes Bild"
                      className="pointer-events-auto h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow"
                    >
                      ›
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Links & CTA */}
        <section className="bg-white py-14">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">Nächste Schritte</h2>
            <p className="mt-2 text-[#353546]">Mehr Einblicke und passende Leistungen:</p>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/referenzen" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Referenzen Übersicht</Link>
              <Link href="/webdesign-und-entwicklungsdienste" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Webdesign & Entwicklung</Link>
              <Link href="/website-kosten" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Website‑Kosten berechnen</Link>
              <Link href="/wordpress-agentur-wien" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">WordPress Agentur Wien</Link>
            </div>
            <div className="mt-8">
              <Link href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">Unverbindlich Projekt anfragen</Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F6F7FB] py-12">
          <div className="max-ww-5xl max-w-5xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">FAQ zum Projekt</h2>
            <div className="mt-6 space-y-4">
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Welche Ziele wurden priorisiert?</summary>
                <p className="mt-2 text-sm text-gray-700">Schnelle Orientierung, seriöser Auftritt und eine klare Nutzerführung hin zu Kontakt und Termin – mit besonderem Fokus auf mobile Nutzung.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere semantische Struktur, strukturierte Daten, interne Verlinkung und performante Auslieferung. Bilder sind beschriftet; Inhalte logisch gegliedert.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Kann das Team Inhalte selbst pflegen?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja. Über ACF‑Blöcke und klare Content‑Modelle lassen sich Seiten und Module unkompliziert erweitern.</p>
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
                        text: "Schnelle Orientierung, seriöser Auftritt und eine klare Nutzerführung hin zu Kontakt und Termin – mit besonderem Fokus auf mobile Nutzung.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO berücksichtigt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Saubere semantische Struktur, strukturierte Daten, interne Verlinkung und performante Auslieferung. Bilder sind beschriftet; Inhalte logisch gegliedert.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Kann das Team Inhalte selbst pflegen?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Ja. Über ACF‑Blöcke und klare Content‑Modelle lassen sich Seiten und Module unkompliziert erweitern.",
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
