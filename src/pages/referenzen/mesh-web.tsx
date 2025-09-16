// pages/referenzen/mesh-web.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

import HeroImg from "../../../public/assets/images/mesh-1.png";
import Section1Img from "../../../public/assets/images/m-1.png";
import Section2Img from "../../../public/assets/images/m-2.png";
import Section3Img from "../../../public/assets/images/m-3.png";
import Section4Img from "../../../public/assets/images/m-4.png";
import Section5Img from "../../../public/assets/images/m-5.png";
import Section6Img from "../../../public/assets/images/mesh-11.png";
import Section7Img from "../../../public/assets/images/mesh-12.png";
import Section8Img from "../../../public/assets/images/mesh-13.png";
import Section9Img from "../../../public/assets/images/mesh-14.png";

const project = {
  title: "Mesh Web",
  heroImage: HeroImg,
  sections: [
    { id: "branding", title: "Branding & CI", image: Section1Img },
    { id: "ux-ui", title: "UX‑Konzept & UI‑Design", image: Section2Img },
    { id: "nextjs", title: "Next.js Entwicklung", image: Section3Img },
    { id: "performance", title: "Performance & Barrierefreiheit", image: Section4Img },
    { id: "content", title: "Content‑Module & Galerie", image: Section5Img },
    { id: "google-ads", title: "Google Ads Creatives", image: Section6Img },
    { id: "meta-ads", title: "Meta Ads Varianten", image: Section7Img },
    { id: "video", title: "Video‑Produktion Stills", image: Section8Img },
    { id: "responsive", title: "Responsive Ansichten", image: Section9Img },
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
    else document.body.style.overflow = original || "";
    return () => {
      document.body.style.overflow = original || "";
    };
  }, [lightbox.open]);

  const sectionNotes: Record<string, { title: string; desc: string; bullets: string[] }> = {
    branding: {
      title: "Markenkern & visuelle Sprache",
      desc: "Von Logo bis Social Pack: eine prägnante, skalierbare Identität, die auf allen Kanälen funktioniert.",
      bullets: [
        "Logo‑Suite, Favicon & App‑Icons",
        "Farbpalette inkl. Kontrast‑Checks",
        "Tonality & Microcopy Guidelines",
      ],
    },
    "ux-ui": {
      title: "UX‑Konzept",
      desc: "Klare Informationsarchitektur mit wenigen Haupteinstiegen, konsistente Module und eindeutige CTAs.",
      bullets: [
        "Sitemap, Wireframes, Prototyping",
        "Komponentenbibliothek & Zustände",
        "Formulare mit geringer Reibung",
      ],
    },
    nextjs: {
      title: "Next.js Entwicklung",
      desc: "Stabile, schnelle Codebasis mit komponentenbasiertem Aufbau – ideal für zukünftige Erweiterungen.",
      bullets: [
        "Pages Router, TypeScript, Tailwind",
        "Bild‑Optimierung, Lazy Loading",
        "Saubere Semantik & ARIA",
      ],
    },
    performance: {
      title: "Performance & Accessibility",
      desc: "Schnelle Ladezeiten, ruhige Layouts, gute Lesbarkeit – besonders mobil.",
      bullets: [
        "CLS vermeiden, Priorities setzen",
        "Touch‑Targets ≥ 44px",
        "Keyboard‑Navigation & Focus",
      ],
    },
    content: {
      title: "Content & Galerie",
      desc: "Modulare Inhalte – Cases, Module, Media – redaktionell pflegeleicht und visuell stark.",
      bullets: [
        "Hero, Grids, Feature‑Kacheln",
        "Case‑Teaser & Referenzen",
        "Lightbox‑Galerie für Visuals",
      ],
    },
    "google-ads": {
      title: "Google Ads",
      desc: "Such‑ & Display‑Kombination mit klaren Botschaften, iterativ verfeinert.",
      bullets: ["Hook‑Testing", "Landingpage‑Abgleich", "Tracking & Auswertung"],
    },
    "meta-ads": {
      title: "Meta Ads",
      desc: "Statische Visuals und Kurzvideos – variantenreich getestet für bessere CTR.",
      bullets: ["Karussell/Video‑Varianten", "Lookalikes & Interests", "Retargeting"],
    },
    video: {
      title: "Video‑Produktion",
      desc: "Kurze Snippets für Social & Website – klar, modern, on‑brand.",
      bullets: ["Storyboard & Schnitt", "Brand Motion", "Optimierte Längen"],
    },
    responsive: {
      title: "Responsive",
      desc: "Mobile‑first umgesetzt – verlässliche Layouts auf allen Geräten.",
      bullets: ["Fluid Grids", "Bild‑Breakpoints", "Gesten & States"],
    },
  };

  return (
    <>
      <Seo
        title="Mesh Web – Branding, UI/UX, Next.js, SEO & Ads | Referenzen"
        description="Case Study: Mesh Web – Full‑Service Umsetzung mit Logo & CI, UI/UX, Next.js Entwicklung, SEO‑Setup, Google & Meta Ads sowie Video‑Produktion."
        canonical="https://www.web-austria.at/referenzen/mesh-web/"
        ogImage="https://www.web-austria.at/assets/images/mesh-1.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Mesh Web – Branding, UI/UX, Next.js, SEO & Ads | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Mesh Web – Full‑Service Umsetzung mit Logo & CI, UI/UX, Next.js Entwicklung, SEO‑Setup, Google & Meta Ads sowie Video‑Produktion."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/mesh-web/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Mesh Web – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Branding bis Performance: UI/UX, Next.js, SEO und Kampagnen – alles aus einer Hand." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/mesh-web/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/mesh-1.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mesh Web – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="Full‑Service Umsetzung: Branding, UI/UX, Next.js, SEO, Google & Meta Ads, Video." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/mesh-1.png" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.web-austria.at/" },
                { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://www.web-austria.at/referenzen/" },
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/mesh-web/" },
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
              <p className="text-sm text-[#19232D] tracking-wider">Logo & CI, UI/UX, Next.js, SEO, Google Ads, Meta Ads, Video</p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">Mesh Web</h1>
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
                Ein Auftritt, der Marke und Produkt vereint: modern, prägnant und messbar erfolgreich. Für Mesh Web entwickelten wir eine konsistente Markenidentität, ein klar strukturiertes UX/UI‑Design und eine performante Next.js‑Codebasis – ergänzt durch SEO‑Fundament, Google & Meta Ads sowie kurze Video‑Snippets für Social.
              </p>
              <a target="_blank" href="https://mesh-web.com/" className="inline-block text-[#0C2CE8] hover:underline underline">Zur Webseite</a>
            </div>
          </div>
        </section>

        {/* Project overview & sidebar */}
        <section className="bg-[#F6F7FB] py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-2xl font-semibold">Projektüberblick</h2>
                <p className="text-[#353546]">
                  Ziel war eine skalierbare, schnelle Website mit starker Markenführung. Die Informationsarchitektur bleibt bewusst schlank: klare Einstiege, modulare Seitenaufbauten und kurze Wege zu Kontakt oder Anfrage. Performance‑Details wie Bild‑Priorisierung und ruhige Layouts tragen zu einer friktionsarmen Nutzung bei.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Design aus?</h3>
                <p className="text-[#353546]">
                  Reduziert, fokussiert und bildstark. Die Komponentensysteme sind konsequent gedacht – von Cards über Grids bis zu Formularen. So bleibt der Auftritt kohärent und lässt sich problemlos erweitern, ohne Design‑Brüche.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Logo‑Entwicklung & Corporate Identity</li>
                  <li>UX‑Konzeption & UI‑Design</li>
                  <li>Next.js Entwicklung (TypeScript, Tailwind)</li>
                  <li>SEO‑Grundlagen & Performance</li>
                  <li>Google Ads & Meta Ads</li>
                  <li>Video‑Produktion (Kurzform)</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Next.js (Pages Router)</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Tracking & Consent vorbereitet</li>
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
                { href: "#ux-ui", label: "UX/UI" },
                { href: "#nextjs", label: "Next.js" },
                { href: "#seo", label: "SEO" },
                { href: "#google-ads", label: "Google Ads" },
                { href: "#meta-ads", label: "Meta Ads" },
                { href: "#video", label: "Video" },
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
              <p className="mt-3 text-[#353546]">Für Mesh Web entwickelten wir eine visuelle Identität, die Modernität und Klarheit verbindet. Logo‑Suite, Farbsystem und Typografie sind auf digitale Kanäle optimiert und bilden die Basis für UI‑Komponenten und Kampagnen‑Assets.</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                {sectionNotes.branding.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            </div>
            <div className="bg-[#ECEDF0] rounded-2xl overflow-hidden border border-gray-200">
              <Image src={Section1Img} alt="Branding Mesh Web" className="w-full h-auto" />
            </div>
          </div>
        </section>

        {/* UX/UI */}
        <section id="ux-ui" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">UX & UI</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Struktur, States & Komponenten</h2>
              <p className="mt-3 text-[#353546]">Sitemap, Wireframes, Prototypen – die UX‑Basis priorisiert kurze Wege und klare CTAs. Das UI‑System deckt Karten, Listen, Teaser, Formular‑States und Fehlermeldungen ab – konsistent und erweiterbar.</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                {sectionNotes["ux-ui"].bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            </div>
            <div className="bg-[#ECEDF0] rounded-2xl overflow-hidden border border-gray-200">
              <Image src={Section2Img} alt="UX/UI Mesh Web" className="w-full h-auto" />
            </div>
          </div>
        </section>

        {/* Dev */}
        <section id="nextjs" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="uppercase text-xs tracking-wider text-blue-600">Entwicklung</p>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Next.js Codebasis</h2>
              <p className="mt-3 text-[#353546]">TypeScript, Tailwind, Image‑Optimierung: Die Seiten sind schnell, SEO‑freundlich und in modulare Komponenten gegliedert. Semantische Struktur und ARIA‑Attribute verbessern Zugänglichkeit und Indexierung.</p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                {sectionNotes.nextjs.bullets.map((b) => (<li key={b}>{b}</li>))}
              </ul>
            </div>
            <div className="bg-[#ECEDF0] rounded-2xl overflow-hidden border border-gray-200">
              <Image src={Section3Img} alt="Next.js Entwicklung" className="w-full h-auto" />
            </div>
          </div>
        </section>

        {/* SEO */}
        <section id="seo" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-start justify-between gap-8">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">SEO</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">Semantik, Speed & interne Verlinkung</h2>
                <p className="mt-3 text-[#353546]">Saubere Headings, strukturierte Daten, sinnvolle interne Links. Bilder sind optimiert, Alt‑Texte konsistent gepflegt. Technische Basics schaffen die Grundlage für nachhaltige Rankings.</p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/seo-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Mehr über SEO&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {t:'Semantische Struktur',d:'Headings, Listen, ARIA'},
                {t:'Schema Markup',d:'Breadcrumbs, FAQ, Organisation'},
                {t:'Performance',d:'CLS, LCP, Bild‑Prioritäten'},
                {t:'Content',d:'Klarer Intent & interne Links'},
              ].map((f,i)=> (
                <div key={i} className="rounded-2xl bg-white border border-gray-200 p-5 shadow-sm">
                  <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center">{['🔤','🔎','⚡','🧭'][i]}</div>
                  <h3 className="mt-3 font-semibold text-gray-900">{f.t}</h3>
                  <p className="mt-1 text-sm text-gray-600">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ads */}
        <section id="google-ads" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="md:flex items-center justify-between">
              <div className="max-w-2xl">
                <p className="uppercase text-xs tracking-wider text-blue-600">Kampagnen</p>
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">Google Ads – Such & Display</h2>
                <p className="mt-3 text-[#353546]">Varianten‑Tests von Headlines, Hooks und Visuals. Saubere Übergänge zur Landingpage reduzieren Absprünge und steigern die Conversion‑Rate.</p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/homesite-gads" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Google Ads Leistungen&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[{k:'CTR',v:'+31%'},{k:'CPL',v:'−22%'},{k:'Quality Score',v:'+18%'},{k:'Leads',v:'+19%'}].map((m)=> (
                <div key={m.k} className="rounded-2xl border border-gray-200 p-5 text-center bg-gray-50">
                  <p className="text-xs uppercase text-gray-500">{m.k}</p>
                  <p className="text-2xl font-semibold text-gray-900">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="meta-ads" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-6 items-stretch">
            <div className="rounded-2xl border border-gray-200 p-5">
              <p className="font-medium text-gray-900">Creative‑Varianten</p>
              <p className="mt-1 text-sm text-gray-600">Statisch, Kurzvideo, Karussell – iterativ nach Performance optimiert.</p>
              <div className="mt-4 h-28 flex items-end gap-2">
                {[45,62,54].map((h,i)=> (
                  <div key={i} className="flex-1 bg-blue-100 rounded-t" style={{height:`${h}%`}} />
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-200 p-5">
              <p className="font-medium text-gray-900">Lead‑Form vs. Landingpage</p>
              <p className="mt-1 text-sm text-gray-600">A/B‑Test: Landingpage mit klaren CTAs und weniger Feldern gewinnt signifikant.</p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-gray-50 p-3"><span className="text-gray-500">Lead‑Form</span><p className="text-gray-900 font-semibold">3,0% CVR</p></div>
                <div className="rounded-lg bg-gray-50 p-3"><span className="text-gray-500">Landingpage</span><p className="text-gray-900 font-semibold">4,1% CVR</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* Prozess */}
        <section id="prozess" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">So sind wir vorgegangen</h2>
              <p className="mt-2 text-gray-600">Strukturiert, iterativ, transparent.</p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t:'Briefing & Research', d:'Ziele, Zielgruppen, Positionierung' },
                { t:'UX & Content', d:'Sitemap, Wireframes, Microcopy' },
                { t:'UI & Dev', d:'Komponenten, Next.js, Performance' },
                { t:'Launch & Kampagnen', d:'QA, Tracking, Ads‑Rollout' },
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
                  <li>Starkes Branding und konsistentes Designsystem</li>
                  <li>Schnelle Ladezeiten, ruhige Layouts, bessere Orientierung</li>
                  <li>Fundiertes SEO‑Setup und messbare Kampagnenleistung</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Learnings</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Klare Einstiege und modulare Inhalte erhöhen die Nutzung</li>
                  <li>Varianz im Creative‑Testing bringt stabile Performance‑Gewinne</li>
                  <li>Konsequente Pflege von Alt‑Texten und Microcopy zahlt sich aus</li>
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
                <p className="text-sm text-gray-600">Design‑Screens, Module und Kampagnen‑Visuals</p>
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
                      quality={100}
                      unoptimized
                    />
                  </div>
                  <div className="absolute inset-x-0 -bottom-14 flex items-center justify-between text-white">
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index - 1 + project.sections.length) % project.sections.length }))}
                      className="h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900"
                      aria-label="Vorheriges Bild"
                    >
                      ‹
                    </button>
                    <span className="text-sm">{project.sections[lightbox.index].title}</span>
                    <button
                      onClick={() => setLightbox((s) => ({ ...s, index: (s.index + 1) % project.sections.length }))}
                      className="h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900"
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
            <p className="mt-2 text-[#353546]">Passende Leistungen und mehr Einblicke:</p>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/referenzen" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Referenzen Übersicht</Link>
              <Link href="/webdesign-und-entwicklungsdienste" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Webdesign & Entwicklung</Link>
              <Link href="/website-kosten" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Website‑Kosten berechnen</Link>
              <Link href="/blog/warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2" className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50">Blog: Mobile Optimierung</Link>
            </div>
            <div className="mt-8">
              <Link href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">Unverbindlich Projekt anfragen</Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#F6F7FB] py-12">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">FAQ zum Projekt</h2>
            <div className="mt-6 space-y-4">
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Welche Leistungen waren inkludiert?</summary>
                <p className="mt-2 text-sm text-gray-700">Branding (Logo & CI), UX/UI‑Design, Next.js Entwicklung, SEO‑Setup sowie Google & Meta Ads. Zusätzlich kurze Video‑Snippets für Social‑Kanäle.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde Performance berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Konsequente Bild‑Optimierung, saubere Semantik, stabile Layouts (CLS vermeiden) und priorisierte Assets sorgen für schnelle, ruhige Ladeerlebnisse.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Ist die Lösung erweiterbar?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja – das Designsystem ist komponentenbasiert, die Codebasis modular. Neue Seiten und Module fügen sich nahtlos ein.</p>
              </details>
            </div>

            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: [
                    { "@type": "Question", name: "Welche Leistungen waren inkludiert?", acceptedAnswer: { "@type": "Answer", text: "Branding (Logo & CI), UX/UI‑Design, Next.js Entwicklung, SEO‑Setup sowie Google & Meta Ads. Zusätzlich kurze Video‑Snippets für Social‑Kanäle." } },
                    { "@type": "Question", name: "Wie wurde Performance berücksichtigt?", acceptedAnswer: { "@type": "Answer", text: "Konsequente Bild‑Optimierung, saubere Semantik, stabile Layouts (CLS vermeiden) und priorisierte Assets sorgen für schnelle, ruhige Ladeerlebnisse." } },
                    { "@type": "Question", name: "Ist die Lösung erweiterbar?", acceptedAnswer: { "@type": "Answer", text: "Ja – das Designsystem ist komponentenbasiert, die Codebasis modular. Neue Seiten und Module fügen sich nahtlos ein." } },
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
