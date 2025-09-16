// Case Study: Osteopathie Wien – mirrored layout from Vienna page
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";

import HeroImg from "../../../public/assets/images/ost-11.png";
import Gal1 from "../../../public/assets/images/os-1.png";
import Gal2 from "../../../public/assets/images/os-2.png";
import Gal3 from "../../../public/assets/images/os-3.png";
import Gal4 from "../../../public/assets/images/os-4.png";
import Gal5 from "../../../public/assets/images/os-5.png";
import Gal6 from "../../../public/assets/images/ost-1.png";
import Gal7 from "../../../public/assets/images/ost-2.png";
import Gal8 from "../../../public/assets/images/ost-3.png";

const project = {
  title: "Osteopathie Wien",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Ausgangslage", image: Gal1 },
    { id: "ux-konzept", title: "UX‑Konzept & IA", image: Gal2 },
    { id: "ui-design", title: "UI‑Design & Komponenten", image: Gal3 },
    { id: "wordpress", title: "WordPress (ACF)", image: Gal4 },
    { id: "seo", title: "SEO & Struktur", image: Gal5 },
    { id: "booking", title: "Termin‑/Kontaktfluss", image: Gal6 },
    { id: "content", title: "Inhalte & Module", image: Gal7 },
    { id: "responsive", title: "Mobile‑First & Barrierearm", image: Gal8 },
  ],
};

export default function OsteopathieCase() {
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
      desc: "Medizinische Leistungen, Vertrauen und schnelle Terminführung in Einklang bringen – besonders mobil.",
      bullets: [
        "Klarer Erstkontakt & Terminoptionen",
        "Ruhige, seriöse Bildsprache",
        "Niedrige kognitive Last im Flow",
      ],
    },
    "ux-konzept": {
      title: "UX‑Konzept",
      desc: "Übersichtliche IA mit Fokus auf Beschwerden, Behandlungsablauf und FAQ – so, wie Patient:innen suchen.",
      bullets: [
        "Einstiege nach Anliegen (Rücken, Sport, Säuglinge)",
        "Sektionen: Ablauf, Kosten, Qualifikation",
        "Sticky CTA: Termin anfragen",
      ],
    },
    "ui-design": {
      title: "UI‑Design",
      desc: "Reduziertes, beruhigendes UI mit viel Weißraum, großer Typografie und klaren CTAs.",
      bullets: [
        "Komponenten: Cards, FAQs, Tabs",
        "Farbwelt: Teal, Sand, Ink",
        "AA‑Kontraste + 44px Targets",
      ],
    },
    wordpress: {
      title: "WordPress & ACF",
      desc: "Flexible Inhalte über ACF‑Blöcke, klare Modelle und performante Ausgabe.",
      bullets: [
        "CPT: Leistungen, Team, FAQ",
        "ACF Flexible Content (Abschnitte)",
        "Saubere Slugs + Breadcrumbs",
      ],
    },
    seo: {
      title: "SEO",
      desc: "Semantik, interne Verlinkung und strukturierte Daten für bessere Auffindbarkeit.",
      bullets: [
        "FAQPage + LocalBusiness Schema",
        "PageSpeed Budget & Lazy Images",
        "Sinnvolle H‑Hierarchie",
      ],
    },
    booking: {
      title: "Terminfluss",
      desc: "Fragen reduzieren, Hürden senken – klare Abfolge vom Interesse bis Termin.",
      bullets: [
        "Kurzes Formular mit Intent",
        "Kalender‑Option/Telefon",
        "Tracking für Abbrüche",
      ],
    },
    responsive: {
      title: "Responsive",
      desc: "Mobil first, klare Layouts ohne Springen und ruhige Interaktionen.",
      bullets: [
        "CLS vermeiden (feste Container)",
        "Typo‑Scale für Lesbarkeit",
        "Gestenfreundliche Abstände",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Osteopathie Wien – Webdesign & WordPress (ACF) | Referenzen"
        description="Case Study: Osteopathie Wien – ruhiges, vertrauensbildendes Webdesign mit klarer Terminführung, WordPress (ACF) und suchmaschinenfreundlicher Struktur."
        canonical="https://www.web-austria.at/referenzen/osteopathie/"
        ogImage="https://www.web-austria.at/assets/images/osteopathie-home.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Osteopathie Wien – Webdesign & WordPress (ACF) | Referenzen</title>
        <meta
          name="description"
          content="Case Study: Osteopathie Wien – ruhiges, vertrauensbildendes Webdesign mit klarer Terminführung, WordPress (ACF) und suchmaschinenfreundlicher Struktur."
        />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/osteopathie/" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Osteopathie Wien – Referenzprojekt | Web Austria" />
        <meta property="og:description" content="Praxis‑Website: klare UX, ACF‑Module, Terminfluss und SEO‑Basis. Jetzt Einblicke ansehen." />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/osteopathie/" />
        <meta property="og:image" content="https://www.web-austria.at/assets/images/osteopathie-home.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Osteopathie Wien – Referenzprojekt | Web Austria" />
        <meta name="twitter:description" content="Praxis‑Website: klare UX, ACF‑Module, Terminfluss und SEO‑Basis." />
        <meta name="twitter:image" content="https://www.web-austria.at/assets/images/osteopathie-home.png" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.web-austria.at/" },
                { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://www.web-austria.at/referenzen/" },
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/osteopathie/" },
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
              <p className="text-sm text-[#19232D] tracking-wider">UI/UX Design, WordPress (ACF), SEO</p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">Osteopathie Wien</h1>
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
                Beruhigend, vertrauensbildend, klar: Für die Praxis Osteopathie Wien entwickelten wir einen ruhigen Auftritt mit starker
                Nutzerführung. Das UI fokussiert Lesbarkeit, sorgt für Orientierung und leitet unaufdringlich zur Terminvereinbarung – auf allen Geräten.
              </p>
              <a target="_blank" href="https://osteopathie.wien/" className="inline-block text-[#0C2CE8] hover:underline underline">Zur Webseite</a>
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
                  Ziel war eine seriöse, barrierearme Website, die Vertrauen schafft und Patient:innen zügig zur passenden Information und zum Termin führt.
                  Die Informationsarchitektur orientiert sich an realen Suchintentionen: Beschwerden, Behandlungsablauf, Kosten, Team und FAQ.
                </p>
                <h3 className="text-xl font-semibold mt-6">Was macht das Webdesign aus?</h3>
                <p className="text-[#353546]">
                  Ein reduziertes, warmes Design mit großzügigem Weißraum, klarer Typografie und dezenten Akzenten. Module sind flexibel über ACF pflegbar –
                  ideal für spätere Inhalte wie neue Leistungen oder saisonale Hinweise.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>UX‑Konzeption & Informationsarchitektur</li>
                  <li>UI‑Design & Komponentenbibliothek</li>
                  <li>WordPress‑Entwicklung mit ACF</li>
                  <li>SEO‑Setup & Performance</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress + ACF (Flexible Content)</li>
                  <li>Tailwind‑nahes CSS System</li>
                  <li>Schema.org (FAQ, LocalBusiness)</li>
                  <li>Bild‑Optimierung & Caching</li>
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
                { href: "#wordpress", label: "WordPress (ACF)" },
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
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">Farbwelt & Tonalität</h2>
              <p className="mt-3 text-[#353546]">
                Die Gestaltung setzt auf Ruhe und Klarheit: eine heilsame Teal‑Palette, dezente Akzente und eine gut lesbare Typografie. Bildwelten zeigen
                Praxis, Hände, Ruhe – nie überinszeniert. Das Design stützt die Nutzerführung hin zur Terminvereinbarung.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Logo‑Varianten, Favicon & Social‑Assets</li>
                <li>Kontrast‑Checks (AA) für bessere Lesbarkeit</li>
                <li>Komponentenguidelines für Abschnittsmodule</li>
              </ul>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { h: "#0E7C86", n: "Primary" },
                  { h: "#0A1733", n: "Ink" },
                  { h: "#F4F7F8", n: "Mist" },
                  { h: "#E2B8A1", n: "Accent" },
                ].map((c) => (
                  <div key={c.h} className="rounded-xl overflow-hidden border border-gray-200">
                    <div className="h-20" style={{ backgroundColor: c.h }} />
                    <div className="p-3 text-sm flex items-center justify-between">
                      <span className="text-gray-700">{c.n}</span>
                      <code className="text-gray-500">{c.h}</code>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WordPress & ACF */}
        <section id="wordpress" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-10 items-start">
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-2xl font-semibold">WordPress Entwicklung mit ACF</h2>
              <p className="mt-3 text-[#353546]">
                Inhalte sind modular via ACF Flexible Content gepflegt. Eigene Post Types strukturieren die Praxisinhalte und ermöglichen konsistente
                Templates – schnell, pflegeleicht und skalierbar.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Custom Post Types: Leistungen, Team, FAQ</li>
                <li>ACF‑Blöcke für Abschnitte (Hero, Cards, FAQs)</li>
                <li>Saubere Permalinks + Breadcrumbs</li>
                <li>Formular/Termin‑Integration</li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="text-xl font-semibold">SEO‑Grundlagen & Performance</h3>
              <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Semantische Überschriftenstruktur</li>
                <li>Strukturierte Daten: FAQPage, LocalBusiness</li>
                <li>Bildgrößen, Lazy Loading, Caching</li>
                <li>Interne Verlinkung nach Intent</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Prozess */}
        <section id="prozess" className="bg-white py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl md:text-3xl font-semibold">Prozess & Zusammenarbeit</h2>
            <div className="mt-6 grid md:grid-cols-3 gap-4">
              {["Research & IA", "Designsystem & Module", "Entwicklung & Launch"].map((t, i) => (
                <div key={t} className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{i + 1}. {t}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                    {i === 0 && (<>
                      <li>Patienten‑Journeys & Suchintentionen</li>
                      <li>Architektur: Leistungen, Ablauf, FAQ</li>
                      <li>Wireframes mobil → Desktop</li>
                    </>)}
                    {i === 1 && (<>
                      <li>Typografie, Farben, Komponenten</li>
                      <li>UI‑Screens und Interaktionen</li>
                      <li>Design QA mit Klickpfaden</li>
                    </>)}
                    {i === 2 && (<>
                      <li>ACF‑Module, CPT‑Templates</li>
                      <li>On‑Page SEO & Schema</li>
                      <li>Tracking, Launch, Handover</li>
                    </>)}
                  </ul>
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
                        <button onClick={() => setLightbox((s) => ({ ...s, open: false }))} className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200" aria-label="Schließen">×</button>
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
              <Link href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">Unverbindlich Projekt anfragen</Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="seo" className="bg-[#F6F7FB] py-12">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">FAQ zum Projekt</h2>
            <div className="mt-6 space-y-4">
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie unterstützt die Seite die Terminbuchung?</summary>
                <p className="mt-2 text-sm text-gray-700">Ein klarer CTA führt zu einem kurzen Formular oder direkt zur Telefonoption. Der Flow ist für mobile Geräte optimiert und reduziert Schritte auf das Nötigste.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Welche Rolle spielt ACF?</summary>
                <p className="mt-2 text-sm text-gray-700">ACF Flexible Content ermöglicht es, Seiten modular aufzubauen – Team, Leistungen, FAQs und Hinweise lassen sich ohne Entwickler:in erweitern.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Was wurde für SEO umgesetzt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere Semantik, sinnvolle H‑Hierarchien, interne Verlinkung, strukturierte Daten (FAQ, LocalBusiness) sowie performante Auslieferung der Inhalte.</p>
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
                      name: "Wie unterstützt die Seite die Terminbuchung?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Ein klarer CTA führt zu einem kurzen Formular oder direkt zur Telefonoption. Der Flow ist für mobile Geräte optimiert und reduziert Schritte auf das Nötigste.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Welche Rolle spielt ACF?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "ACF Flexible Content ermöglicht es, Seiten modular aufzubauen – Team, Leistungen, FAQs und Hinweise lassen sich ohne Entwickler:in erweitern.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Was wurde für SEO umgesetzt?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Saubere Semantik, sinnvolle H‑Hierarchien, interne Verlinkung, strukturierte Daten (FAQ, LocalBusiness) sowie performante Auslieferung der Inhalte.",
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
