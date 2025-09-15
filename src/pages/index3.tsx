import Head from "next/head";
import dynamic from "next/dynamic";
import type { GetServerSideProps } from "next";
import Link from "next/link";
import Section from "../components/Section";
import CostCalculator from "../components/CostCalculator";
import KundenstimmenSlider from "../components/KundenstimmenSlider";
import CalendlyBooking from "../components/CalendlyBooking";
import BlogSlider from "../components/BlogSlider";
import { getYouTubeId } from "../../utils/youtube";
import { useState, type ReactNode } from "react";

const StickyEmailButton = dynamic(() => import("../components/StickyEmailButton"), { ssr: false });

type LatestPost = {
  id: string | number;
  title: string;
  slug?: string;
  date: string;
  category?: string;
  image?: string;
  images?: string[];
};

const Index3 = ({ latestPosts = [] as LatestPost[] }: { latestPosts: LatestPost[] }) => {
  // Tabs/Accordion content
  type ServiceKey = "webseite" | "webdesigner" | "agentur";
  type Feature = { title: string; content?: string };
  const serviceTabs: {
    key: ServiceKey;
    label: string;
    paragraphs: ReactNode[];
    features: Feature[];
  }[] = [
    {
      key: "webseite",
      label: "Website erstellen lassen in Wien",
      paragraphs: [
        (
          <>
            Unsere Webdesign-Agentur in Wien entwickelt Websites mit klarem Fokus auf Sichtbarkeit und Leads. Wir analysieren Ziele, Zielgruppen und Wettbewerb und leiten daraus eine Sitemap ab, die Suchintentionen trifft. {" "}
            <Link href="/" className="underline decoration-dotted text-indigo-200 hover:text-white">Webagentur Wien</Link>
          </>
        ),
        (
          <>
            Die Umsetzung ist technisch sauber, schnell und SEO-stark. So entsteht eine Website, die zu Ihrer Marke passt, professionell wirkt und nachweislich Anfragen generiert. {" "}
            <Link href="/website-erstellen-lassen-wien" className="underline decoration-dotted text-indigo-200 hover:text-white">Website erstellen lassen</Link>
          </>
        ),
      ],
      features: [
        {
          title: "Planung & Strategie",
          content:
            "Briefing, Zieldefinition und Wettbewerbsanalyse führen zu einer Informationsarchitektur, die Nutzer:innen schnell zum Kontakt führt.",
        },
        {
          title: "Technische Umsetzung",
          content:
            "Modularer, suchmaschinenfreundlicher Code mit Fokus auf Core Web Vitals – stabil, schnell und CMS-fähig.",
        },
        {
          title: "SEO-Basis & Tracking",
          content:
            "Onpage-SEO ab Tag 1 (Titles/Meta, interne Links, Schema) plus Event-Tracking für Leads, Anrufe und Formulare.",
        },
      ],
    },
    {
      key: "webdesigner",
      label: "Webdesigner in Wien",
      paragraphs: [
        (
          <>
            Unsere Webdesigner verbinden starke UX/UI mit klaren Botschaften und CTAs – für spürbar bessere Interaktionsraten. {" "}
            <Link href="/webdesign-und-entwicklungsdienste" className="underline decoration-dotted text-indigo-200 hover:text-white">Webdesigner Wien</Link>
          </>
        ),
        (
          <>
            Responsive und barrierearme Gestaltung sorgt dafür, dass Ihre Inhalte auf allen Geräten überzeugen und professionell wirken. {" "}
            <Link href="/" className="underline decoration-dotted text-indigo-200 hover:text-white">Webagentur Wien</Link>
          </>
        ),
      ],
      features: [
        {
          title: "UX/UI & Conversion",
          content:
            "Klare Hierarchien, präzise Microcopy und visuelle Führung nehmen Hürden und leiten zum nächsten Schritt.",
        },
        {
          title: "Responsive & Barrierefreiheit",
          content:
            "Mobile-First, solide Accessibility-Basics und performante Komponenten reduzieren Absprünge und erhöhen die Verweildauer.",
        },
        {
          title: "Markenauftritt & Visuals",
          content:
            "Konsistentes Branding und visuelles Storytelling machen Ihre Marke wiedererkennbar – besonders für Zielgruppen in Wien.",
        },
      ],
    },
    {
      key: "agentur",
      label: "Agentur für Webdesign",
      paragraphs: [
        (
          <>
            Full-Service aus einer Hand: Strategie, Content, Design, Entwicklung und Onpage-SEO – mit Fixpreis, Meilensteinen und wöchentlichen Updates. {" "}
            <Link href="/" className="underline decoration-dotted text-indigo-200 hover:text-white">Webagentur Wien</Link>
          </>
        ),
        (
          <>
            Nach dem Launch begleiten wir Sie mit Wartung, Security und datengetriebener Weiterentwicklung, damit die Website dauerhaft performt. {" "}
            <Link href="/website-erstellen-lassen-wien" className="underline decoration-dotted text-indigo-200 hover:text-white">Website erstellen lassen</Link>
          </>
        ),
      ],
      features: [
        {
          title: "Full-Service & Projektsteuerung",
          content:
            "Ein Team, ein Fahrplan, ein Ansprechpartner – transparent gesteuert bis zum Go-Live.",
        },
        {
          title: "Wartung & Weiterentwicklung",
          content:
            "Updates, Backups und Monitoring plus Iterationen auf Basis von Analytics und Tests – statt Einmal-Projekt.",
        },
        {
          title: "Content & Local-SEO (Wien)",
          content:
            "Suchintention-Texte, lokale Signale und interne Verlinkung erhöhen die Sichtbarkeit in Wien und bringen qualifizierte Anfragen.",
        },
      ],
    },
  ];

  const [openFaq1, setOpenFaq1] = useState<number>(0);

  // State for #unseredienstleistungenblack2 (separate to avoid conflicts)
  const [selectedTab2, setSelectedTab2] = useState<ServiceKey>("webseite");
  const [openFeature2, setOpenFeature2] = useState<number>(-1);
  const tabKeys2: ServiceKey[] = serviceTabs.map((s) => s.key);
  const onTabsKeyDown2 = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const idx = tabKeys2.indexOf(selectedTab2);
    const nextIdx = e.key === "ArrowRight" ? (idx + 1) % tabKeys2.length : (idx - 1 + tabKeys2.length) % tabKeys2.length;
    setSelectedTab2(tabKeys2[nextIdx]);
  };

  const oneLiners: Record<ServiceKey, string> = {
    webseite: "Planbar, schnell, SEO-stark: von der Idee bis zum Go-Live.",
    webdesigner: "UX/UI mit Conversion-Fokus: klare Führung, starke CTAs.",
    agentur: "Full-Service: Strategie, Content, Entwicklung & Betreuung.",
  };
  const mailtoUrl =
    "mailto:hallo@web-austria.at?subject=Anfrage%20Webdesign%20in%20Wien&body=Name:%0AFirma:%0AProjektziel:%0ATimeline:%0ABudgetrahmen:%0ATelefon:%0A";

  return (
    <>
      <Head>
        <title>Web Agentur & Webdesign in Wien | Web Austria</title>
        <meta
          name="description"
          content="Wir entwickeln moderne und performante Websites für Unternehmen in Wien und ganz Österreich. Design, Technik und SEO für messbare Ergebnisse."
        />
      </Head>

      {/* HeaderActionsIndex3 – only on this page */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mt-2">
        <div className="flex justify-end items-center gap-3">
          <a
            href="#kostenrechner"
            onClick={(e) => {
              const target = document.querySelector('#kostenrechner');
              if (target) {
                e.preventDefault();
                (target as HTMLElement).scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm"
            aria-label="Kostenrechner öffnen"
            data-event="nav_cost_calculator_click"
          >
            Kosten berechnen
          </a>
          <a
            href={mailtoUrl}
            className="text-sm text-gray-700 hover:text-blue-700 underline decoration-dotted"
            aria-label="E-Mail an Web Austria schreiben – wir antworten innerhalb von 24 Stunden"
            data-event="nav_mail_click"
          >
            Mail
          </a>
        </div>
      </div>

      {/* HERO (#hero1) */}
      <Section
        id="hero1"
        bg="bg-gradient-to-b from-white to-blue-50"
        padding="py-6 md:py-6"
        innerClassName="relative z-10 pb-10"
      >
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-700"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
            Digital stark. Sichtbar wachsen.
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.2] md:leading-[1.45] mb-3 md:mb-4">
            Web Agentur &
            <span className="block bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">Webdesign in Wien</span>
          </h1>
          <p className="mt-2 md:mt-4 text-gray-600 md:text-lg">
            Lassen Sie uns über Ihr Projekt sprechen – unverbindlich, transparent und auf Augenhöhe. Gemeinsam definieren wir Zielgruppe, Struktur und Inhalte –
            und machen Ihre Website zu einem Werkzeug, das konstant Anfragen generiert.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <a
              href="#calendlysektion1"
              className="inline-flex w-full sm:w-auto items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition"
              aria-label="Kostenloses Erstgespräch sichern – öffnet den Calendly-Dialog"
            >
              Kostenloses Erstgespräch sichern
            </a>
            <Link
              href="#kalkulator1"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm"
              aria-label="Website-Kosten berechnen – Webagentur Wien, Webdesign Wien, Website erstellen lassen"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              </span>
              Website-Kosten berechnen
            </Link>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Oder direkt mailen: <a href={mailtoUrl} className="underline decoration-dotted">hallo@web-austria.at</a>
          </p>
          <p className="mt-3 text-xs text-gray-500">Dauer: ca. 30 Minuten · Online oder persönlich in Wien</p>
        </div>

        {/* Trust/KPI-Bereich – vier Karten, vorhandenes Layout beibehalten */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {[
            { k: "150+", l1: "Projekte ·", l2: "erfolgreich umgesetzt" },
            { k: "98%", l1: "Zufriedenheit ·", l2: "laut Kundenfeedback" },
            { k: "5+", l1: "Jahre ·", l2: "Erfahrung im Web" },
            { k: "Support", l1: "aus Wien ·", l2: "persönlich & schnell" },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-6 text-center"
              title="Webagentur Wien, Webdesign Wien, Website erstellen lassen"
            >
              <div className={`text-3xl font-extrabold ${i===3? 'text-violet-600':'text-blue-600'}`}>{s.k}</div>
              <div className="mt-1 text-gray-700 text-sm">{s.l1}{s.l2? ' ' + s.l2 : ''}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Video Tutorial Section (#video1) */}
      <section id="video1" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left copy */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-blue-700"><path d="M8 5v14l11-7z"/></svg>
                Video Tutorial
              </span>

              <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-snug text-gray-900">
                5 Fragen, die Sie einer <span className="text-blue-600">Agentur</span> stellen sollten
              </h2>
              <p className="mt-3 text-gray-600">
                Kurz und konkret: Diese fünf Fragen helfen Ihnen, die richtige Entscheidung für Ihre Website zu treffen – transparent, planbar und zielführend.
              </p>

              <ul className="mt-6 space-y-4">
                {[{
                  title: "Welche Ziele verfolgen wir und wie messen wir Erfolg?",
                  desc: "Klare KPI/Conversion-Ziele, Definition von Messpunkten und Reporting.",
                },{
                  title: "Wie sieht der Prozess und Zeitplan aus?",
                  desc: "Transparenter Ablauf von Kick-off bis Launch inkl. Meilensteine.",
                },{
                  title: "Welche Leistungen sind enthalten?",
                  desc: "Design, Content, SEO, Performance, Tracking – was ist dabei, was optional?",
                },{
                  title: "Wie erfolgt Betreuung nach dem Launch?",
                  desc: "Wartung, Updates, Weiterentwicklung und klare Reaktionszeiten im Support.",
                },{
                  title: "Welche Kosten fallen an – einmalig und laufend?",
                  desc: "Transparenter Kostenvoranschlag, Zahlungsplan und Betriebskosten (Hosting, Lizenzen).",
                }].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 md:h-6 md:w-6 items-center justify-center rounded-full bg-blue-600 text-white text-[10px] md:text-sm shrink-0">✓</span>
                    <div>
                      <p className="font-medium text-gray-900">{item.title}</p>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <a href="#calendlysektion1" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">
                  Kostenlose Beratung
                </a>
                <span className="inline-flex items-center gap-2 text-sm text-gray-700 bg-gray-100 border border-gray-200 px-3 py-2 rounded-lg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700"><path d="M8 5v14l11-7z"/></svg>
                  12 Min Video
                </span>
              </div>
            </div>

            {/* Right video */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              {(() => {
                const videoId = getYouTubeId("https://youtu.be/8cmEpzDO2QY");
                return (
                  <div className="relative">
                    {/* New badge */}
                    <span className="absolute -top-3 left-3 z-10 inline-flex items-center rounded-full bg-blue-600 text-white text-xs font-semibold px-2 py-1 shadow">
                      Neu
                    </span>
                    <div className="relative w-full overflow-hidden rounded-xl shadow-xl border border-gray-200" style={{ paddingTop: "56.25%" }}>
                      <iframe
                        className="absolute top-0 left-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${videoId}?rel=0&showinfo=1&modestbranding=1`}
                        title="Wie entstehen erfolgreiche Websites?"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* KPIs */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: '75%', label: 'der Nutzer', sub: 'beurteilen die Glaubwürdigkeit eines Unternehmens anhand des Webdesigns', color: 'text-blue-600', ico: '👁️' },
              { val: '50 ms', label: 'entscheiden Nutzer', sub: 'ob sie auf Ihrer Website bleiben oder abspringen – der erste Eindruck zählt', color: 'text-sky-600', ico: '🕒' },
              { val: '60%', label: 'aller Suchanfragen', sub: 'erfolgen mobil – Responsive Design ist nicht optional, sondern Standard', color: 'text-green-600', ico: '📱' },
              { val: '+200%', label: 'mehr Umsatz', sub: 'erzielen Firmen mit einer professionellen Website im Vergleich zu Mitbewerbern', color: 'text-purple-600', ico: '💹' }
            ].map((kpi, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
                <div className="text-2xl" aria-hidden>{kpi.ico}</div>
                <div className={`mt-3 text-3xl font-extrabold ${kpi.color}`}>{kpi.val}</div>
                <p className="text-sm text-gray-600 mt-1">{kpi.label}</p>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{kpi.sub}</p>
              </div>
            ))}
          </div>

          {/* Kosten des Wartens */}
          <div className="mt-12 bg-white border border-gray-200 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center shadow-sm">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold text-gray-900">Die Kosten des Wartens</h3>
              <div className="mt-4 space-y-3 text-gray-700">
                <p>Jeder Tag ohne professionelle Website bedeutet verlorene Kunden – Ihre Konkurrenz ist schon sichtbar.</p>
                <p>38% der Besucher verlassen eine Seite sofort, wenn sie unattraktiv oder langsam wirkt.</p>
                <p>Google bevorzugt moderne, schnelle Websites – ohne Optimierung bleiben Sie unsichtbar.</p>
              </div>
            </div>
            <div className="md:col-span-1">
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-6 text-center">
                <div className="text-5xl font-extrabold text-red-600">–40%</div>
                <p className="mt-2 text-gray-900 font-medium">weniger Umsatz</p>
                <p className="mt-1 text-sm text-red-700">riskieren Unternehmen ohne professionelle Online‑Präsenz gegenüber digitalen Vorreitern</p>
              </div>
              <p className="mt-2 text-[11px] leading-snug text-gray-500 text-center">
                Quelle: branchenübergreifende Benchmarks / Projektdaten
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Unsere Dienstleistungen – Black Variant 2 (#unseredienstleistungenblack2) */}
      <section id="unseredienstleistungenblack2" className="relative overflow-hidden bg-[#070C17]">
        {/* Ambient gradients */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="absolute bottom-[-120px] right-[-60px] h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-blue-400/10 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-18 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Vertical tabs (left) */}
            <aside className="lg:col-span-4">
              <div className="h-full flex items-center">
                <div
                  role="tablist"
                  aria-label="Dienstleistungen Tabs – Black2"
                  onKeyDown={onTabsKeyDown2}
                  className="mt-3 space-y-2 max-w-lg w-full mx-auto lg:mx-0"
                >
                  {serviceTabs.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => { setSelectedTab2(t.key); setOpenFeature2(-1); }}
                      role="tab"
                      aria-selected={selectedTab2 === t.key}
                      aria-controls={`black2-panel-${t.key}`}
                      className={`group w-full text-left rounded-xl border transition-all md:text-base text-sm px-4 py-3 flex items-center justify-between ${
                        selectedTab2 === t.key
                          ? "bg-white/10 border-white/20 text-white shadow-[0_10px_40px_rgba(56,189,248,0.15)]"
                          : "bg-white/5 border-white/10 text-indigo-200 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`h-6 w-6 rounded-full flex items-center justify-center text-xs ${
                          selectedTab2 === t.key ? "bg-sky-500/30 text-sky-300" : "bg-white/10 text-indigo-300"
                        }`}>★</span>
                        <span>
                          <span className="font-medium block">{t.label}</span>
                          <span className="block text-[11px] text-indigo-300/90">{oneLiners[t.key]}</span>
                        </span>
                      </span>
                      <span className={`flex items-center transition-transform ${selectedTab2 === t.key ? "md:translate-x-0.5" : ""}`}>
                        <span
                          className={`md:hidden inline-flex h-8 w-8 items-center justify-center rounded-full border text-base ${
                            selectedTab2 === t.key
                              ? "bg-sky-500/30 text-sky-100 border-white/20"
                              : "bg-white/10 text-indigo-200 border-white/10"
                          }`}
                          aria-hidden
                        >
                          ↓
                        </span>
                        <span className="hidden md:inline" aria-hidden>➜</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Content (right) */}
            <div className="lg:col-span-8 text-indigo-100">
              {(() => {
                const current = serviceTabs.find((s) => s.key === selectedTab2)!;
                const [first, ...rest] = current.label.split(" ");
                return (
                  <h2 className="text-3xl md:text-4xl font-semibold leading-tight text-white">
                    <span className="text-sky-400">{first}</span> {rest.join(" ")}
                  </h2>
                );
              })()}

              {/* Intro in glass card */}
              <div id={`black2-panel-${selectedTab2}`} role="tabpanel" aria-labelledby={selectedTab2} className="mt-4">
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 md:p-6 shadow-[0_10px_35px_rgba(0,0,0,0.25)]">
                  <div className="space-y-3 text-indigo-200/90">
                    {serviceTabs.find((s) => s.key === selectedTab2)!.paragraphs.map((p, i) => (
                      <p key={i} className="md:text-base text-sm leading-relaxed">{p}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Feature cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {serviceTabs.find((s) => s.key === selectedTab2)!.features.map((f, idx) => (
                  <div key={idx} className="group rounded-2xl bg-white/[0.06] border border-white/10 p-5 hover:bg-white/[0.10] transition relative overflow-hidden">
                    <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-500/10 group-hover:bg-sky-500/20 transition" />
                    <div className="flex items-start gap-3">
                      <span className="h-8 w-8 shrink-0 rounded-full bg-sky-500/20 text-sky-300 flex items-center justify-center font-semibold">{idx + 1}</span>
                      <div>
                        <p className="font-medium text-white">{f.title}</p>
                        {f.content && (
                          <p className="mt-1 text-sm text-indigo-200/90">{f.content}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Removed services section (black variant 1) */}

      {/* 4) Prozess in 6 Steps (#content4) */}
      <section id="content4" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Ihr Weg zur perfekten Website</h2>
            <p className="mt-3 text-gray-600">
              Transparenter Prozess – von der ersten Idee bis zum erfolgreichen Go-Live. Klare Schritte, planbare Kosten, sichtbare Ergebnisse.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { n: 1, title: 'Kostenlose Erstberatung', desc: 'Wir analysieren Ihr Unternehmen, Ihre Ziele und Zielgruppen – unverbindlich und kostenlos.', note: '60–90 Minuten Gespräch' },
              { n: 2, title: 'Konzept & Angebot', desc: 'Auf Basis der Analyse entwickeln wir eine Sitemap, Funktionsübersicht und ein transparentes Fixpreis-Angebot.', note: 'Schriftliches Konzept + Angebot' },
              { n: 3, title: 'Design & Prototyp', desc: 'Wireframes und Design-Entwürfe mit bis zu 3 Feedback-Runden – so lange, bis alles passt.', note: '3 Revisionen inklusive' },
              { n: 4, title: 'Entwicklung', desc: 'Umsetzung mit modernen Technologien, SEO-Basics und Core Web Vitals im Blick.', note: 'Wöchentliche Status-Updates' },
              { n: 5, title: 'Testing & Optimierung', desc: 'Umfassende Tests auf Geräten und Browsern, Feinschliff bei Ladezeit und Nutzerführung.', note: 'Technische & visuelle Qualitätskontrolle' },
              { n: 6, title: 'Launch & Support', desc: 'Domain, Hosting, Go-Live und begleitender Support. Danach optional Wartung & SEO-Betreuung.', note: '30 Tage Support inklusive' }
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center font-semibold bg-blue-50 text-blue-700 border border-blue-200">{s.n}</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                  <p className="mt-2 text-sm text-blue-700">{s.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
            <h3 className="text-xl font-semibold text-gray-900">Bereit für Ihre neue Website?</h3>
            <p className="mt-2 text-gray-600">Buchen Sie jetzt Ihr kostenloses Erstgespräch und erhalten Sie ein individuelles Angebot.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href="#calendlysektion1" className="px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Kostenlose Beratung buchen</a>
              <a href="/kontakt" className="px-5 py-3 rounded-xl bg-white border border-gray-300 hover:bg-gray-50">Angebot anfordern</a>
            </div>
          </div>
        </div>
      </section>

      {/* Kundenstimmen – Slider (Sandbox #KundenstimmenSlide1) + KPI-Strips */}
      <KundenstimmenSlider variant="light" />

      {/* 6) Kostenrechner */}
      <section id="kostenrechner">
        <CostCalculator />
      </section>

      {/* FAQ JSON-LD for Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Was kostet eine Website in Wien?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Kleine Business-Websites starten ab ca. 4.000 €. Der genaue Preis hängt von Umfang, Funktionen und gewünschtem Design ab. Für ein individuelles Angebot jetzt das kostenlose Erstgespräch buchen.",
                },
              },
              {
                "@type": "Question",
                name: "Wie lange dauert die Umsetzung?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Standardprojekte gehen meist in 4–6 Wochen online. Je mehr Inhalte und Sonderfunktionen, desto länger die Umsetzung.",
                },
              },
              {
                "@type": "Question",
                name: "Können Sie meine bestehende Website relaunchen?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Ja. Wir übernehmen Inhalte, modernisieren Design & Technik und verbessern Performance sowie SEO.",
                },
              },
              {
                "@type": "Question",
                name: "Ist Suchmaschinenoptimierung (SEO) inkludiert?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Onpage-SEO (Struktur, Ladezeiten, Meta-Daten) ist Standard. Erweiterte SEO-Pakete sind optional.",
                },
              },
              {
                "@type": "Question",
                name: "Arbeiten Sie nur für Wien?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Nein. Wir sitzen in Wien, betreuen aber Kund:innen in ganz Österreich – auch remote.",
                },
              },
              {
                "@type": "Question",
                name: "Können wir Inhalte selbst pflegen?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Ja. Sie erhalten ein leicht bedienbares CMS und eine Einschulung, damit Sie Änderungen selbst vornehmen können.",
                },
              },
              {
                "@type": "Question",
                name: "Was passiert nach dem Go-Live?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Auf Wunsch kümmern wir uns um Hosting, Wartung, Backups und Updates, damit die Website langfristig stabil läuft.",
                },
              },
              {
                "@type": "Question",
                name: "Wie starten wir am besten?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text:
                    "Mit einem kostenlosen Erstgespräch. Dort klären wir Ihre Ziele und erstellen ein konkretes Angebot mit Fixpreis.",
                },
              },
            ],
          }),
        }}
      />

      {/* 7) FAQ – Light Variant (Sandbox #faq1) with replaced content */}
      <section id="faq1" className="bg-[#F6F7FB]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">

          <div className="text-center mb-8 md:mb-10">
            <span className="inline-block text-[11px] tracking-wide bg-black text-white/90 px-3 py-1 rounded-full mb-3">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-semibold text-gray-900">Kurz &amp; klar: Häufige Fragen zum Webdesign</h2>
            <p className="mt-3 text-gray-600 md:text-lg">Antworten auf die wichtigsten Fragen rund um Kosten, Dauer und Leistungen – transparent und verständlich.</p>
          </div>

          {(() => {
            const faqs = [
              {
                q: "Was kostet eine Website in Wien?",
                a: (
                  <>
                    Kleine Business-Websites starten ab ca. 4.000 €. Der genaue Preis hängt von Umfang, Funktionen und gewünschtem Design ab.{" "}
                    <a href="#calendlysektion1" className="underline decoration-2 underline-offset-4 text-blue-700 hover:text-blue-900">Kostenloses Erstgespräch</a>. {" "}
                    Oder schicken Sie uns kurz Ihr Vorhaben an {" "}
                    <a href={mailtoUrl} className="underline decoration-dotted text-blue-700 hover:text-blue-900">hallo@web-austria.at</a> – wir melden uns am selben Werktag.
                  </>
                ),
              },
              {
                q: "Wie lange dauert die Umsetzung?",
                a: "Standardprojekte gehen meist in 4–6 Wochen online. Je mehr Inhalte und Sonderfunktionen, desto länger die Umsetzung.",
              },
              {
                q: "Können Sie meine bestehende Website relaunchen?",
                a: "Ja. Wir übernehmen Inhalte, modernisieren Design & Technik und verbessern Performance sowie SEO.",
              },
              {
                q: "Ist Suchmaschinenoptimierung (SEO) inkludiert?",
                a: "Onpage-SEO (Struktur, Ladezeiten, Meta-Daten) ist Standard. Erweiterte SEO-Pakete sind optional.",
              },
              {
                q: "Arbeiten Sie nur für Wien?",
                a: "Nein. Wir sitzen in Wien, betreuen aber Kund:innen in ganz Österreich – auch remote.",
              },
              {
                q: "Können wir Inhalte selbst pflegen?",
                a: "Ja. Sie erhalten ein leicht bedienbares CMS und eine Einschulung, damit Sie Änderungen selbst vornehmen können.",
              },
              {
                q: "Was passiert nach dem Go-Live?",
                a: "Auf Wunsch kümmern wir uns um Hosting, Wartung, Backups und Updates, damit die Website langfristig stabil läuft.",
              },
              {
                q: "Wie starten wir am besten?",
                a: "Mit einem kostenlosen Erstgespräch. Dort klären wir Ihre Ziele und erstellen ein konkretes Angebot mit Fixpreis.",
              },
            ];
            return (
              <ul className="space-y-4">
                {faqs.map((item, idx) => {
                  const open = openFaq1 === idx;
                  return (
                    <li key={idx} className="">
                      <div className={`rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.08)] overflow-hidden border ${open ? "border-transparent" : "border-gray-200"}`}>
                        <button
                          onClick={() => setOpenFaq1(open ? -1 : idx)}
                          className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors ${
                            open
                              ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
                              : "bg-white text-gray-900 hover:bg-gray-50"
                          }`}
                          aria-expanded={open}
                        >
                          <span className="font-medium text-base md:text-lg">{item.q}</span>
                          <svg
                            className={`h-5 w-5 flex-none transition-transform ${open ? "rotate-180 text-white/90" : "text-gray-500"}`}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </button>

                        {open && (
                          <div className="bg-white px-5 pb-5 pt-4 text-gray-600 text-sm md:text-base">
                            {item.a}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            );
          })()}
        </div>
      </section>

      {/* 8) Calendly Booking Anchor Section */}
      <CalendlyBooking id="calendlysektion1" />

      {/* 9) Blog – Slider ähnlich Projekte */}
      <BlogSlider posts={latestPosts} />
      {/* Sticky E-Mail Button: nur auf index3 */}
      <StickyEmailButton />
    </>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  const fallbackPosts: LatestPost[] = [
    {
      id: "static-1",
      title: "Webdesign Salzburg",
      slug: "webdesign-salzburg-agentur",
      date: "2025-08-18T00:00:00.000Z",
      category: "Allgemein",
      images: ["/assets/images/blog-22.png"],
    },
    {
      id: "static-2",
      title: "Was ist Webdesign?",
      slug: "was-ist-webdesign",
      date: "2025-07-25",
      category: "Allgemein",
      image: "/assets/images/blogwas.png",
    },
    {
      id: "static-3",
      title: "Webdesign Österreich",
      slug: "webdesign-oesterreich",
      date: "2025-07-10",
      category: "Allgemein",
      image: "/assets/images/blog11.png",
    },
  ];

  try {
    const res = await fetch("https://backend.web-austria.at/api/blogs");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: LatestPost[] = await res.json();
    const normalized = (Array.isArray(data) ? data : [])
      .filter((p) => p && p.title && p.date)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 6);
    return { props: { latestPosts: normalized.length ? normalized : fallbackPosts } };
  } catch (e) {
    console.error("Error fetching blogs:", e);
    return { props: { latestPosts: fallbackPosts } };
  }
};

export default Index3;

