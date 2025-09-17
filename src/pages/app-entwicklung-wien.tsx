import Head from "next/head";
import Seo from "../components/Seo";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import Section from "../components/Section";
import CalendlyBooking2 from "../components/CalendlyBooking2";
import StickyBottomCTA from "../components/StickyBottomCTA";
import { useEffect, useRef, useState } from "react";

// Assets for testimonials slider (from Sandbox)
import Stars from "../../public/assets/images/stars.svg";
import Mark from "../../public/assets/images/marku1.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";

// Minimal slider hook (inspired by Sandbox)
type Progress = { pct: number; sizePct: number; canLeft: boolean; canRight: boolean };
const useSlider = (ref: React.RefObject<HTMLDivElement>) => {
  const [progress, setProgress] = useState<Progress>({ pct: 0, sizePct: 0, canLeft: false, canRight: true });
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
      const sizePct = Math.min(1, clientWidth / Math.max(clientWidth, scrollWidth));
      setProgress({ pct, sizePct, canLeft: scrollLeft > 0, canRight: scrollLeft < max - 1 });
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

const AppEntwicklungWien = () => {
  const StickyEmailButton = dynamic(() => import("../components/StickyEmailButton"), { ssr: false });

  // Zahlen & Fakten (Sandbox Grid)
  const kpis = [
    { k: "40+", l1: "erfolgreiche Apps", l2: "entwickelt" },
    { k: "95%", l1: "Kundenzufriedenheit", l2: "laut Feedback" },
    { k: "<3", l1: "Monate", l2: "von Idee bis MVP" },
    { k: "Wien", l1: "Made in Vienna", l2: "Support vor Ort" },
  ];

  // Warum mit uns entwickeln? – Inhalte für #content4 Layout (SEO‑optimiert)
  const whyUsContent4 = [
    {
      n: 1,
      title: "Lokale App Entwicklung in Wien",
      desc:
        "Direkter Austausch mit einem Wiener Team: Workshops vor Ort, kurze Abstimmungswege und ein Partner, der den Markt versteht.",
      note: "Schnelle Abstimmung & klare Verantwortlichkeiten",
    },
    {
      n: 2,
      title: "Native, Hybrid & PWA Expertise",
      desc:
        "iOS, Android, React Native, Flutter oder PWA – wir wählen die passende Technologie für Ziel, Budget und Time‑to‑Market.",
      note: "Technologieberatung inklusive",
    },
    {
      n: 3,
      title: "Schnelle Time‑to‑Market (MVP)",
      desc:
        "Agile Sprints, prototypische Validierung und klare Roadmaps – so erreichen Sie schneller reale Nutzer und validieren Ihr Geschäftsmodell.",
      note: "MVP in 8–12 Wochen",
    },
    {
      n: 4,
      title: "Skalierbare Architektur & Sicherheit",
      desc:
        "Saubere Code‑Basis, modulare Architektur und DSGVO‑konforme Setups mit sicherer Authentifizierung, Rollen & Logging.",
      note: "EU‑Hosting (z. B. Hetzner/AWS)",
    },
    {
      n: 5,
      title: "ASO, Analytics & Wachstum",
      desc:
        "App Store Optimization (ASO), Tracking & A/B‑Tests – datengetriebene Entscheidungen für bessere Rankings und mehr Conversions.",
      note: "Messbare KPIs & Dashboards",
    },
    {
      n: 6,
      title: "Transparente Kosten & Support",
      desc:
        "Feste Milestones, klare Angebote und langfristige Betreuung – von Wartung über Weiterentwicklung bis Feature‑Rollouts.",
      note: "Planbare Budgets, planbarer Erfolg",
    },
  ];

  // Prozess (4 Schritte)
  const process = [
    { t: "Discovery & Planung", d: "Bedarf verstehen, Ziele und Use Cases definieren", ico: "🔍" },
    { t: "Prototyping & UX-Design", d: "Klickbarer Prototyp für frühes Nutzerfeedback", ico: "🧪" },
    { t: "Entwicklung & Testing", d: "Saubere Architektur, Qualität & Performance sichern", ico: "🧱" },
    { t: "Launch & Optimierung", d: "Go-Live, ASO, Monitoring und kontinuierliches Wachstum", ico: "🚀" },
  ];
  // Farben wie Sandbox #unserprozess1
  const processColors = ["bg-blue-700", "bg-sky-500", "bg-green-500", "bg-purple-500"] as const;

  // Use-Cases (6 Cards) – SEO-fokussiert + Nutzen
  const useCases = [
    {
      icon: "🚀",
      title: "Startup‑MVP App",
      desc:
        "In wenigen Wochen von der Idee zur marktfähigen App in Wien: Hypothesen testen, echtes Nutzerfeedback sammeln und Investoren überzeugen.",
      bullets: [
        "Time‑to‑Market: 8–12 Wochen",
        "Analytics & KPI‑Tracking",
        "Skalierbare Architektur",
      ],
    },
    {
      icon: "🏢",
      title: "Unternehmens‑App Entwicklung",
      desc:
        "Interne Prozesse digitalisieren und vereinfachen – mit Rollen, SSO und Offline‑Funktionen. Effizienz rauf, Fehlerquote runter.",
      bullets: [
        "Rollen & SSO (Azure/Google)",
        "Offline‑Modus & Sync",
        "Audit & DSGVO‑Konzept",
      ],
    },
    {
      icon: "🛒",
      title: "E‑Commerce App Wien",
      desc:
        "Mehr Umsatz und Bindung durch mobile Commerce: personalisierte Feeds, Push‑Kampagnen und reibungsloser Checkout.",
      bullets: [
        "Produktkatalog & Suche",
        "Checkout & Payments",
        "Kampagnen & Push",
      ],
    },
    {
      icon: "🏥",
      title: "Gesundheits‑Apps (DSGVO)",
      desc:
        "Sichere, konforme Patienten‑ und Praxis‑Workflows: Terminbuchung, Dokumentation und geschützte Datenübertragung.",
      bullets: [
        "Termin & Erinnerungen",
        "Rollen & Freigaben",
        "Sichere Authentifizierung",
      ],
    },
    {
      icon: "🏠",
      title: "Immobilien Apps",
      desc:
        "Leads steigern und Vermarktung beschleunigen: Exposés, Besichtigungen und smarte Objektverwaltung – mobil und intuitiv.",
      bullets: [
        "Exposé‑Viewer & Merkliste",
        "Besichtigungstermine",
        "Lead‑Formulare",
      ],
    },
    {
      icon: "🎓",
      title: "Bildung & Kurse Apps",
      desc:
        "Mobile Learning in Wien: Inhalte, Tests, Zertifikate und Gamification für messbaren Lernfortschritt.",
      bullets: [
        "Kursverwaltung & Module",
        "Quiz & Gamification",
        "Fortschritt & Zertifikate",
      ],
    },
  ] as const;

  // Testimonials (wie Sandbox)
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

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { progress, scrollBy } = useSlider(scrollerRef);
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      <Seo
        title="App Entwicklung Wien – Native, Hybrid & Webapps | Web Austria"
        description="App Entwicklung aus Wien: iOS, Android, React Native, Flutter und Webapps. End‑to‑end – von Discovery über UX/UI bis Launch, ASO und Wartung."
        canonical="https://www.web-austria.at/app-entwicklung-wien/"
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Was kostet eine App bei euch?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "MVPs starten ab ca. 18.000 €. Nach einem kurzen Call erhalten Sie eine konkrete Schätzung inkl. Roadmap.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Welche Technologien setzt ihr ein?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "React Native, Flutter für Cross-Platform; Swift/Kotlin für Native; Next.js/Node.js für PWAs & Backends.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Wie schnell können wir starten?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Innerhalb von 2 Wochen nach Kickoff – MVP-Sprints ab 8 Wochen.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Ist die Lösung DSGVO-konform?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Ja, wir setzen auf sichere Authentifizierung, Hosting in der EU und regelmäßige Updates.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Können wir klein anfangen und später erweitern?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text:
                      "Ja, wir entwickeln modular. Starten Sie klein (MVP) und erweitern Sie nach Bedarf.",
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      {/* Hero – Sandbox Hero */}
      <Section id="hero" bg="bg-gradient-to-b from-white to-blue-50" padding="py-12 md:py-18" innerClassName="relative z-10">
        <div id="hero1" className="sr-only" aria-hidden="true" />
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.15]">
            <span className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              App Entwicklung in Wien
            </span>
            <span className="block text-gray-900 text-2xl md:text-3xl">
              – Von der Idee bis zum erfolgreichen Launch
            </span>
          </h1>
          <p className="mt-4 text-gray-600 md:text-lg">
            Individuelle iOS-, Android- und Web-Apps für Unternehmen, die Prozesse digitalisieren, Kunden binden und neue Märkte erschließen.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <a
              href="#calendly"
              className="inline-flex w-full sm:w-auto items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition"
            >
              Kostenloses Erstgespräch sichern
            </a>
            <Link
              href="/website-kosten#kostenrechner"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm"
            >
              Kosten berechnen
            </Link>
          </div>
        </div>

        {/* Zahlen & Fakten */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {kpis.map((s, i) => (
            <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
              <p className="text-3xl font-bold text-gray-900">{s.k}</p>
              <p className="text-gray-600">{s.l1}</p>
              <p className="text-gray-500 text-sm">{s.l2}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Warum mit uns entwickeln? – Sandbox #content4 Layout */}
      <Section id="content4" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Warum mit uns entwickeln?</h2>
          <p className="mt-3 text-gray-600">
            App Entwicklung Wien mit einem Partner, der Strategie, Design, Technologie und Wachstum vereint – pragmatisch, transparent und skalierbar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {whyUsContent4.map((s, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="h-10 w-10 shrink-0 rounded-full flex items-center justify-center font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                {s.n}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                <p className="mt-2 text-sm text-blue-700">{s.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-900">Bereit für App Entwicklung in Wien?</h3>
          <p className="mt-2 text-gray-600">Lassen Sie uns in einem kostenlosen Beratungsgespräch über Ihr Projekt sprechen.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="#calendly" className="px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Kostenlose Beratung buchen</a>
            <a href="/kontakt" className="px-5 py-3 rounded-xl bg-white border border-gray-300 hover:bg-gray-50">Angebot anfordern</a>
          </div>
        </div>
      </Section>

      {/* Unser Prozess – Layout aus Sandbox #unserprozess1 (nur hier angewandt) */}
      <Section id="prozess" bg="bg-[#F5F7FB]" padding="py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Unser Prozess</h2>
          <p className="mt-3 text-gray-600">Von der Idee zum Launch – transparent in 4 Schritten.</p>
        </div>

        {/* Steps nach Sandbox-Stil (horizontale Steps mit Nummern) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {process.map((step, idx) => (
            <div key={idx} className="text-center">
              {/* Verbinderlinie auf großen Screens */}
              <div className="hidden lg:block h-0.5 bg-gray-200 relative mx-6 mb-8">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className={`h-12 w-12 rounded-full ${processColors[idx]} text-white flex items-center justify-center text-lg font-semibold shadow`}>
                    {idx + 1}
                  </div>
                </div>
              </div>
              {/* Nummer auf kleinen/mittleren Screens */}
              <div className="lg:hidden flex justify-center mb-4">
                <div className={`h-10 w-10 rounded-full ${processColors[idx]} text-white flex items-center justify-center text-base font-semibold shadow`}>
                  {idx + 1}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{step.t}</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">{step.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Branchen & Use Cases – Hingucker Block */}
      <Section id="usecases" bg="bg-white" padding="py-14 md:py-20">
        <div className="rounded-3xl bg-[#0B1220] text-white overflow-hidden relative">
          <div className="absolute -top-24 -left-16 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative z-10 px-4 md:px-8 lg:px-10 py-12 md:py-16">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-white/10 text-indigo-100 border border-white/10 px-3 py-1 rounded-full">Branchen & Use‑Cases</span>
              <h2 className="mt-3 text-3xl md:text-5xl font-extrabold leading-tight">Typische Use‑Cases in Wien</h2>
              <p className="mt-3 text-indigo-100/90 md:text-lg">App Entwicklung in Wien mit klarem Business‑Nutzen: Wahre Beispiele, messbare Effekte und kurze Time‑to‑Market.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
              {useCases.map((c, i) => (
                <article key={i} className="rounded-2xl bg-white text-gray-900 border border-white/10 shadow-[0_10px_28px_rgba(8,12,32,0.25)] p-6 hover:shadow-[0_16px_40px_rgba(8,12,32,0.35)] transition flex flex-col h-full">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center text-lg">{c.icon}</div>
                    <h3 className="text-lg font-semibold">{c.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-gray-700 leading-relaxed h-[72px] md:h-[64px] overflow-hidden">{c.desc}</p>
                  {Array.isArray((c as any).bullets) && (
                    <ul className="mt-4 list-disc pl-5 space-y-1.5 text-sm text-gray-700 marker:text-blue-600">
                      {(c as any).bullets.map((b: string, bi: number) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-5 flex flex-wrap gap-2">
                    <a href="#calendly" className="inline-flex items-center px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-sm">Jetzt planen</a>
                    <Link href="/website-kosten#kostenrechner" className="inline-flex items-center px-3 py-2 rounded-lg bg-white border border-gray-300 text-gray-900 hover:bg-gray-50 text-sm">Kosten berechnen</Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-indigo-100/90">Nicht sicher, welcher Use‑Case passt? Wir beraten Sie unverbindlich – online oder direkt in Wien.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <a href="#calendly" className="px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Kostenloses Erstgespräch</a>
                <Link href="/kontakt" className="px-5 py-3 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20">Beispielprojekt anfragen</Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Kundenstimmen – Slider (wie Sandbox) */}
      <Section id="testimonials" bg="bg-[#F5F7FB]" padding="py-12 md:py-16">
        <div className="text-center mb-6 md:mb-8 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Was unsere Kunden sagen</h2>
          <p className="mt-3 text-gray-600">Nehmen Sie uns nicht beim Wort – hier sprechen unsere Kund:innen.</p>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <button
            aria-label="Vorherige Bewertungen"
            onClick={() => scrollBy(-420)}
            className={`hidden md:flex items-center justify-center absolute -left-1 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow hover:bg-gray-50 ${
              progress.canLeft ? "opacity-100" : "opacity-40 pointer-events-none"
            }`}
          >
            <span className="sr-only">Zurück</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-800"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button
            aria-label="Nächste Bewertungen"
            onClick={() => scrollBy(420)}
            className={`hidden md:flex items-center justify-center absolute -right-1 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow hover:bg-gray-50 ${
              progress.canRight ? "opacity-100" : "opacity-40 pointer-events-none"
            }`}
          >
            <span className="sr-only">Weiter</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-800"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>

          <div
            ref={scrollerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory overscroll-x-contain no-scrollbar drag-scroll"
            style={{ touchAction: "pan-x" }}
          >
            {testimonials.map((t, i) => (
              <article
                key={i}
                className="snap-start shrink-0 w-[88vw] sm:w-[82vw] md:w-[420px] lg:w-[460px] bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-6"
              >
                <Image src={Stars} alt="Bewertung: 5 Sterne" width={100} height={20} />
                <p className="mt-4 text-gray-700 text-sm md:text-base leading-relaxed">“{t.quote}”</p>
                <div className="flex items-center gap-3 mt-6">
                  <Image src={t.avatar} alt={t.name} width={44} height={44} className="rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-gray-900">{t.name}</p>
                    <p className="text-gray-500 text-sm">{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-3 mx-auto max-w-4xl">
            <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="absolute top-0 bottom-0 bg-blue-600 rounded-full transition-all"
                style={{
                  width: `${Math.max(8, progress.sizePct * 100)}%`,
                  left: `${progress.pct * (100 - Math.max(8, progress.sizePct * 100))}%`,
                }}
              />
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F5F7FB] to-transparent hidden md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F5F7FB] to-transparent hidden md:block" />
        </div>
      </Section>

      {/* Finaler Call to Action – Sandbox CTA Box */}
      <Section id="cta" bg="bg-white" padding="py-14 md:py-20">
        <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6 md:p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Bereit, Ihre App-Idee umzusetzen?</h2>
          <p className="mt-2 text-gray-600">Sichern Sie sich ein kostenloses Erstgespräch – online oder direkt in Wien.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="#calendly" className="px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Jetzt Termin buchen</a>
            <Link href="/website-kosten#kostenrechner" className="px-5 py-3 rounded-xl bg-white border border-gray-300 hover:bg-gray-50">Kosten berechnen</Link>
          </div>
        </div>
      </Section>

      {/* Calendly Booking – Sandbox Widget */}
      <CalendlyBooking2 id="calendly" />

      {/* FAQ – Sandbox Accordion */}
      <section id="faq1" className="bg-[#F6F7FB]">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center mb-8 md:mb-10">
            <span className="inline-block text-[11px] tracking-wide bg-black text-white/90 px-3 py-1 rounded-full mb-3">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Kurz & klar</h2>
          </div>
          <ul className="space-y-4">
            {[
              { q: "Was kostet eine App bei euch?", a: "MVPs starten ab ca. 18.000 €. Nach einem kurzen Call erhalten Sie eine konkrete Schätzung inkl. Roadmap." },
              { q: "Welche Technologien setzt ihr ein?", a: "React Native, Flutter für Cross-Platform; Swift/Kotlin für Native; Next.js/Node.js für PWAs & Backends." },
              { q: "Wie schnell können wir starten?", a: "Innerhalb von 2 Wochen nach Kickoff – MVP-Sprints ab 8 Wochen." },
              { q: "Ist die Lösung DSGVO-konform?", a: "Ja, wir setzen auf sichere Authentifizierung, Hosting in der EU und regelmäßige Updates." },
              { q: "Können wir klein anfangen und später erweitern?", a: "Ja, wir entwickeln modular. Starten Sie klein (MVP) und erweitern Sie nach Bedarf." },
            ].map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <li key={idx}>
                  <div className={`rounded-2xl overflow-hidden border transition ${isOpen ? "border-transparent shadow-[0_6px_20px_rgba(0,0,0,0.08)]" : "border-gray-200"}`}>
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors ${
                        isOpen ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white" : "bg-white"
                      }`}
                    >
                      <span className="text-base md:text-lg font-semibold">{item.q}</span>
                      <span className={`h-8 w-8 inline-flex items-center justify-center rounded-full border ${isOpen ? "border-white/20" : "border-gray-300"}`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={isOpen ? "rotate-45 transition" : "transition"}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v14M5 12h14"/></svg>
                      </span>
                    </button>
                    {isOpen && (
                      <div className="bg-white px-5 pt-3 pb-5 text-gray-700 text-sm md:text-base leading-relaxed">{item.a}</div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Page‑level sticky email CTA */}
      <StickyBottomCTA href="#calendly" label="Kostenloses Erstgespräch" />
      <StickyEmailButton email="hallo@web-austria.at" />
    </>
  );
};

export default AppEntwicklungWien;
