import type { NextPage } from "next";
import Head from "next/head";
import Image from "next/image";
import Stars from "../../public/assets/images/stars.svg";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";
import ChartImg from "../../public/assets/images/straightup-chart.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Mark from "../../public/assets/images/marku1.png";
import { useEffect, useRef, useState } from "react";
import CalendlyBooking from "../components/CalendlyBooking";
import CalendlyBooking2 from "../components/CalendlyBooking2";

const Sandbox: NextPage = () => {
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
  const serviceTabs: { key: ServiceKey; label: string; paragraphs: string[] }[] = [
    {
      key: "webseite",
      label: "Website erstellen lassen in Wien",
      paragraphs: [
        "Unsere Webdesign-Agentur in Wien nutzt einen ganzheitlichen Ansatz für Websites. Zuerst analysieren wir gründlich, was Sie brauchen und wer Ihre Zielgruppe ist. So entsteht ein Webdesign, das genau zu Ihrer Marke passt.",
        "Mit aktuellen Technologien und klaren Prozessen setzen wir Ihr Projekt effizient um – transparent, iterativ und im engen Austausch. So entsteht eine Website, die gut aussieht, performt und konvertiert.",
      ],
    },
    {
      key: "webdesigner",
      label: "Webdesigner in Wien",
      paragraphs: [
        "Unser Team erfahrener Webdesigner in Wien gestaltet moderne, nutzerfreundliche Interfaces. Wir berücksichtigen Markenidentität, Barrierefreiheit und Conversion-Ziele für ein stimmiges Gesamterlebnis.",
        "Vom Wireframe bis zum finalen Design bleiben Entscheidungen nachvollziehbar. Sie erhalten klare Einblicke in Varianten, damit wir gemeinsam die beste Lösung treffen.",
      ],
    },
    {
      key: "agentur",
      label: "Agentur für Webdesign",
      paragraphs: [
        "Als Full-Service-Agentur vereinen wir Strategie, Design und Entwicklung. Dadurch erhalten Sie alles aus einer Hand – abgestimmt auf Ziele, Budget und Zeitplan.",
        "Wir begleiten Sie über den Launch hinaus mit SEO, Performance-Optimierung und Weiterentwicklung, damit Ihre Website nachhaltig erfolgreich bleibt.",
      ],
    },
  ];
  const [selectedTab, setSelectedTab] = useState<ServiceKey>("webseite");
  const [openFeature, setOpenFeature] = useState<number>(1); // default: 1 = Effiziente Entwicklung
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
        <meta name="robots" content="noindex" />
      </Head>
      <main className="bg-transparent">
        {/* Unsere Dienstleistungen – Black Variant */}
        <section id="unseredienstleistungenblack1" className="bg-[#0B1220]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-16">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-mono bg-indigo-900/40 text-indigo-200 border border-indigo-800 px-2 py-1 rounded">#unseredienstleistungenblack1</span>
              <span className="text-xs text-indigo-200/80">Sandbox Sektion</span>
            </div>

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
                  className="mt-3 flex gap-2 overflow-x-auto whitespace-nowrap no-scrollbar snap-x snap-mandatory"
                  role="tablist"
                  aria-label="Dienstleistungen Tabs"
                  onKeyDown={onTabsKeyDown}
                >
                  {serviceTabs.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => setSelectedTab(t.key)}
                      className={`px-3 py-2 rounded-full border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500/50 snap-start ${
                        selectedTab === t.key
                          ? "bg-sky-500/20 border-sky-400/40 text-white"
                          : "bg-white/5 border-white/10 text-indigo-200 hover:bg-white/10"
                      }`}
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
                      {[{
                        title: "Maßgeschneidertes Webdesign",
                        content:
                          "Individuelle Designs, die Ihre Marke widerspiegeln: klare Informationsarchitektur, responsive Layouts und visuelle Konzepte, die Nutzer intuitiv zum Ziel führen.",
                      },{
                        title: "Effiziente Entwicklung",
                        content:
                          "Moderne Stacks, saubere Komponenten und optimierte Ladezeiten. Iterativer Prozess mit klaren Meilensteinen – transparent von der Skizze bis zum Go-Live.",
                      },{
                        title: "Kontinuierliche Optimierung",
                        content:
                          "Nach dem Launch ist vor dem Feinschliff: SEO, A/B-Tests und Performance-Monitoring sichern nachhaltiges Wachstum und bessere Conversion-Rates.",
                    }].map((item, idx) => (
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
                        {openFeature === idx && (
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
              {/* center line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2" />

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
                  <li key={idx} className="relative">
                    {/* dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 -top-1.5">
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

        {/* Calendly Booking Section */}
        <CalendlyBooking id="calendlysektion1" />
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
