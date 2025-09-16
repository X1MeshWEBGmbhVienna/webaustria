import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

// Assets (Ekena)
import HeroImg from "../../../public/assets/images/ekena-home.png";
import Section1Img from "../../../public/assets/images/eke-1.png";
import Section2Img from "../../../public/assets/images/eke-2.png";
import Section3Img from "../../../public/assets/images/eke-3.png";
import Section4Img from "../../../public/assets/images/eke-4.png";
import Section5Img from "../../../public/assets/images/eke-5.png";
import Section6Img from "../../../public/assets/images/eke-6.png";

const projectConfig = {
  title: "Ekena",
  heroImage: HeroImg,
  sections: [
    { id: "branding", title: "Branding & CI", image: Section1Img },
    { id: "ux-ui", title: "UX/UI‑Design", image: Section2Img },
    { id: "wordpress", title: "WordPress + ACF", image: Section3Img },
    { id: "woocommerce", title: "WooCommerce Shop", image: Section4Img },
    { id: "seo", title: "SEO & Content", image: Section5Img },
    { id: "social-video", title: "Social Video & Ads", image: Section6Img },
  ],
};

export default function EkenaCase() {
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
    if (lightbox.open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = original || "";
    return () => {
      document.body.style.overflow = original || "";
    };
  }, [lightbox.open]);

  const sectionNotes: Record<string, { title: string; desc: string; bullets: string[] }> = {
    branding: {
      title: "Logo, Farbwelt & Markenbild",
      desc: "Eigenständige, wiedererkennbare Marke mit klarer Formsprache und skalierbarem Designsystem.",
      bullets: [
        "Logo‑Suite (hell/dunkel, Favicon, Social)",
        "Farbpalette mit AA‑Kontrast",
        "Typografie‑System für Shop & Content",
      ],
    },
    "ux-ui": {
      title: "UX & UI",
      desc: "Kaufmotive sichtbar machen – klare Einstiege, starke Produktdarstellung, reibungsarmer Checkout.",
      bullets: [
        "Kategorieseiten mit Filter & Badges",
        "Produktseiten mit Nutzen‑Highlights",
        "Konsistente Komponentenbibliothek",
      ],
    },
    wordpress: {
      title: "WordPress + ACF",
      desc: "Flexible Inhaltsmodule via ACF – Landingpages und Content lassen sich eigenständig ausbauen.",
      bullets: [
        "Custom Fields & Blöcke",
        "Saubere Templates & Reusability",
        "Medienpflege: Alt‑Texte & Naming",
      ],
    },
    woocommerce: {
      title: "WooCommerce",
      desc: "Performanter Shop mit klarer Navigation und optimiertem Checkout‑Flow.",
      bullets: [
        "Varianten, Bundles, Cross‑Sell",
        "Zahlarten & Versandprofile",
        "Tracking von Abbruchpunkten",
      ],
    },
    seo: {
      title: "SEO & Content",
      desc: "Top‑3 Rankings für 30 Keywords durch saubere IA, Content‑Hub und interne Verlinkung.",
      bullets: [
        "Keyword‑Map & Content‑Briefings",
        "Strukturierte Daten & Snippets",
        "Core Web Vitals im Blick",
      ],
    },
    "social-video": {
      title: "Social Video & Ads",
      desc: "Social‑first Videoformate für Reels/Shorts und Conversion‑optimierte Meta Ads.",
      bullets: [
        "Hook‑basierte Storyboards",
        "Creatives für Funnel‑Phasen",
        "Meta Pixel & Events",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Ekena – Branding, WooCommerce, SEO & Ads | Referenzen"
        description="Case Study: Ekena – Logo, CI, UX/UI, WordPress mit ACF, WooCommerce, SEO (30 Top‑3 Keywords), Social‑Video‑Produktion und Meta Ads."
        canonical="https://www.web-austria.at/referenzen/ekena/"
        ogImage="https://www.web-austria.at/assets/images/ekena-home.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Ekena – Branding, WooCommerce, SEO & Ads | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Ekena – Logo, CI, UX/UI, WordPress mit ACF, WooCommerce, SEO (30 Top‑3 Keywords), Social‑Video‑Produktion und Meta Ads."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/ekena/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Ekena – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Ganzheitlicher Auftritt: Branding, UX/UI, WordPress+ACF, WooCommerce, SEO, Video & Meta Ads." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/ekena/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/ekena-home.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ekena – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="Branding, Shop, SEO und Ads – alles aus einer Hand." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/ekena-home.png" />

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
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/ekena/" },
              ],
            }),
          }}
        />
      </Head>

      <article className="bg-white">
        {/* Header */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm text-[#19232D] tracking-wider">Logo, CI, UX/UI, WordPress, WooCommerce, SEO & Ads</p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">Ekena</h1>
              {/* Breadcrumbs */}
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
                Für Ekena entwickelten wir eine ganzheitliche, konversionsstarke Marken‑ und Shop‑Erfahrung: vom Logo und der visuellen Identität über UX/UI der
                Produktstrecken bis hin zu WordPress mit ACF und einem performanten WooCommerce‑Setup. SEO sorgte für 30 Top‑3 Keyword‑Platzierungen, begleitet von
                Social‑Video‑Produktion und skalierbaren Meta Ads Kampagnen.
              </p>
              {/* Optional external link if live */}
              {/* <a target="_blank" href="#" className="inline-block text-[#0C2CE8] hover:underline underline">Zur Webseite</a> */}
            </div>
          </div>
        </section>

        {/* Project overview */}
        <section className="bg-[#F6F7FB] py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-2xl font-semibold">Projektüberblick</h2>
                <p className="text-[#353546]">
                  Ziel war eine starke Marke plus ein Shop, der schnell orientiert, Vertrauen aufbaut und Kaufhürden reduziert. Die Informationsarchitektur sorgt für
                  klare Einstiege, die Produktseiten setzen Nutzen in Szene, und der Checkout bleibt fokussiert. Inhalte lassen sich via ACF modular pflegen und ausrollen.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Design aus?</h3>
                <p className="text-[#353546]">
                  Reduziertes, markenscharfes UI, klare Typo, präzise Abstände. Komponenten sind so gebaut, dass sie im Content‑Marketing wiederverwendbar sind – Landingpages,
                  Kategorieseiten und Story‑Module greifen nahtlos ineinander. Performance‑Optimierungen steigern die Ladegeschwindigkeit, besonders mobil.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>Logo‑Entwicklung & Corporate Identity</li>
                  <li>UX‑Konzeption & UI‑Design</li>
                  <li>WordPress Entwicklung mit ACF</li>
                  <li>WooCommerce Shop & Checkout</li>
                  <li>SEO: 30 Top‑3 Keywords</li>
                  <li>Video‑Produktion für Social Media</li>
                  <li>Meta Ads (Setup & Kampagnen)</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress, PHP, ACF</li>
                  <li>WooCommerce</li>
                  <li>JavaScript, CSS</li>
                  <li>GA4, Meta Pixel</li>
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
                { href: "#wordpress", label: "WordPress" },
                { href: "#woocommerce", label: "WooCommerce" },
                { href: "#seo", label: "SEO" },
                { href: "#social-video", label: "Video & Ads" },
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
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Marke mit Wiedererkennung</h2>
              <p className="mt-3 text-[#353546]">
                Für Ekena entstand ein prägnantes, digitales Markenbild – Logo, Farbwelt und Typografie funktionieren konsistent von Website über Shop bis Social. Das
                Designsystem hält die Marke skalierbar und sorgt für eine klare Tonalität in allen Kanälen.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Logo‑Suite, Favicon & Social‑Assets</li>
                <li>Farbskala inkl. Kontrast‑Checks (AA)</li>
                <li>Typografie für Lesbarkeit & Hierarchie</li>
                <li>Component Guidelines für Content‑Module</li>
              </ul>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4">
                {[{h:'#0C2CE8',n:'Primary'},{h:'#0A1733',n:'Ink'},{h:'#F2F6FF',n:'Sky'},{h:'#27AE60',n:'Success'}].map((c)=> (
                  <div key={c.h} className="rounded-xl overflow-hidden border border-gray-200">
                    <div className="h-20" style={{ backgroundColor: c.h }} />
                    <div className="p-3 text-sm flex items-center justify-between">
                      <span className="text-gray-700">{c.n}</span>
                      <code className="text-gray-500">{c.h}</code>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-gray-200 p-4 text-sm text-gray-700">
                Konsistenz gewinnt: Wiedererkennbare Komponenten sichern eine ruhige Nutzerführung – vom Hero bis zum Checkout.
              </div>
            </div>
          </div>
        </section>

        {/* Prozess & Ergebnisse */}
        <section id="prozess" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Prozess</h2>
                <ol className="mt-3 space-y-2 text-sm text-gray-700 list-decimal list-inside">
                  <li>Markenfundament & UX‑Ziele</li>
                  <li>Designsystem & Screen‑Design</li>
                  <li>WordPress + ACF Implementierung</li>
                  <li>WooCommerce & Checkout‑Optimierung</li>
                  <li>SEO, Content & Tracking</li>
                  <li>Social‑Video & Meta Ads</li>
                </ol>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Ergebnisse</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Markenauftritt mit klarer Differenzierung</li>
                  <li>Shop‑Flows, die Kaufhürden senken</li>
                  <li>30 Top‑3 Keywords in Google</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Learnings</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Klare Nutzenkommunikation schlägt Feature‑Listen</li>
                  <li>Modulare ACF‑Blöcke beschleunigen Kampagnen</li>
                  <li>Social‑Creatives als Performance‑Hebel</li>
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
                <p className="text-sm text-gray-600">Branding, Shop‑Screens und Kampagnen‑Visuals</p>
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
            <p className="mt-2 text-[#353546]">Weitere Einblicke und passende Leistungen:</p>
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
                <summary className="cursor-pointer font-medium text-gray-900">Welche Ziele wurden priorisiert?</summary>
                <p className="mt-2 text-sm text-gray-700">Markenaufbau und Conversion – klare Einstiege, starke Produktinszenierung und ein fokussierter Checkout für mehr Käufe auf allen Geräten.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO umgesetzt?</summary>
                <p className="mt-2 text-sm text-gray-700">Keyword‑Map, Content‑Hub, interne Verlinkung und strukturierte Daten. Technische Performance und UX stärken die Sichtbarkeit – Ergebnis: 30 Top‑3 Keywords.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie lief die Shop‑Implementierung?</summary>
                <p className="mt-2 text-sm text-gray-700">WooCommerce mit sauberem Varianten‑Setup, hilfreichen Badges, Cross‑Sell‑Strategie und einem reibungsarmen Checkout‑Flow inklusive Tracking.</p>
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
                        text: "Markenaufbau und Conversion – klare Einstiege, starke Produktinszenierung und ein fokussierter Checkout für mehr Käufe auf allen Geräten.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie wurde SEO umgesetzt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Keyword‑Map, Content‑Hub, interne Verlinkung und strukturierte Daten. Technische Performance und UX stärken die Sichtbarkeit – Ergebnis: 30 Top‑3 Keywords.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Wie lief die Shop‑Implementierung?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "WooCommerce mit sauberem Varianten‑Setup, hilfreichen Badges, Cross‑Sell‑Strategie und einem reibungsarmen Checkout‑Flow inklusive Tracking.",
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
