import React, { useState } from "react";
import Image from "next/image";
import ChartImg from "../../public/assets/images/straightup-chart.png";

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

const UnsereDienstleistungenBlack: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<ServiceKey>("webseite");
  const [openFeature, setOpenFeature] = useState<number>(1); // default: 1 = Effiziente Entwicklung
  const tabKeys: ServiceKey[] = serviceTabs.map((s) => s.key);

  const onTabsKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const idx = tabKeys.indexOf(selectedTab);
    const nextIdx =
      e.key === "ArrowRight"
        ? (idx + 1) % tabKeys.length
        : (idx - 1 + tabKeys.length) % tabKeys.length;
    setSelectedTab(tabKeys[nextIdx]);
  };

  return (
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
                <p className="font-semibold">{serviceTabs.find((s) => s.key === selectedTab)?.label}</p>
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
                  onClick={() => setSelectedTab(t.key)}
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
                  {[
                    {
                      title: "Maßgeschneidertes Webdesign",
                      content:
                        "Individuelle Designs, die Ihre Marke widerspiegeln: klare Informationsarchitektur, responsive Layouts und visuelle Konzepte, die Nutzer intuitiv zum Ziel führen.",
                    },
                    {
                      title: "Effiziente Entwicklung",
                      content:
                        "Moderne Stacks, saubere Komponenten und optimierte Ladezeiten. Iterativer Prozess mit klaren Meilensteinen – transparent von der Skizze bis zum Go-Live.",
                    },
                    {
                      title: "Kontinuierliche Optimierung",
                      content:
                        "Nach dem Launch ist vor dem Feinschliff: SEO, A/B-Tests und Performance-Monitoring sichern nachhaltiges Wachstum und bessere Conversion-Rates.",
                    },
                  ].map((item, idx) => (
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
  );
};

export default UnsereDienstleistungenBlack;

