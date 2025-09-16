// pages/projects/physio.tsx
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Head from "next/head";
import Seo from "../../components/Seo";
import Link from "next/link";
import HeroImg from "../../../public/assets/images/p-ger11.png";
import Section1Img from "../../../public/assets/images/p-ger1.png";
import Section2Img from "../../../public/assets/images/p-ger2.png";
import Section3Img from "../../../public/assets/images/p-ger3.png";
import Section4Img from "../../../public/assets/images/p-ger.png";
import Section6Img from "../../../public/assets/images/pys-5.png";

const mockProject = {
  title: "Physio in Motion",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "ux-konzept", title: "UX‑Konzept & Flow", image: Section2Img },
    { id: "ui-design", title: "UI‑Design & Komponenten", image: Section3Img },
    { id: "cms-setup", title: "WordPress & ACF", image: Section4Img },
    { id: "responsive", title: "Mobile‑First & Performance", image: Section6Img },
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
    if (lightbox.open) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original || "";
    };
  }, [lightbox.open]);

  const sectionNotes: Record<string, { title: string; desc: string; bullets: string[] }> = {
    challenge: {
      title: "Ausgangslage",
      desc: "Therapie‑Angebote klar strukturieren, Vertrauen stärken und Terminwege vereinfachen – besonders mobil.",
      bullets: [
        "Klare Erstinformation & Vorteile",
        "Sichtbare CTAs zu Termin/Anfrage",
        "Seriöse Bildsprache & Tonalität",
      ],
    },
    "ux-konzept": {
      title: "UX‑Konzept",
      desc: "Reduzierte IA mit wenigen Haupteinstiegen (Leistungen, Team, Termin) und einem schlanken Buchungsflow.",
      bullets: [
        "Sitemap & Wireframes",
        "Terminbuchung in 3 Schritten",
        "Microcopy für Vertrauen",
      ],
    },
    "ui-design": {
      title: "UI‑Design",
      desc: "Ruhiges Erscheinungsbild in warmen Grün‑/Blau‑Tönen, großzügige Weißräume und klare Typografie.",
      bullets: [
        "Komponentenbibliothek (Cards, FAQs, CTAs)",
        "Kontrast & Lesbarkeit (AA)",
        "Bewegungspfade dezent visualisiert",
      ],
    },
    "cms-setup": {
      title: "WordPress & ACF",
      desc: "Modulare Inhalte über ACF‑Blöcke; pflegeleichte Struktur für Leistungen, Team und FAQs.",
      bullets: [
        "Custom Post Types für Leistungen",
        "ACF‑Felder & Repeater",
        "SEO‑Meta & Schema vorbereitet",
      ],
    },
    responsive: {
      title: "Mobile & Performance",
      desc: "Schnelle, ruckelfreie Nutzung unterwegs – mit priorisierten Assets und stabilen Layouts.",
      bullets: [
        "CLS vermeiden (feste Container)",
        "Lazy Images & Caching",
        "Touch‑Targets ≥ 44px",
      ],
    },
  };

  return (
    <>
      <Seo
        title="Physio in Motion | Referenzen"
        description="Case Study: Physio in Motion – UI/UX, WordPress (ACF), SEO und performante Umsetzung mit Fokus auf Terminflow."
        canonical="https://www.web-austria.at/referenzen/physio/"
        ogImage="https://www.web-austria.at/assets/images/physio-home1.png"
      />
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Physio in Motion | Referenzen</title>
        <meta name="description" content="Case Study: Physio in Motion – UI/UX, WordPress (ACF), SEO und performante Umsetzung mit Fokus auf Terminflow." />
        <meta property="og:title" content="Physio in Motion | Referenzen" />
        <meta property="og:description" content="UX‑Konzept, UI‑Design, WordPress mit ACF, SEO‑Setup und mobile Performance für eine moderne Physiopraxis." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.web-austria.at/referenzen/physio/" />
        <link rel="canonical" href="https://www.web-austria.at/referenzen/physio/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Startseite", item: "https://www.web-austria.at/" },
                { "@type": "ListItem", position: 2, name: "Referenzen", item: "https://www.web-austria.at/referenzen/" },
                { "@type": "ListItem", position: 3, name: project.title, item: "https://www.web-austria.at/referenzen/physio/" },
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
              <p className="text-sm text-[#19232D] tracking-wider">UI/UX, WordPress (ACF), SEO</p>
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
                Bewegung, Balance und Benutzerfreundlichkeit – digital umgesetzt. Für Physio in Motion entstand ein klar strukturierter und zugleich
                lebendiger Auftritt. Das ruhige Design vermittelt Vertrauen und Wohlbefinden; die Nutzerführung leitet gezielt zur Terminbuchung – optimiert für mobile Nutzung.
              </p>
              <a target="_blank" href="https://physioinmotion.at/" className="inline-block text-[#0C2CE8] hover:underline underline">Zur Webseite</a>
            </div>
          </div>
        </section>

        {/* Projektüberblick & Leistungen */}
        <section className="bg-[#F6F7FB] py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-2 space-y-4">
                <h2 className="text-2xl font-semibold">Projektüberblick</h2>
                <p className="text-[#353546]">
                  Ziel war eine vertrauensstiftende Website mit schlankem Terminflow. Die Informationsarchitektur setzt auf wenige, klare Einstiege – Leistungen, Team, Kontakt – und sorgt mit modularen Content‑Bausteinen für einfache Pflege im Alltag.
                </p>
                <h3 className="text-xl font-semibold mt-6">Design & Nutzererlebnis</h3>
                <p className="text-[#353546]">
                  Ein beruhigendes, medizinisch seriöses Erscheinungsbild mit klaren CTAs und guter Lesbarkeit. Komponenten wurden so gestaltet, dass sie Inhalte strukturiert vermitteln: Behandlungsbereiche, Indikationen, FAQs und Team.
                </p>
              </div>
              <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900">Leistungen</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>UX‑Konzeption & Informationsarchitektur</li>
                  <li>UI‑Design & Komponentenbibliothek</li>
                  <li>WordPress Entwicklung mit ACF</li>
                  <li>SEO‑Grundlagen & Performance</li>
                  <li>Termin‑/Buchungsflow Integration</li>
                </ul>
                <h3 className="font-semibold mt-5 text-gray-900">Technologien</h3>
                <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc list-inside">
                  <li>WordPress</li>
                  <li>Advanced Custom Fields (ACF)</li>
                  <li>Schema & Meta optimiert</li>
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
                { href: "#wordpress", label: "WordPress" },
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
              <p className="mt-3 text-[#353546]">
                Sanfte Farbtöne, klare Typografie und ein zurückhaltendes Icon‑Set ergeben eine ruhige, vertrauensvolle Anmutung. Das Corporate Design spiegelt die Praxiswerte: professionell, menschlich, nahbar.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-700 list-disc list-inside">
                <li>Farbskala mit Barrierefrei‑Checks (AA)</li>
                <li>Typografie‑System für Lesetexte</li>
                <li>Komponentenguidelines (FAQs, Cards, CTAs)</li>
              </ul>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4">
                {[{h:'#1E6F5C',n:'Primary'},{h:'#0A1733',n:'Ink'},{h:'#E9F6F2',n:'Mint'},{h:'#F5B623',n:'Accent'}].map((c)=> (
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
                <p className="text-xs uppercase text-gray-500">Typografie</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">Aa – Headline Beispiel</h3>
                <p className="text-sm text-gray-600">Klar, ruhig, gut lesbar – optimiert für mobile Nutzung und Personen mit Sehbeeinträchtigung.</p>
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
                <h2 className="text-2xl md:text-3xl font-semibold mt-1">Saubere ACF‑Struktur mit Fokus auf Pflege</h2>
                <p className="mt-3 text-[#353546]">
                  Inhalte werden über ACF‑Blöcke modular gepflegt. Leistungsseiten, Team‑Profile und FAQs lassen sich ohne Bruch erweitern. Technisch achten wir auf performante Auslieferung und saubere SEO‑Signale.
                </p>
              </div>
              <div className="mt-6 md:mt-0">
                <Link href="/wordpress-agentur-wien" className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50">Mehr über WordPress&nbsp;→</Link>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {t:'ACF‑Blöcke',d:'Module für Leistungen, FAQs, Team'},
                {t:'SEO‑Toolkit',d:'Meta, Schema, interne Verlinkung'},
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

        {/* Prozess */}
        <section id="prozess" className="bg-[#F6F7FB] py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">So sind wir vorgegangen</h2>
              <p className="mt-2 text-gray-600">Strukturiert, transparent, mit klaren Meilensteinen.</p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t:'Briefing & Research', d:'Ziele, Zielgruppen, Indikationen' },
                { t:'UX & Content', d:'Sitemap, Wireframes, Microcopy' },
                { t:'UI & Dev', d:'Komponenten, Templates, ACF' },
                { t:'Launch & Tracking', d:'QA, Analytics, Terminflow' },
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
                  <li>Mehr Anfragen durch klaren Termin‑Flow</li>
                  <li>Hohe mobile Nutzbarkeit und Lesbarkeit</li>
                  <li>Pflegeleichte Inhalte dank ACF‑Modulen</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900">Learnings</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Vertrauenssignale (Team, Bewertungen) prominent platzieren</li>
                  <li>Klarer Sprachstil reduziert Komplexität</li>
                  <li>Modulare Struktur erleichtert Erweiterungen</li>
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
              <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 relative" onClick={() => setLightbox((s) => ({ ...s, open: false }))}>
                <button onClick={() => setLightbox((s) => ({ ...s, open: false }))} aria-label="Schließen" className="absolute top-3 right-3 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900 shadow z-50">×</button>
                <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
                  <div className="relative h-[70vh] bg-black">
                    <Image src={project.sections[lightbox.index].image} alt={`${project.title} – ${project.sections[lightbox.index].title}`} fill className="object-contain" placeholder="empty" quality={100} unoptimized />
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
                    <button onClick={() => setLightbox((s) => ({ ...s, index: (s.index - 1 + project.sections.length) % project.sections.length }))} className="m-2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900" aria-label="Vorheriges Bild">‹</button>
                  </div>
                  <div className="absolute inset-y-0 right-0 flex items-center">
                    <button onClick={() => setLightbox((s) => ({ ...s, index: (s.index + 1) % project.sections.length }))} className="m-2 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-gray-900" aria-label="Nächstes Bild">›</button>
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
        <section className="bg-[#F6F7FB] py-12">
          <div className="max-w-5xl mx-auto px-4 md:px-8">
            <h2 className="text-2xl font-semibold">FAQ zum Projekt</h2>
            <div className="mt-6 space-y-4">
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Was war das wichtigste Ziel?</summary>
                <p className="mt-2 text-sm text-gray-700">Ein klarer, vertrauensvoller Auftritt mit schlankem Weg zur Terminbuchung – besonders auf dem Smartphone.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Wie wurde SEO berücksichtigt?</summary>
                <p className="mt-2 text-sm text-gray-700">Saubere semantische Struktur, strukturierte Daten, optimierte Bilder und eine klare interne Verlinkung zwischen Leistungen und FAQs.</p>
              </details>
              <details className="group rounded-xl bg-white border border-gray-200 p-5">
                <summary className="cursor-pointer font-medium text-gray-900">Kann die Seite einfach erweitert werden?</summary>
                <p className="mt-2 text-sm text-gray-700">Ja. Dank modularer ACF‑Blöcke lassen sich neue Leistungsseiten oder Inhalte ohne Bruch ergänzen.</p>
              </details>
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: [
                    { "@type": "Question", name: "Was war das wichtigste Ziel?", acceptedAnswer: { "@type": "Answer", text: "Ein klarer, vertrauensvoller Auftritt mit schlankem Weg zur Terminbuchung – besonders auf dem Smartphone." } },
                    { "@type": "Question", name: "Wie wurde SEO berücksichtigt?", acceptedAnswer: { "@type": "Answer", text: "Saubere semantische Struktur, strukturierte Daten, optimierte Bilder und eine klare interne Verlinkung zwischen Leistungen und FAQs." } },
                    { "@type": "Question", name: "Kann die Seite einfach erweitert werden?", acceptedAnswer: { "@type": "Answer", text: "Ja. Dank modularer ACF‑Blöcke lassen sich neue Leistungsseiten oder Inhalte ohne Bruch ergänzen." } },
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
