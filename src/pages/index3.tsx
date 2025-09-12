import Head from "next/head";
import type { GetServerSideProps } from "next";
import Link from "next/link";
import Image from "next/image";
import Section from "../components/Section";
import CostCalculator from "../components/CostCalculator";
import KundenstimmenSlider from "../components/KundenstimmenSlider";
import CalendlyBooking from "../components/CalendlyBooking";
import BlogSlider from "../components/BlogSlider";
import ChartImg from "../../public/assets/images/straightup-chart.png";
import { useState } from "react";

type LatestPost = {
  id: string | number;
  title: string;
  slug?: string;
  date: string;
  category?: string;
  image?: string;
  images?: string[];
};

const Index2 = ({ latestPosts = [] as LatestPost[] }: { latestPosts: LatestPost[] }) => {
  // Tabs/Accordion content for #unseredienstleistungenblack1
  type ServiceKey = "webseite" | "webdesigner" | "agentur";
  type Feature = { title: string; content?: string };
  const serviceTabs: {
    key: ServiceKey;
    label: string;
    paragraphs: string[];
    features: Feature[];
  }[] = [
    {
      key: "webseite",
      label: "Website erstellen lassen in Wien",
      paragraphs: [
        "Unsere Webdesign-Agentur in Wien entwickelt Websites mit klarem Fokus auf Sichtbarkeit und Leads. Wir analysieren Ziele, Zielgruppen und Wettbewerb und leiten daraus eine Sitemap ab, die Suchintentionen trifft.",
        "Die Umsetzung ist technisch sauber, schnell und SEO-stark. So entsteht eine Website, die zu Ihrer Marke passt, professionell wirkt und nachweislich Anfragen generiert.",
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
        "Unsere Webdesigner verbinden starke UX/UI mit klaren Botschaften und CTAs – für spürbar bessere Interaktionsraten.",
        "Responsive und barrierearme Gestaltung sorgt dafür, dass Ihre Inhalte auf allen Geräten überzeugen und professionell wirken.",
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
        "Full-Service aus einer Hand: Strategie, Content, Design, Entwicklung und Onpage-SEO – mit Fixpreis, Meilensteinen und wöchentlichen Updates.",
        "Nach dem Launch begleiten wir Sie mit Wartung, Security und datengetriebener Weiterentwicklung, damit die Website dauerhaft performt.",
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

  const [selectedTab, setSelectedTab] = useState<ServiceKey>("webseite");
  const [openFeature, setOpenFeature] = useState<number>(-1);
  const [openFaq1, setOpenFaq1] = useState<number>(0);
  const tabKeys: ServiceKey[] = serviceTabs.map((s) => s.key);
  const onTabsKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const idx = tabKeys.indexOf(selectedTab);
    const nextIdx = e.key === "ArrowRight" ? (idx + 1) % tabKeys.length : (idx - 1 + tabKeys.length) % tabKeys.length;
    setSelectedTab(tabKeys[nextIdx]);
  };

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
  return (
    <>
      <Head>
        <title>Webagentur & Webdesign in Wien – Websites, die Kunden gewinnen</title>
        <meta
          name="description"
          content="Wir entwickeln moderne und performante Websites für Unternehmen in Wien und ganz Österreich. Design, Technik und SEO für messbare Ergebnisse."
        />
      </Head>

      {/* HERO (#hero1) – Layout/Spacing/Styles beibehalten, nur Inhalte ersetzt */}
      <Section
        id="hero1"
        bg="bg-gradient-to-b from-white to-blue-50"
        padding="py-6 md:py-6"
        innerClassName="relative z-10 min-h-screen"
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
            Lassen Sie uns über Ihr Projekt sprechen – unverbindlich, transparent und auf Augenhöhe. Gemeinsam finden wir heraus,
            wie Ihre neue Website aussehen und welche Ergebnisse sie bringen kann.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3 md:gap-4">
            <a
              href="#calendlysektion1"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition"
              aria-label="Kostenloses Erstgespräch sichern – öffnet den Calendly-Dialog"
            >
              Kostenloses Erstgespräch sichern
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm"
              aria-label="Website-Kosten berechnen – Webagentur Wien, Webdesign Wien, Website erstellen lassen"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-white">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              </span>
              Website-Kosten berechnen
            </Link>
          </div>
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

      {/* 2) Zahlen & Kosten des Wartens (#content2) */}
      <section id="content2" className="bg-[#0B1220] text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold">Zahlen, die überzeugen</h2>
            <p className="mt-3 text-indigo-200 md:text-lg">
              Diese Kennzahlen zeigen, warum eine professionelle Website für Unternehmen in Wien unverzichtbar ist – und wie sie direkt Ihren Geschäftserfolg beeinflusst.
            </p>
          </div>

          {/* KPIs */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { val: '75%', label: 'der Nutzer', sub: 'beurteilen die Glaubwürdigkeit eines Unternehmens anhand des Webdesigns', color: 'text-blue-400', ico: '👁️' },
              { val: '50 ms', label: 'entscheiden Nutzer', sub: 'ob sie auf Ihrer Website bleiben oder abspringen – der erste Eindruck zählt', color: 'text-sky-400', ico: '🕒' },
              { val: '60%', label: 'aller Suchanfragen', sub: 'erfolgen mobil – Responsive Design ist nicht optional, sondern Standard', color: 'text-green-400', ico: '📱' },
              { val: '+200%', label: 'mehr Umsatz', sub: 'erzielen Firmen mit einer professionellen Website im Vergleich zu Mitbewerbern', color: 'text-purple-400', ico: '💹' }
            ].map((kpi, i) => (
              <div key={i} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <div className="text-2xl" aria-hidden>{kpi.ico}</div>
                <div className={`mt-3 text-3xl font-extrabold ${kpi.color}`}>{kpi.val}</div>
                <p className="text-sm text-indigo-100/90 mt-1">{kpi.label}</p>
                <p className="mt-2 text-sm text-indigo-200/80 leading-relaxed">{kpi.sub}</p>
              </div>
            ))}
          </div>

          {/* Kosten des Wartens */}
          <div className="mt-12 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold text-white">Die Kosten des Wartens</h3>
              <div className="mt-4 space-y-3 text-indigo-100/90">
                <p>Jeder Tag ohne professionelle Website bedeutet verlorene Kunden – Ihre Konkurrenz ist schon sichtbar.</p>
                <p>38% der Besucher verlassen eine Seite sofort, wenn sie unattraktiv oder langsam wirkt.</p>
                <p>Google bevorzugt moderne, schnelle Websites – ohne Optimierung bleiben Sie unsichtbar.</p>
              </div>
            </div>
            <div className="md:col-span-1">
              <div className="rounded-xl bg-red-500/15 border border-red-500/30 p-6 text-center">
                <div className="text-5xl font-extrabold text-red-400">–40%</div>
                <p className="mt-2 text-white font-medium">weniger Umsatz</p>
                <p className="mt-1 text-sm text-red-100/90">riskieren Unternehmen ohne professionelle Online‑Präsenz gegenüber digitalen Vorreitern</p>
              </div>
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
          <div className="text-center">
            <p className="text-[11px] tracking-wide uppercase text-indigo-300/90">Unsere Dienstleistungen</p>
            <div
              role="tablist"
              aria-label="Dienstleistungen Tabs – Black2"
              onKeyDown={onTabsKeyDown2}
              className="mt-3 flex flex-wrap justify-center gap-2"
            >
              {serviceTabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => { setSelectedTab2(t.key); setOpenFeature2(-1); }}
                  role="tab"
                  aria-selected={selectedTab2 === t.key}
                  aria-controls={`black2-panel-${t.key}`}
                  className={`px-4 py-2 rounded-full border text-sm transition-all ${
                    selectedTab2 === t.key
                      ? "bg-white/10 border-white/20 text-white shadow-[0_10px_40px_rgba(56,189,248,0.15)]"
                      : "bg-white/5 border-white/10 text-indigo-200 hover:bg-white/10"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-6 text-indigo-100 max-w-4xl mx-auto">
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

      

      {/* Unsere Dienstleistungen – Black Variant (#unseredienstleistungenblack1) */}
      <section id="unseredienstleistungenblack1" className="bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-16">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left: Image with overlay card */}
            <div className="relative hidden md:block md:col-span-4 md:self-center lg:ml-[-24px] xl:ml-[-48px] order-2 md:order-1">
              <div className="relative h-[220px] sm:h-[260px] md:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden bg-indigo-950/40 ring-1 ring-white/10">
                <Image
                  src={ChartImg}
                  alt="Analytics Screenshot"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Overlay card */}
              <div className="hidden md:block absolute left-4 bottom-4 md:left-6 md:bottom-6">
                <div className="backdrop-blur-sm bg-slate-900/80 border border-white/10 text-white rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4 shadow-lg max-w-[85%]">
                  <p className="font-semibold">{serviceTabs.find(s => s.key === selectedTab)?.label}</p>
                </div>
              </div>
            </div>

            {/* Right: Text content */}
            <div className="text-indigo-100 md:col-span-8 order-1 md:order-2">
              <p className="text-xs tracking-wide uppercase text-indigo-300">Unsere Dienstleistungen</p>

              {/* Top Tabs */}
              <div
                className="mt-3 flex flex-col md:flex-row gap-2 md:overflow-x-auto md:whitespace-nowrap md:no-scrollbar md:snap-x md:snap-mandatory"
                role="tablist"
                aria-label="Dienstleistungen Tabs"
                onKeyDown={onTabsKeyDown}
              >
                {serviceTabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => { setSelectedTab(t.key); setOpenFeature(-1); }}
                    className={`px-3 py-2 rounded-lg md:rounded-full border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/50 md:snap-start ${
                      selectedTab === t.key
                        ? "bg-sky-500/20 border-sky-400/40 text-white"
                        : "bg-white/5 border-white/10 text-indigo-200 hover:bg-white/10"
                    } w-full md:w-auto text-left md:text-center`}
                    role="tab"
                    aria-selected={selectedTab === t.key}
                    aria-controls={`panel-${t.key}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Title */}
              {(() => {
                const current = serviceTabs.find((s) => s.key === selectedTab)!;
                const [first, ...rest] = current.label.split(" ");
                return (
                  <h2 className="mt-3 text-3xl md:text-4xl font-semibold leading-tight text-white">
                    <span className="text-sky-400">{first}</span> {rest.join(" ")}
                  </h2>
                );
              })()}

              {/* Content area with fixed height to avoid layout shift */}
              <div
                id={`panel-${selectedTab}`}
                role="tabpanel"
                aria-labelledby={selectedTab}
                className="mt-4 md:mt-5 md:max-h-[420px] md:overflow-auto pr-1 no-scrollbar"
              >
                <div className="flex flex-col gap-5">
                  {/* Accordion features first on mobile, second on desktop */}
                  <div className="order-1 md:order-2 space-y-3">
                    {serviceTabs
                      .find((s) => s.key === selectedTab)!
                      .features.map((item, idx) => (
                        <div key={idx} className="rounded-xl border border-white/10 overflow-hidden bg-white/5">
                          <button
                            className="w-full text-left px-4 md:px-5 py-3 flex items-center justify-between gap-3 text-indigo-100 hover:text-white"
                            onClick={() => setOpenFeature(openFeature === idx ? -1 : idx)}
                            aria-expanded={openFeature === idx}
                          >
                            <span className="flex items-center gap-3">
                              <span className="h-6 w-6 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center">→</span>
                              <span className="font-medium">{item.title}</span>
                            </span>
                            <span className={`transition-transform ${openFeature === idx ? "rotate-90" : ""}`}>▸</span>
                          </button>
                          {openFeature === idx && item.content !== undefined && (
                            <div className="px-4 md:px-5 pb-4 text-sm text-indigo-200/90">
                              {item.content}
                            </div>
                          )}
                        </div>
                      ))}
                  </div>

                  {/* Paragraphs below accordion on mobile, above on desktop */}
                  <div className="order-2 md:order-1 space-y-4 text-indigo-200/90">
                    {serviceTabs
                      .find((s) => s.key === selectedTab)!
                      .paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
      <CostCalculator />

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
                    <a href="#calendlysektion1" className="underline decoration-2 underline-offset-4 text-blue-700 hover:text-blue-900">Kostenloses Erstgespräch</a>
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

export default Index2;
