import type { GetServerSideProps, NextPage } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Stars from "../../public/assets/images/stars.svg";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";
import ChartImg from "../../public/assets/images/straightup-chart.png";
import HomeImage from "../../public/assets/images/Home-image.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Mark from "../../public/assets/images/marku1.png";
import { useEffect, useRef, useState } from "react";
import CalendlyBooking from "../components/CalendlyBooking";
import CalendlyBooking2 from "../components/CalendlyBooking2";
import CostCalculator from "../components/CostCalculator";
import ProjectsSlider from "../components/ProjectsSlider";
import { getYouTubeId } from "../../utils/youtube";
interface BlogPost {
  id: number;
  title: string;
  date: string;
  content?: string;
  slug?: string;
  image?: string;
  images?: string[];
  category?: string;
}

const generateSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

type SandboxProps = { latestBlogPosts: BlogPost[] };

const Sandbox: NextPage<SandboxProps> = ({ latestBlogPosts }) => {
  const testimonials = [
    {
      quote:
        "Das Logo, Branding und Webdesign spiegeln genau das wider, was wir mit unserer Kanzlei vermitteln möchten – Klarheit, Vertrauen und Persönlichkeit. Ein großes Danke an das Team von Web Austria für die kreative und unermüdliche Begleitung auf diesem Weg. Wir freuen uns auf alles, was noch kommt – gemeinsam wachsen!",
      name: "Mark Marku",
      role: "Geschäftsführung",
      avatar: Mark,
    },
    {
      quote:
        "Wir sind super zufrieden mit dem Ergebnis. Web Austria hat für uns einen modernen Onlineshop erstellt, der perfekt zu unserer Marke passt. Die Zusammenarbeit war unkompliziert und professionell – alles lief reibungslos. Besonders stark war die SEO-Strategie: Unsere Sichtbarkeit bei Google ist seit dem Relaunch deutlich gestiegen. Danke für die tolle Arbeit!",
      name: "Fisnik Gjikokaj",
      role: "Geschäftsführung",
      avatar: Ekena,
    },
    {
      quote:
        "Unsere Investition in eine Website durch Web-Austria hat sich mehr als ausgezahlt. Zwar liegen die Kosten etwas über dem Durchschnitt, aber der WOW-Effekt unserer neuen Online-Präsenz ist unübertroffen. Unsere Website sticht nun deutlich aus der Masse heraus, ein echter Gewinn für unser Unternehmen.",
      name: "Jay Gushin",
      role: "CEO, StraightUp Consulting",
      avatar: Jay,
    },
    {
      quote:
        "Bis zu unserer Zusammenarbeit mit Web-Austria spiegelte unsere Website nicht wider, was unser Unternehmen einzigartig macht. Erst durch ihre Expertise erkannten wir, wie wichtig eine repräsentative Online-Präsenz ist. Jetzt ist unsere Website sowohl optisch als auch inhaltlich auf einem Top-Niveau und repräsentiert perfekt unsere Werte und unser Angebot.",
      name: "Claudia Dallinger",
      role: "CEO, CardSeven GmbH",
      avatar: Claudia,
    },
    {
      quote:
        "Als neugegründetes Unternehmen waren wir uns unsicher, welche Schritte für eine erfolgreiche Markenpräsenz notwendig sind. Die Beratung und Umsetzung durch Meriton von Web-Austria war erstklassig. Von unserem Logo bis zur Website wurde alles perfekt realisiert, sodass wir uns optimal am Markt positionieren können.",
      name: "Michael Tinhof",
      role: "CEO, Energie Konzept GmbH",
      avatar: Micheal,
    },
    {
      quote:
        "Trotz meiner langjährigen Erfahrung in der Branche fehlte es mir an einem erkennbaren Namen, einem Logo und einer Online-Präsenz. Dank Web-Austria habe ich jetzt nicht nur ein einprägsames Branding, sondern auch eine beeindruckende Website. Ich bin zufriedener denn je und fühle mich perfekt aufgestellt für die Zukunft.",
      name: "Wolfgang Geist",
      role: "Inhaber, Vienna Local Guide",
      avatar: Wolf,
    },
  ];

  type Progress = {
    pct: number;
    sizePct: number;
    canLeft: boolean;
    canRight: boolean;
  };

  const useSlider = (ref: React.RefObject<HTMLDivElement>) => {
    const [progress, setProgress] = useState<Progress>({
      pct: 0,
      sizePct: 0,
      canLeft: false,
      canRight: true,
    });
    const draggingRef = useRef(false);
    const startXRef = useRef(0);
    const startScrollRef = useRef(0);

    const scrollBy = (delta: number) => {
      const el = ref.current;
      if (!el) return;
      el.scrollBy({ left: delta, behavior: "smooth" });
    };

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const update = () => {
        const { scrollLeft, scrollWidth, clientWidth } = el;
        const max = Math.max(1, scrollWidth - clientWidth);
        const pct = Math.min(1, Math.max(0, scrollLeft / max));
        const sizePct = Math.min(
          1,
          clientWidth / Math.max(clientWidth, scrollWidth)
        );
        setProgress({
          pct,
          sizePct,
          canLeft: scrollLeft > 0,
          canRight: scrollLeft < max - 1,
        });
      };
      update();
      el.addEventListener("scroll", update as any, { passive: true } as any);
      window.addEventListener("resize", update);
      return () => {
        el.removeEventListener("scroll", update as any);
        window.removeEventListener("resize", update);
      };
    }, [ref]);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const onDown = (e: PointerEvent) => {
        draggingRef.current = true;
        startXRef.current = e.clientX;
        startScrollRef.current = el.scrollLeft;
        (el as any).setPointerCapture?.(e.pointerId);
        el.classList.add("grabbing");
      };
      const onMove = (e: PointerEvent) => {
        if (!draggingRef.current) return;
        const dx = e.clientX - startXRef.current;
        el.scrollLeft = startScrollRef.current - dx;
      };
      const onUp = (e: PointerEvent) => {
        draggingRef.current = false;
        el.classList.remove("grabbing");
        (el as any).releasePointerCapture?.(e.pointerId);
      };
      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointerleave", onUp);
      return () => {
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointerleave", onUp);
      };
    }, [ref]);

    return { progress, scrollBy } as const;
  };

  const scrollerRef1 = useRef<HTMLDivElement | null>(null);
  const scrollerRef2 = useRef<HTMLDivElement | null>(null);
  const { progress: progress1, scrollBy: scrollBy1 } = useSlider(scrollerRef1);
  const { progress: progress2, scrollBy: scrollBy2 } = useSlider(scrollerRef2);

  // Content for "Unsere Dienstleistungen – Black Variant"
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
      paragraphs: [],
      features: [
        {
          title: "Planung & Strategie",
          content:
            "Briefing zu Zielen, Zielgruppen und Wettbewerb; daraus entsteht eine Sitemap, die Suchintentionen trifft und schnell zum Kontakt führt.",
        },
        {
          title: "Technische Umsetzung",
          content:
            "Sauberer, modularer Code mit Fokus auf Core Web Vitals – schnell, stabil, suchmaschinenfreundlich und CMS-fähig.",
        },
        {
          title: "SEO-Basis & Tracking",
          content:
            "Onpage-SEO ab Tag 1 (Titles/Meta, interne Links, Schema) plus Lead-Tracking für Anrufe und Formulare.",
        },
      ],
    },
    {
      key: "webdesigner",
      label: "Webdesigner in Wien",
      paragraphs: [],
      features: [
        {
          title: "UX/UI & Conversion",
          content:
            "Klare Hierarchien, präzise Microcopy und starke CTAs führen Besucher:innen ohne Umwege zum nächsten Schritt.",
        },
        {
          title: "Responsive & Barrierefreiheit",
          content:
            "Mobile-First mit soliden Accessibility-Basics sorgt auf allen Geräten für schnelle, zugängliche Erlebnisse.",
        },
        {
          title: "Markenauftritt & Visuals",
          content:
            "Konsistentes Branding und visuelles Storytelling machen Ihre Marke wiedererkennbar – besonders für die Zielgruppe in Wien.",
        },
      ],
    },
    {
      key: "agentur",
      label: "Agentur für Webdesign",
      paragraphs: [],
      features: [
        {
          title: "Full-Service & Projektsteuerung",
          content:
            "Strategie, Content, Design, Entwicklung und Onpage-SEO aus einer Hand – mit Fixpreis, Meilensteinen und wöchentlichen Updates.",
        },
        {
          title: "Wartung & Weiterentwicklung",
          content:
            "Updates, Security und Monitoring plus datengetriebene Iterationen statt Einmal-Projekt.",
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
  const [openFaq2, setOpenFaq2] = useState<number>(0);
  const tabKeys: ServiceKey[] = serviceTabs.map((s) => s.key);

  const onTabsKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const idx = tabKeys.indexOf(selectedTab);
    const nextIdx = e.key === "ArrowRight" ? (idx + 1) % tabKeys.length : (idx - 1 + tabKeys.length) % tabKeys.length;
    setSelectedTab(tabKeys[nextIdx]);
  };

  return (
    <>
      <Head>
        <title>Sandbox – Kundenstimmen Slider</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className="bg-transparent">
        {/* Content 1 – Vorteile Grid */}
        <section id="content1" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#content1</span>
              <span className="text-xs text-gray-600">Sandbox Sektion</span>
            </div>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
                Die wichtigsten Vorteile einer professionellen Website
              </h2>
              <p className="mt-3 text-gray-600 md:text-lg">
                Eine professionelle Website bietet Ihrem Unternehmen zahlreiche Vorteile und Möglichkeiten,
                die weit über eine einfache Online-Präsenz hinausgehen.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  title: 'Globale Reichweite',
                  desc: 'Erreichen Sie Kunden weltweit, rund um die Uhr. Ihre Website arbeitet für Sie, auch wenn Sie schlafen. Erweitern Sie Ihren Markt über geografische Grenzen hinaus.',
                  tint: 'bg-blue-50',
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-blue-600"><path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20Zm1 17.93V19a8 8 0 01-1-.06V13H6.07A8 8 0 014 12c0-.7.09-1.37.26-2H12V4.07A8 8 0 0112 20c.34 0 .67-.02 1-.07ZM20 12c0 .7-.09 1.37-.26 2H13V6.26A8.01 8.01 0 0120 12Z"/></svg>
                  )
                },
                {
                  title: 'Messbare Erfolge',
                  desc: 'Verfolgen Sie genau, wie Ihre Website performt. Von Besucherzahlen bis zu Conversion-Raten – alle Daten sind messbar und optimierbar für maximalen Erfolg.',
                  tint: 'bg-sky-50',
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-600"><path fill="currentColor" d="M3 3h2v18H3V3Zm16 18h2V9h-2v12ZM13 21h2V5h-2v16ZM8 21h2V13H8v8Z"/></svg>
                  )
                },
                {
                  title: 'Kosteneffizient',
                  desc: 'Im Vergleich zu traditionellen Marketing-Methoden bietet eine Website das beste Preis-Leistungs-Verhältnis für langfristige Kundenakquise und Markenpräsenz.',
                  tint: 'bg-green-50',
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-green-600"><path fill="currentColor" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4Zm1 16h-2v-2H9v-2h2V9h2v4h2v2h-2v2Z"/></svg>
                  )
                },
                {
                  title: 'Kundenbindung',
                  desc: 'Bauen Sie eine starke Beziehung zu Ihren Kunden auf. Durch regelmäßige Updates, Newsletter und interaktive Inhalte bleiben Sie in Erinnerung.',
                  tint: 'bg-purple-50',
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-purple-600"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3ZM8 11c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.67 0-8 1.34-8 4v3h10v-3c0-2.66-5.33-4-8-4Zm8 0c-.29 0-.62.02-.97.05C16.35 13.64 18 14.78 18 17v3h6v-3c0-2.66-5.33-4-8-4Z"/></svg>
                  )
                },
                {
                  title: 'Vertrauen & Glaubwürdigkeit',
                  desc: 'Eine professionelle Website signalisiert Seriosität und Kompetenz. Kunden vertrauen Unternehmen mit einer hochwertigen Online-Präsenz mehr.',
                  tint: 'bg-orange-50',
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-orange-600"><path fill="currentColor" d="M12 1l9 4v6c0 5.55-3.84 10.74-9 12-5.16-1.26-9-6.45-9-12V5l9-4Zm0 6l-5 2v2c0 3.53 2.3 6.86 5 7.93 2.7-1.07 5-4.4 5-7.93V9l-5-2Z"/></svg>
                  )
                },
                {
                  title: 'Automatisierung',
                  desc: 'Automatisieren Sie Geschäftsprozesse wie Terminbuchungen, Bestellungen oder Kundenanfragen. Sparen Sie Zeit und reduzieren Sie manuelle Arbeit.',
                  tint: 'bg-indigo-50',
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-indigo-600"><path fill="currentColor" d="M12 8a4 4 0 100 8 4 4 0 000-8Zm9 3h-2.07a7.994 7.994 0 00-1.47-3.54l1.47-1.47L17 3l-1.47 1.47A7.994 7.994 0 0012 3.07V1h-2v2.07A7.994 7.994 0 006.46 4.47L5 3 3 5l1.47 1.46A7.994 7.994 0 003.07 11H1v2h2.07a7.994 7.994 0 001.4 3.54L3 18l2 2 2.47-2.47A7.994 7.994 0 0011 20.93V23h2v-2.07a7.994 7.994 0 003.54-1.47L18 21l2-2-1.47-1.47A7.994 7.994 0 0020.93 13H23v-2Z"/></svg>
                  )
                }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <div className={`h-10 w-10 ${item.tint} rounded-lg flex items-center justify-center`}>{item.ico}</div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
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

                {/* Content area */}
                <div
                  id={`panel-${selectedTab}`}
                  role="tabpanel"
                  aria-labelledby={selectedTab}
                  className="mt-4 md:mt-5 md:max-h-[420px] md:overflow-auto pr-1 no-scrollbar"
                >
                  <div className="flex flex-col gap-5">
                    {/* Accordion for Sub-Tabs */}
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

                    {/* Optional paragraphs */}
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

        {/* Content 2 – Zahlen & Kosten des Wartens */}
        <section id="content2" className="bg-[#0B1220] text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-500/10 text-sky-300 border border-white/10 px-2 py-1 rounded">#content2</span>
              <span className="text-xs text-indigo-200/90">Sandbox Sektion</span>
            </div>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold">Zahlen, die für sich sprechen</h2>
              <p className="mt-3 text-indigo-200 md:text-lg">
                Die Bedeutung einer professionellen Website wird durch beeindruckende Statistiken untermauert. Hier sind die wichtigsten Fakten, die zeigen, warum Sie nicht auf eine hochwertige Online-Präsenz verzichten können.
              </p>
            </div>

            {/* KPIs */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { val: '75%', label: 'der Nutzer', sub: 'beurteilen die Glaubwürdigkeit eines Unternehmens basierend auf dem Website‑Design', color: 'text-blue-400', ico: '👁️' },
                { val: '50ms', label: 'brauchen Nutzer', sub: 'um sich eine Meinung über Ihre Website zu bilden – der erste Eindruck zählt', color: 'text-sky-400', ico: '🕒' },
                { val: '60%', label: 'aller Suchanfragen', sub: 'kommen von mobilen Geräten – Responsive Design ist unverzichtbar', color: 'text-green-400', ico: '📱' },
                { val: '200%', label: 'mehr Umsatz', sub: 'generieren Unternehmen mit professioneller Website im Vergleich zu Mitbewerbern ohne', color: 'text-purple-400', ico: '🛒' }
              ].map((kpi, i) => (
                <div key={i} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                  <div className="text-2xl" aria-hidden>{kpi.ico}</div>
                  <div className={`mt-3 text-3xl font-extrabold ${kpi.color}`}>{kpi.val}</div>
                  <p className="text-sm text-indigo-100/90 mt-1">{kpi.label}</p>
                  <p className="mt-2 text-sm text-indigo-200/80 leading-relaxed">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* Costs of waiting */}
            <div className="mt-12 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-semibold text-white">Die Kosten des Wartens</h3>
                <div className="mt-4 space-y-3 text-indigo-100/90">
                  <p><span className="font-semibold">Jeden Tag ohne professionelle Website</span> verlieren Sie potenzielle Kunden an die Konkurrenz. Während andere Unternehmen online wachsen, bleiben Sie unsichtbar.</p>
                  <p><span className="font-semibold">38% der Nutzer</span> verlassen eine Website, wenn das Layout unattraktiv ist. Eine schlecht gestaltete oder veraltete Website schadet mehr, als gar keine zu haben.</p>
                  <p><span className="font-semibold">Suchmaschinen bevorzugen</span> moderne, schnelle und benutzerfreundliche Websites. Ohne professionelle Optimierung werden Sie in den Suchergebnissen nicht gefunden.</p>
                </div>
              </div>
              <div className="md:col-span-1">
                <div className="rounded-xl bg-red-500/15 border border-red-500/30 p-6 text-center">
                  <div className="text-5xl font-extrabold text-red-400">-40%</div>
                  <p className="mt-2 text-white font-medium">weniger Umsatz</p>
                  <p className="mt-1 text-sm text-red-100/90">bei Unternehmen ohne professionelle Online‑Präsenz im Vergleich zu digitalen Vorreitern</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content 3 – Core Services */}
        <section id="content3" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#content3</span>
              <span className="text-xs text-gray-600">Sandbox Sektion</span>
            </div>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Our Core Services</h2>
              <p className="mt-3 text-gray-600 md:text-lg">From concept to launch, we provide comprehensive digital solutions that help businesses thrive in the modern digital landscape.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Web Development', bullet: ['React & Next.js','Node.js & Express','Database Design','API Integration'], tint: 'bg-indigo-50', color: 'text-indigo-600' },
                { title: 'SEO Optimization', bullet: ['Technical SEO Audit','Keyword Research','Content Strategy','Performance Tracking'], tint: 'bg-sky-50', color: 'text-sky-600' },
                { title: 'Process Automation', bullet: ['Workflow Automation','CRM Integration','Data Processing','Custom Tools'], tint: 'bg-green-50', color: 'text-green-600' },
                { title: 'Digital Solutions', bullet: ['Mobile Apps','E‑commerce Platforms','Cloud Solutions','Digital Strategy'], tint: 'bg-purple-50', color: 'text-purple-600' }
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <div className={`h-10 w-10 ${s.tint} rounded-lg flex items-center justify-center`}>
                    <span className={`text-lg ${s.color}`}>⚙️</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{s.title}</h3>
                  <ul className="mt-3 space-y-1 text-gray-600 text-sm">
                    {s.bullet.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2"><span className="text-blue-600">•</span><span>{b}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Consultation & Strategy', desc: 'Free initial consultation to understand your needs and create a tailored digital strategy.', tint: 'bg-gray-50' },
                { title: 'Ongoing Support', desc: 'Comprehensive maintenance and support packages to keep your digital assets running smoothly.', tint: 'bg-blue-50' },
                { title: 'Performance Monitoring', desc: 'Continuous monitoring and optimization to ensure peak performance and user experience.', tint: 'bg-green-50' }
              ].map((c, i) => (
                <div key={i} className={`rounded-2xl border border-gray-200 p-6 ${c.tint}`}> 
                  <h4 className="text-base font-semibold text-gray-900">{c.title}</h4>
                  <p className="mt-2 text-sm text-gray-600">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Content 4 – Weg zur perfekten Website */}
        <section id="content4" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#content4</span>
              <span className="text-xs text-gray-600">Sandbox Sektion</span>
            </div>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Ihr Weg zur perfekten Website</h2>
              <p className="mt-3 text-gray-600">Von der ersten Idee bis zum erfolgreichen Launch – so läuft unser bewährter Entwicklungsprozess ab. Transparent, strukturiert und immer mit Ihnen im Dialog.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { n: 1, title: 'Kostenlose Erstberatung', desc: 'In einem unverbindlichen Gespräch lernen wir Ihr Unternehmen, Ihre Ziele und Ihre Zielgruppe kennen. Wir analysieren Ihre aktuelle Situation und entwickeln erste Ideen für Ihre neue Website.', note: 'Dauer: 60–90 Minuten' },
                { n: 2, title: 'Konzept & Angebot', desc: 'Basierend auf unserem Gespräch erstellen wir ein detailliertes Konzept mit Sitemap, Funktionsübersicht und transparentem Festpreisangebot.', note: 'Detailliertes schriftliches Angebot' },
                { n: 3, title: 'Design & Wireframes', desc: 'Wir erstellen detaillierte Wireframes und erste Design‑Entwürfe. Änderungen werden in dieser Phase berücksichtigt.', note: 'Bis zu 3 Design‑Revisionen inklusive' },
                { n: 4, title: 'Entwicklung & Programmierung', desc: 'Wir setzen das Design in eine funktionsfähige Website um – modern, performant und suchmaschinenoptimiert.', note: 'Wöchentliche Fortschritts‑Updates' },
                { n: 5, title: 'Testing & Optimierung', desc: 'Vor dem Launch testen wir ausführlich auf Geräten und Browsern. Ladezeit, Funktionen und Sicherheit sind im Fokus.', note: 'Umfassende Qualitätskontrolle' },
                { n: 6, title: 'Launch & Support', desc: 'Wir übernehmen Hosting‑Setup, Domain‑Konfiguration und begleiten Sie nach dem Launch weiter mit Support.', note: '30 Tage kostenloser Support nach Launch' }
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
              <p className="mt-2 text-gray-600">Lassen Sie uns in einem kostenlosen Beratungsgespräch über Ihr Projekt sprechen.</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a href="#calendlysektion1" className="px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Kostenlose Beratung buchen</a>
                <a href="/kontakt" className="px-5 py-3 rounded-xl bg-white border border-gray-300 hover:bg-gray-50">Angebot anfordern</a>
              </div>
            </div>
          </div>
        </section>

        {/* Content 5 – About Web Austria */}
        <section id="content5" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-12 -mb-6 md:mb-0 order-1">
              <div className="mb-4 flex items-center gap-2">
                <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#content5</span>
                <span className="text-xs text-gray-600">Sandbox Sektion</span>
              </div>
            </div>
            <div className="lg:col-span-6 order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">About Web Austria</h2>
              <p className="mt-3 text-gray-600">We are a forward‑thinking digital agency based in Austria, specializing in creating exceptional web experiences and innovative digital solutions that drive business growth.</p>
              <p className="mt-3 text-gray-600">Since our founding, we’ve been committed to delivering cutting‑edge technology solutions that not only meet but exceed our clients’ expectations. Our team combines technical expertise with creative vision to build digital products that make a lasting impact.</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-gray-200 p-5 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">Our Mission</h4>
                  <p className="mt-1 text-sm text-gray-600">To empower businesses with innovative digital solutions that drive growth and create meaningful user experiences.</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-5 bg-gray-50">
                  <h4 className="font-semibold text-gray-900">Our Vision</h4>
                  <p className="mt-1 text-sm text-gray-600">To be the leading digital partner for businesses seeking transformation in the modern digital landscape.</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-6">
                <div>
                  <div className="text-2xl font-extrabold text-blue-600">150+</div>
                  <div className="text-sm text-gray-700">Happy Clients</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-blue-600">200+</div>
                  <div className="text-sm text-gray-700">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-blue-600">5+</div>
                  <div className="text-sm text-gray-700">Years Experience</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
                  <Image src={HomeImage} alt="Web Austria Team" className="object-cover" />
                </div>
                <div className="absolute -bottom-4 right-4 bg-blue-600 text-white rounded-xl shadow-lg px-4 py-3">
                  <div className="text-sm">Client Satisfaction Rate</div>
                  <div className="text-2xl font-extrabold">98%</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content 6 – Warum professionelle Website */}
        <section id="content6" className="bg-[#F5F7FB]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-12">
              <div className="mb-4 flex items-center gap-2">
                <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#content6</span>
                <span className="text-xs text-gray-600">Sandbox Sektion</span>
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">Digitale Innovation</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-snug text-gray-900">Warum eine professionelle Website für Ihr Unternehmen unverzichtbar ist</h2>
              <p className="mt-3 text-gray-600">In der heutigen digitalen Welt ist eine professionelle Website nicht nur ein "Nice‑to‑have", sondern ein absolutes Muss für jedes Unternehmen. Sie ist Ihr digitales Schaufenster, Ihr 24/7 verfügbarer Verkäufer und oft der erste Eindruck, den potenzielle Kunden von Ihrem Unternehmen bekommen.</p>
              <p className="mt-3 text-gray-600">Eine gut gestaltete Website kann den Unterschied zwischen einem interessierten Besucher und einem zahlenden Kunden ausmachen. Sie vermittelt Vertrauen, Professionalität und zeigt, dass Sie mit der Zeit gehen und moderne Technologien nutzen.</p>
              <p className="mt-4 text-blue-700 font-medium">Studien zeigen, dass 75% der Nutzer die Glaubwürdigkeit eines Unternehmens basierend auf dem Design ihrer Website beurteilen.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#calendlysektion1" className="px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Kostenlose Beratung</a>
                <a href="/services" className="px-5 py-3 rounded-xl bg-white border border-gray-300 hover:bg-gray-50">Mehr erfahren</a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative p-2 bg-blue-100 rounded-2xl">
                <div className="relative overflow-hidden rounded-xl border border-blue-200">
                  <Image src={ChartImg} alt="Analytics" className="object-cover" />
                </div>
                <div className="absolute bottom-4 right-6 bg-white rounded-xl border border-gray-200 shadow px-3 py-2 text-sm flex items-center gap-2">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-500" />
                  Online 24/7
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Hero 1 – Fullwidth, refined text */}
        <section id="hero1" className="relative overflow-hidden bg-gradient-to-b from-white to-blue-50">
          {/* Background decorative bubbles */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute -left-10 top-24 h-24 w-24 rounded-full bg-blue-50" />
            <div className="absolute right-10 top-10 h-40 w-40 rounded-full bg-sky-50" />
            <div className="absolute left-1/3 bottom-10 h-16 w-16 rounded-full bg-indigo-50" />
            <div className="absolute right-1/3 bottom-24 h-20 w-20 rounded-full bg-violet-50" />
          </div>

          <div className="relative z-10 w-full px-4 md:px-8 py-16 md:py-24">
            <div className="mb-5 flex items-center justify-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#hero1</span>
              <span className="text-xs text-gray-500">Sandbox Sektion</span>
            </div>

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
                Wir konzipieren, designen und entwickeln performante Websites und Markenauftritte.
                Klar, schnell, SEO-stark – für mehr Leads und Umsatz.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3 md:gap-4">
                <a href="#calendlysektion1" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">
                  Kostenloses Erstgespräch
                </a>
                <a href="/referenzen" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-white">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </span>
                  Referenzen ansehen
                </a>
              </div>
            </div>

            {/* Stats cards */}
            <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
              {[{k:"150+", l1:"Erfolgreiche", l2:"Projekte"}, {k:"98%", l1:"Kundenzufriedenheit", l2:""}, {k:"5+", l1:"Jahre", l2:"Erfahrung"}, {k:"24/7", l1:"Support", l2:"verfügbar"}].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-6 text-center">
                  <div className={`text-3xl font-extrabold ${i===3? 'text-violet-600':'text-blue-600'}`}>{s.k}</div>
                  <div className="mt-1 text-gray-700 text-sm">{s.l1}{s.l2? ' ' + s.l2 : ''}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Tutorial – Dark Variant */}
        <section id="video2" className="relative bg-[#0B1220]">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-indigo-900/50 text-indigo-200 border border-indigo-800 px-2 py-1 rounded">#video2</span>
              <span className="text-xs text-indigo-200/80">Sandbox Sektion</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left: video */}
              <div className="lg:col-span-6 order-1">
                {(() => {
                  const videoId = getYouTubeId("https://youtu.be/8cmEpzDO2QY");
                  return (
                    <div className="relative">
                      <span className="absolute -top-3 left-3 z-10 inline-flex items-center rounded-full bg-blue-500 text-white text-xs font-semibold px-2 py-1 shadow">
                        Neu
                      </span>
                      <div className="relative w-full overflow-hidden rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/10" style={{ paddingTop: "56.25%" }}>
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

              {/* Right: copy */}
              <div className="lg:col-span-6 order-2 text-indigo-100">
                <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-white/5 text-indigo-200 border border-white/10 px-3 py-1 rounded-full">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-200"><path d="M8 5v14l11-7z"/></svg>
                  Video Tutorial
                </span>
                <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-snug text-white">
                  Wie entstehen <span className="text-sky-400">erfolgreiche</span> Websites?
                </h2>
                <p className="mt-3 text-indigo-200/90">
                  In diesem Video führen wir durch unseren Entwicklungsprozess – Strategie, Design, Entwicklung und Tests – kompakt und praxisnah.
                </p>

                <ul className="mt-6 space-y-4">
                  {["Strategische Planung","Design & Prototyping","Entwicklung & Testing"].map((t, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-white">✓</span>
                      <p className="text-indigo-100">{t}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center gap-4">
                  <a href="#calendlysektion1" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_10px_28px_rgba(37,99,235,0.45)] transition">
                    Kostenlose Beratung
                  </a>
                  <span className="inline-flex items-center gap-2 text-sm text-indigo-100 bg-white/5 border border-white/10 px-3 py-2 rounded-lg">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-200"><path d="M8 5v14l11-7z"/></svg>
                    12 Min Video
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Featured Projects – Slider Layout */}
        <ProjectsSlider />

        {/* Video Tutorial Section */}
        <section id="video1" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#video1</span>
              <span className="text-xs text-gray-600">Sandbox Sektion</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left copy */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-blue-700"><path d="M8 5v14l11-7z"/></svg>
                  Video Tutorial
                </span>

                <h2 className="mt-4 text-3xl md:text-4xl font-extrabold leading-snug text-gray-900">
                  Wie entstehen <span className="text-blue-600">erfolgreiche</span> Websites?
                </h2>
                <p className="mt-3 text-gray-600">
                  In diesem ausführlichen Video erklären wir Schritt für Schritt unseren Entwicklungsprozess – von der ersten Idee bis zur fertigen Website.
                </p>

                <ul className="mt-6 space-y-4">
                  {[{
                    title: "Strategische Planung",
                    desc: "Wie wir Ihre Anforderungen analysieren und die perfekte Lösung entwickeln",
                  },{
                    title: "Design & Prototyping",
                    desc: "Der kreative Prozess von ersten Skizzen bis zum finalen Design",
                  },{
                    title: "Entwicklung & Testing",
                    desc: "Einblicke in unsere Coding-Standards und Qualitätssicherung",
                  }].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">✓</span>
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center gap-4">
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
          </div>
        </section>

        {/* Kosten-Kalkulator – Zwei Schritte */}
        <CostCalculator />
        
        {/* Hero 2 – Split layout with framed image (moved below into Gruppe 2) */}
        {/* FAQ – Light Variant */}
        <section id="faq1" className="bg-[#F6F7FB]">
          <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
            <div className="mb-4 flex items-center justify-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#faq1</span>
              <span className="text-xs text-gray-500">Sandbox Sektion</span>
            </div>

            <div className="text-center mb-8 md:mb-10">
              <span className="inline-block text-[11px] tracking-wide bg-black text-white/90 px-3 py-1 rounded-full mb-3">FAQ</span>
              <h2 className="text-3xl md:text-5xl font-semibold text-gray-900">Kurz &amp; klar</h2>
            </div>

            {(() => {
              const faqs = [
                {
                  q: "Was ist die Mesh APP?",
                  a:
                    "Die Mesh APP ist eine moderne CRM-Lösung für kleine und mittlere Unternehmen. Sie bündelt Kontakte, Deals, Aktivitäten sowie – bei Bedarf – Projekte, Zeiterfassung und Abrechnung in einer übersichtlichen Plattform.",
                },
                {
                  q: "Wie schnell sind wir startklar?",
                  a: "In der Regel innerhalb weniger Tage – abhängig vom Umfang und den gewünschten Modulen.",
                },
                {
                  q: "Können wir Module anpassen?",
                  a: "Ja. Die Lösung ist modular aufgebaut und lässt sich flexibel an Prozesse anpassen.",
                },
                {
                  q: "Ist die Lösung DSGVO‑konform?",
                  a: "Ja, alle Daten werden gemäß DSGVO verarbeitet und sicher gehostet.",
                },
                {
                  q: "Welche Kosten erwarten uns?",
                  a: "Transparente, planbare Pakete – wir beraten, welches Modell am besten passt.",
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

 

        {/* FAQ – Dark Variant */}
        {/* FAQ 2 (moved below into Gruppe 2) */}
        <section id="KundenstimmenSlide1" className="bg-[#F5F7FB]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#KundenstimmenSlide1</span>
            <span className="text-xs text-gray-500">Sandbox Sektion</span>
          </div>
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
              Was unsere Kunden sagen
            </h2>
            <p className="mt-3 text-gray-600 max-w-3xl mx-auto">
              Nehmen Sie uns nicht beim Wort. Hier ist, was unsere zufriedenen
              Kundinnen und Kunden über die Zusammenarbeit mit Web Austria sagen.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="relative">
            <button
              aria-label="Vorherige Bewertungen"
              onClick={() => scrollBy1(-420)}
              className={`hidden md:flex items-center justify-center absolute -left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow hover:bg-gray-50 ${progress1.canLeft ? "opacity-100" : "opacity-40 pointer-events-none"}`}
            >
              <span className="sr-only">Zurück</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-800"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button
              aria-label="Nächste Bewertungen"
              onClick={() => scrollBy1(420)}
              className={`hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow hover:bg-gray-50 ${progress1.canRight ? "opacity-100" : "opacity-40 pointer-events-none"}`}
            >
              <span className="sr-only">Weiter</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-800"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
            </button>

            {/* One-row slider using scroll-snap */}
            <div
              ref={scrollerRef1}
              className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory overscroll-x-contain no-scrollbar drag-scroll"
              style={{ touchAction: "pan-x" }}
            >
              {testimonials.map((t, i) => (
                <article
                  key={i}
                  className="snap-start shrink-0 w-[88vw] sm:w-[82vw] md:w-[420px] lg:w-[460px] bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-6"
                >
                  <Image src={Stars} alt="Bewertung: 5 Sterne" width={100} height={20} />
                  <p className="mt-4 text-gray-700 text-sm md:text-base leading-relaxed">
                    “{t.quote}”
                  </p>
                  <div className="flex items-center gap-3 mt-6">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={44}
                      height={44}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-900">{t.name}</p>
                      <p className="text-gray-500 text-sm">{t.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F5F7FB] to-transparent hidden md:block" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F5F7FB] to-transparent hidden md:block" />

            {/* Scroll progress bar */}
            <div className="mt-3 mx-auto max-w-4xl">
              <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 bottom-0 bg-blue-600 rounded-full transition-all"
                  style={{
                    width: `${Math.max(8, progress1.sizePct * 100)}%`,
                    left: `${progress1.pct * (100 - Math.max(8, progress1.sizePct * 100))}%`,
                  }}
                />
              </div>
              {/* Labels entfernt: nur Balken bleibt */}
            </div>
          </div>

          {/* Stats strip (German) */}
          <div className="mt-10 md:mt-14 flex flex-wrap gap-4 justify-center">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 px-6 flex items-center gap-3">
              <div className="text-2xl font-semibold text-blue-700">4,9/5</div>
              <div>
                <p className="text-sm text-gray-900 font-medium">Durchschnittsbewertung</p>
                <p className="text-xs text-gray-500">aus Kundenfeedback</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 px-6 flex items-center gap-3">
              <div className="text-2xl font-semibold text-blue-700">150+</div>
              <div>
                <p className="text-sm text-gray-900 font-medium">Zufriedene Kunden</p>
                <p className="text-xs text-gray-500">in verschiedenen Branchen</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 px-6 flex items-center gap-3">
              <div className="text-2xl font-semibold text-blue-700">98%</div>
              <div>
                <p className="text-sm text-gray-900 font-medium">Weiterempfehlungsrate</p>
                <p className="text-xs text-gray-500">laut Projektauswertung</p>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Blogs – Latest 3 */}
        <section id="blogs1" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-16">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#blogs1</span>
              <span className="text-xs text-gray-500">Sandbox Sektion</span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase text-blue-600">Neuigkeiten</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-1">
                  Neu im Blog
                </h2>
              </div>
              <div className="hidden md:block">
                <Link href="/blog" passHref>
                  <button className="underline decoration-2 underline-offset-4 hover:underline px-3 py-2">
                    Alle anzeigen
                  </button>
                </Link>
              </div>
            </div>

            {latestBlogPosts && latestBlogPosts.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {latestBlogPosts.map((post) => {
                  const imageSrc = post.image || (post.images && post.images[0]) || "";
                  const src =
                    imageSrc.startsWith("http") || imageSrc.startsWith("/")
                      ? imageSrc
                      : imageSrc
                      ? `https://backend.web-austria.at${imageSrc}`
                      : "/assets/images/blog11.png";

                  const href = post.slug
                    ? `/blog/${post.slug}`
                    : `/blog/${generateSlug(post.title)}`;

                  return (
                    <Link key={`${post.id}-${post.slug || post.title}`} href={href} passHref>
                      <article className="group bg-white rounded-xl border border-gray-200 shadow-[0_8px_24px_rgba(0,0,0,0.06)] overflow-hidden hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition">
                        {src && (
                          <div className="relative h-[200px] md:h-[220px]">
                            <Image src={src} alt={post.title} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                          </div>
                        )}
                        <div className="p-5">
                          <div className="text-[12px] text-gray-600 mb-3 flex flex-wrap gap-2">
                            <span className="inline-flex items-center rounded-full border border-gray-300 px-3 py-1">
                              {new Date(post.date).toLocaleDateString("de-DE", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </span>
                            <span className="inline-flex items-center rounded-full border border-blue-300 text-blue-700 px-3 py-1">
                              {post.category || "Allgemein"}
                            </span>
                          </div>
                          <h3 className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition">
                            {post.title}
                          </h3>
                          <div className="mt-4 inline-flex items-center text-blue-700 group-hover:translate-x-1 transition-transform">
                            Weiterlesen
                            <svg className="ml-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14" />
                              <path d="M12 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </article>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="mt-6 text-gray-500">Keine Beiträge verfügbar.</p>
            )}

            {/* Mobile 'See All' */}
            <div className="flex justify-center md:hidden mt-6">
              <Link href="/blog" passHref>
                <button className="underline decoration-2 underline-offset-4 hover:underline text-lg px-5 py-3">
                  Alle anzeigen
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Gruppe 1: Prozess + Booking 1 */}
        {/* Unser Prozess – Variante 1 (horizontale Schritte) */}
        <section id="unserprozess1" className="bg-[#F5F7FB]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#unserprozess1</span>
              <span className="text-xs text-gray-500">Sandbox Sektion</span>
            </div>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Unser Prozess</h2>
              <p className="mt-3 text-gray-600">Entwickeln oder verbessern Sie Ihr digitales Produkt.</p>
            </div>

            {/* Steps */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
              {[
                {
                  n: 1,
                  title: "Entdeckung",
                  desc: "Wir verstehen Ziele, Zielgruppe und Anforderungen durch präzise Analyse.",
                  color: "bg-blue-700",
                },
                {
                  n: 2,
                  title: "Planung",
                  desc: "Wir erstellen Roadmap, Wireframes und klare technische Spezifikationen.",
                  color: "bg-sky-500",
                },
                {
                  n: 3,
                  title: "Entwicklung",
                  desc: "Wir setzen Ihr Produkt mit modernen Technologien zuverlässig um.",
                  color: "bg-green-500",
                },
                {
                  n: 4,
                  title: "Launch & Support",
                  desc: "Testing, Deployment und laufende Betreuung für nachhaltigen Erfolg.",
                  color: "bg-purple-500",
                },
              ].map((s, idx) => (
                <div key={idx} className="text-center">
                  {/* connector line on large screens */}
                  <div className="hidden lg:block h-0.5 bg-gray-200 relative mx-6 mb-8">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className={`h-12 w-12 rounded-full ${s.color} text-white flex items-center justify-center text-lg font-semibold shadow`}>
                        {s.n}
                      </div>
                    </div>
                  </div>
                  {/* number for small/medium screens */}
                  <div className="lg:hidden flex justify-center mb-4">
                    <div className={`h-10 w-10 rounded-full ${s.color} text-white flex items-center justify-center text-base font-semibold shadow`}>{s.n}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking 1 */}
        <CalendlyBooking id="calendlysektion1" />

        {/* Gruppe 2: Hero2, FAQ2, Kundenstimmen2 */}
        {/* Hero 2 – New visual style inspired by reference */}
        <section
          id="hero2"
          className="relative overflow-hidden bg-white"
        >
          {/* Subtle grid background */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background-image:linear-gradient(#e5e7eb_1px,transparent_1px),linear-gradient(90deg,#e5e7eb_1px,transparent_1px)] [background-size:120px_120px] [background-position:0px_0px]"
          />

          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#hero2</span>
              <span className="text-xs text-gray-600">Sandbox Sektion</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Left: copy matching reference layout */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <span className="inline-flex items-center gap-2 text-[10px] tracking-wider uppercase bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-md mb-5">
                  Web Design Agency. Web Design Wien.
                </span>
                <h2 className="text-5xl md:text-7xl font-black leading-[0.95] text-gray-900">
                  <span className="block">Creatively</span>
                  <span className="block">Driven</span>
                  <span className="block">Web</span>
                  <span className="block">Design</span>
                </h2>
                <p className="mt-6 text-gray-700 md:text-lg max-w-xl">
                  Wir kombinieren Strategie, Branding, Webdesign und Entwicklung, um ergebnisorientierte Websites zu liefern, die Marken stärken und Conversions steigern.
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <a
                    href="#calendlysektion1"
                    className="inline-flex items-center gap-2 rounded-full bg-gray-900 text-white px-5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-black transition"
                  >
                    Contact Us
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="-mr-0.5">
                      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Right: large product visual with décor */}
              <div className="lg:col-span-6 order-1 lg:order-2 relative">
                {/* angled highlight shape */}
                <div
                  aria-hidden
                  className="absolute -right-16 top-12 h-[70%] w-[140%] -rotate-12 rounded-2xl bg-fuchsia-200/40 blur-0"
                />

                <div className="relative max-w-2xl mx-auto">
                  <div className="relative rounded-[28px] overflow-hidden shadow-[0_30px_80px_rgba(2,6,23,0.2)] ring-1 ring-gray-200 bg-white">
                    <div className="relative w-full" style={{ paddingTop: '70%' }}>
                      <Image
                        src={HomeImage}
                        alt="Hero Visual"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  {/* floating badges */}
                  <div className="absolute left-3 -top-5 select-none">
                    <div className="px-3 py-1 rounded-md bg-white border border-black/80 text-black text-[11px] font-semibold shadow-[3px_3px_0_0_rgba(0,0,0,1)]">
                      HELLO
                    </div>
                  </div>

                  <button className="absolute right-6 top-8 rounded-full px-4 py-2 bg-rose-300 text-gray-900 text-sm font-medium shadow-md hover:shadow-lg transition select-none">
                    What’s New →
                  </button>
                  <button className="absolute left-8 bottom-8 rounded-full px-4 py-2 bg-emerald-300 text-gray-900 text-sm font-medium shadow-md hover:shadow-lg transition select-none">
                    Explore →
                  </button>

                  {/* small pixel marks */}
                  <div className="absolute -right-10 top-24 grid grid-cols-2 gap-1 opacity-60">
                    <span className="h-1.5 w-1.5 bg-rose-400" />
                    <span className="h-1.5 w-1.5 bg-transparent" />
                    <span className="h-1.5 w-1.5 bg-transparent" />
                    <span className="h-1.5 w-1.5 bg-rose-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ – Dark Variant */}
        <section id="faq2" className="bg-[#0B1220]">
          <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
            <div className="mb-4 flex items-center justify-center gap-2">
              <span className="text-xs font-mono bg-indigo-900/40 text-indigo-200 border border-indigo-800 px-2 py-1 rounded">#faq2</span>
              <span className="text-xs text-indigo-200/80">Sandbox Sektion</span>
            </div>

            <div className="text-center mb-8 md:mb-10">
              <span className="inline-block text-[11px] tracking-wide bg-white/10 text-white px-3 py-1 rounded-full mb-3">FAQ</span>
              <h2 className="text-3xl md:text-5xl font-semibold text-white">Kurz &amp; klar</h2>
            </div>

            {(() => {
              const faqs = [
                {
                  q: "Was ist die Mesh APP?",
                  a:
                    "Die Mesh APP ist eine moderne CRM-Lösung für kleine und mittlere Unternehmen. Sie bündelt Kontakte, Deals, Aktivitäten sowie – bei Bedarf – Projekte, Zeiterfassung und Abrechnung in einer übersichtlichen Plattform.",
                },
                {
                  q: "Wie schnell sind wir startklar?",
                  a: "In der Regel innerhalb weniger Tage – abhängig vom Umfang und den gewünschten Modulen.",
                },
                {
                  q: "Können wir Module anpassen?",
                  a: "Ja. Die Lösung ist modular aufgebaut und lässt sich flexibel an Prozesse anpassen.",
                },
                {
                  q: "Ist die Lösung DSGVO‑konform?",
                  a: "Ja, alle Daten werden gemäß DSGVO verarbeitet und sicher gehostet.",
                },
                {
                  q: "Welche Kosten erwarten uns?",
                  a: "Transparente, planbare Pakete – wir beraten, welches Modell am besten passt.",
                },
              ];
              return (
                <ul className="space-y-4">
                  {faqs.map((item, idx) => {
                    const open = openFaq2 === idx;
                    return (
                      <li key={idx}>
                        <div className={`rounded-2xl shadow-[0_6px_24px_rgba(0,0,0,0.35)] overflow-hidden border ${open ? "border-transparent" : "border-white/10"}`}>
                          <button
                            onClick={() => setOpenFaq2(open ? -1 : idx)}
                            className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors ${
                              open
                                ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
                                : "bg-[#121A2A] text-indigo-100 hover:bg-[#162136]"
                            }`}
                            aria-expanded={open}
                          >
                            <span className="font-medium text-base md:text-lg">{item.q}</span>
                            <svg
                              className={`h-5 w-5 flex-none transition-transform ${open ? "rotate-180 text-white/90" : "text-indigo-300"}`}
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
                            <div className="bg-[#121A2A] px-5 pb-5 pt-4 text-indigo-200/90 text-sm md:text-base">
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

        {/* Dark variant without stats */}
        <section id="KundenstimmenSlide2" className="bg-[#0B1220]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-indigo-900/40 text-indigo-200 border border-indigo-800 px-2 py-1 rounded">#KundenstimmenSlide2</span>
              <span className="text-xs text-indigo-200/80">Sandbox Sektion</span>
            </div>
            <div className="text-center mb-6 md:mb-8">
              <h2 className="text-3xl md:text-4xl font-semibold text-white">Was unsere Kunden sagen</h2>
              <p className="mt-3 text-indigo-200 max-w-3xl mx-auto">
                Echte Stimmen aus Projekten mit Web Austria – kompakt im Slider.
              </p>
            </div>

            <div className="relative">
              <button
                aria-label="Vorherige Bewertungen"
                onClick={() => scrollBy2(-420)}
                className={`hidden md:flex items-center justify-center absolute -left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 shadow hover:bg-white ${progress2.canLeft ? "opacity-100" : "opacity-40 pointer-events-none"}`}
              >
                <span className="sr-only">Zurück</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-900"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button
                aria-label="Nächste Bewertungen"
                onClick={() => scrollBy2(420)}
                className={`hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white/90 shadow hover:bg-white ${progress2.canRight ? "opacity-100" : "opacity-40 pointer-events-none"}`}
              >
                <span className="sr-only">Weiter</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-900"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
              </button>

              <div
                ref={scrollerRef2}
                className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory overscroll-x-contain no-scrollbar drag-scroll"
                style={{ touchAction: "pan-x" }}
              >
                {testimonials.map((t, i) => (
                  <article
                    key={i}
                    className="snap-start shrink-0 w-[88vw] sm:w-[82vw] md:w-[420px] lg:w-[460px] bg-[#121A2A] border border-white/10 rounded-xl shadow-md p-5 md:p-6 text-indigo-100"
                  >
                    <Image src={Stars} alt="Bewertung: 5 Sterne" width={100} height={20} />
                    <p className="mt-4 text-indigo-100/90 text-sm md:text-base leading-relaxed">“{t.quote}”</p>
                    <div className="flex items-center gap-3 mt-6">
                      <Image src={t.avatar} alt={t.name} width={44} height={44} className="rounded-full object-cover" />
                      <div>
                        <p className="font-medium text-white">{t.name}</p>
                        <p className="text-indigo-200 text-sm">{t.role}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Edge fades adapted for dark bg */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0B1220] to-transparent hidden md:block" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0B1220] to-transparent hidden md:block" />

              {/* Progress */}
              <div className="mt-3 mx-auto max-w-4xl">
                <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="absolute top-0 bottom-0 bg-white/70 rounded-full transition-all"
                    style={{
                      width: `${Math.max(8, progress2.sizePct * 100)}%`,
                      left: `${progress2.pct * (100 - Math.max(8, progress2.sizePct * 100))}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-indigo-200/80 mt-1">
                  {/* Labels entfernt */}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Unser Prozess – Variante 2 (vertikale Timeline) */}
        <section id="unserprozess2" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-gray-100 text-gray-700 border border-gray-200 px-2 py-1 rounded">#unserprozess2</span>
              <span className="text-xs text-gray-500">Sandbox Sektion</span>
            </div>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Unser Prozess</h2>
              <p className="mt-3 text-gray-600">Entwickeln oder verbessern Sie Ihr digitales Produkt.</p>
            </div>

            <div className="relative mt-10">
              {/* timeline line: left on mobile, centered on md+ */}
              <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 md:-translate-x-1/2" />

              <ul className="space-y-10">
                {[
                  {
                    side: "left",
                    iconColor: "bg-blue-600",
                    title: "Discovery & Planung",
                    desc: "Bedürfnisse verstehen und Projektumfang definieren.",
                  },
                  {
                    side: "right",
                    iconColor: "bg-green-500",
                    title: "Entwicklung & Design",
                    desc: "Lösungen maßgeschneidert auf Ihre Anforderungen umsetzen.",
                  },
                  {
                    side: "left",
                    iconColor: "bg-violet-500",
                    title: "Testing & Verfeinerung",
                    desc: "Qualität und Performance sicherstellen.",
                  },
                  {
                    side: "right",
                    iconColor: "bg-sky-500",
                    title: "Launch & Support",
                    desc: "Deployment und kontinuierliche Betreuung.",
                  },
                ].map((step, idx) => (
                  <li key={idx} className="relative pl-12 md:pl-0">
                    {/* dot */}
                    <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 -top-1.5">
                      <div className={`h-10 w-10 ${step.iconColor} text-white rounded-full flex items-center justify-center shadow`}>
                        {idx + 1}
                      </div>
                    </div>

                    <div className={`grid grid-cols-1 md:grid-cols-2 md:gap-12 ${step.side === "left" ? "md:text-right" : ""}`}>
                      {step.side === "left" ? (
                        <div className="md:pr-12">
                          <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                          <p className="mt-2 text-gray-600">{step.desc}</p>
                        </div>
                      ) : (
                        <div />
                      )}

                      {step.side === "right" ? (
                        <div className="md:pl-12">
                          <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                          <p className="mt-2 text-gray-600">{step.desc}</p>
                        </div>
                      ) : (
                        <div />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Calendly Booking Sections */}
        <CalendlyBooking2 id="calendlysektion2" />
      </main>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .drag-scroll { cursor: grab; }
        .drag-scroll.grabbing, .grabbing { cursor: grabbing; }
      `}</style>
    </>
  );
};

export default Sandbox;

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const res = await fetch("https://backend.web-austria.at/api/blogs");
    if (!res.ok) throw new Error(`Failed to fetch blogs: ${res.status}`);
    const data: BlogPost[] = await res.json();
    const latestBlogPosts = (Array.isArray(data) ? data : [])
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);

    return {
      props: { latestBlogPosts },
    };
  } catch (e) {
    console.error("Error fetching blogs for sandbox:", e);
    return {
      props: { latestBlogPosts: [] },
    };
  }
};
