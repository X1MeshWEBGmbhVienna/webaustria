import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiPhone, FiVideo, FiClock, FiShield, FiCheckCircle, FiArrowRight } from "react-icons/fi";

type Props = { id?: string };

// Singleton-Promise: Calendly-Script nur einmal laden
let calendlyReady: Promise<void> | null = null;
function loadCalendlyScript(): Promise<void> {
  if (calendlyReady) return calendlyReady;
  calendlyReady = new Promise<void>((resolve) => {
    const src = "https://assets.calendly.com/assets/external/widget.js";
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    if (existing) {
      if ((window as any).Calendly) return resolve();
      existing.addEventListener("load", () => resolve(), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    document.body.appendChild(s);
  });
  return calendlyReady;
}

const CalendlyBooking1: React.FC<Props> = ({ id }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const currentUrlRef = useRef<string | null>(null);
  const [active, setActive] = useState<"video" | "telefonat">("telefonat");
  const [loading, setLoading] = useState(true);

  const urls = useMemo(
    () => ({
      telefonat:
        "https://calendly.com/meshweb/telefonat-webaustria?hide_event_type_details=1&hide_gdpr_banner=1",
      video:
        "https://calendly.com/meshweb/unverbindlich-plaudern?hide_event_type_details=1&hide_gdpr_banner=1",
    }),
    []
  );

  // Initialisiere/wechsel die Inline-Calendly-Instanz
  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      const url = active === "telefonat" ? urls.telefonat : urls.video;

      // keine Re-Init, wenn URL gleich
      if (currentUrlRef.current === url) return;

      setLoading(true);
      await loadCalendlyScript();
      if (cancelled) return;

      const parent = containerRef.current;
      const Calendly = (window as any).Calendly;

      if (!parent || !Calendly) return;

      // leeren & neu initialisieren
      parent.innerHTML = "";
      currentUrlRef.current = url;

      Calendly.initInlineWidget({
        url,
        parentElement: parent,
        prefill: {},
        utm: {},
      });

      // robustes Loading-Ende: auf das iFrame warten und 'load' abfangen
      const poll = window.setInterval(() => {
        if (!parent) return;
        const iframe = parent.querySelector("iframe") as HTMLIFrameElement | null;
        if (iframe) {
          // Falls das iFrame bereits „complete“ ist, direkt beenden
          const done = () => !cancelled && setLoading(false);
          if ((iframe as any).contentWindow?.document?.readyState === "complete") {
            window.clearInterval(poll);
            done();
            return;
          }
          iframe.addEventListener("load", () => {
            window.clearInterval(poll);
            done();
          }, { once: true });
        }
      }, 50);

      // Cleanup für diesen Durchlauf
      const cleanup = () => {
        window.clearInterval(poll);
      };
      // Bei Abbruch aufräumen
      (init as any).cleanup = cleanup;
    };

    init();

    return () => {
      cancelled = true;
      // lokales Cleanup, falls gesetzt
      if ((init as any).cleanup) (init as any).cleanup();
    };
  }, [active, urls]);

  return (
    <section id={id} className="relative bg-blue-900 text-white overflow-hidden">
      {/* Soft glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        {id && (
          <div className="mb-4 flex items-center gap-2">
            
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          {/* Linke Card – inhaltlich & visuell verbessert */}
          <div className="min-h-[700px]">
            <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-blue-100/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Unverbindliches Erstgespräch
                </span>
                <span className="hidden md:inline-flex items-center text-xs text-blue-100/80 gap-1">
                  <FiClock className="opacity-80" /> 15–30 Min.
                </span>
              </div>

              <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  Klären, fokussieren, nächste Schritte festlegen.
                </span>
              </h2>

              <p className="mt-4 text-blue-100/90">
                In einem kurzen, strukturierten Gespräch identifizieren wir das Zielbild und die
                schnellsten Hebel. Sie erhalten eine klare Einschätzung, ob und wie wir helfen können –
                transparent, ohne Sales-Druck.
              </p>

              {/* 3 Steps */}
              <div className="mt-6 grid gap-4">
                {[
                  {
                    n: "1",
                    title: "Kontext & Zielbild",
                    text: "Wo stehen Sie heute? Was soll sich konkret ändern? Wir verdichten Ihre Ziele auf 1–2 messbare Resultate.",
                  },
                  {
                    n: "2",
                    title: "Hebel & Roadmap-Skizze",
                    text: "Wir zeigen Optionen, priorisieren nach Wirkung/Aufwand und skizzieren eine pragmatische Reihenfolge.",
                  },
                  {
                    n: "3",
                    title: "Nächste Schritte",
                    text: "Konkrete To-dos, Zeitfenster und Verantwortlichkeiten – damit Sie direkt starten können.",
                  },
                ].map((s) => (
                  <div key={s.n} className="flex gap-3 items-start">
                    <div className="h-7 w-7 rounded-full bg-white/15 text-white flex items-center justify-center text-sm font-semibold">
                      {s.n}
                    </div>
                    <div>
                      <p className="font-medium">{s.title}</p>
                      <p className="text-blue-100/80 text-sm">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Benefit tiles */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: <FiCheckCircle />, t: "Greifbare Empfehlung", s: "Kein Bla-Bla: 1–2 klare Entscheidungen möglich" },
                  { icon: <FiClock />, t: "Schnell", s: "In 15–30 Min. zu einem belastbaren Bild" },
                  { icon: <FiShield />, t: "Diskret", s: "Vertraulich. Keine Weitergabe von Infos." },
                  { icon: <FiArrowRight />, t: "Ohne Verpflichtung", s: "Sie entscheiden danach ganz in Ruhe" },
                ].map((b, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 flex items-start gap-3"
                  >
                    <div className="mt-0.5">{b.icon}</div>
                    <div>
                      <p className="text-sm font-medium">{b.t}</p>
                      <p className="text-xs text-blue-100/80">{b.s}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer micro-copy */}
              <div className="mt-auto pt-6 border-t border-white/10 text-xs text-blue-100/75 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5">
                  <FiShield className="opacity-80" />
                  DSGVO-konform. Auf Wunsch NDA.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiPhone className="opacity-80" />
                  Telefon oder Video – Sie wählen im nächsten Schritt.
                </span>
              </div>
            </div>
          </div>

          {/* Rechte Card – gleich hohe Box mit Toggle & Calendly */}
          <div className="min-h-[700px]">
            <div className="h-full rounded-2xl bg-white shadow-xl ring-1 ring-black/5 border border-white/10 overflow-hidden flex flex-col p-4 md:p-6">
              {/* Toggle */}
              <div className="flex justify-center">
                <div className="inline-flex rounded-full border border-blue-900/15 bg-blue-900/5 p-1">
                  <button
                    type="button"
                    onClick={() => setActive("telefonat")}
                    aria-pressed={active === "telefonat"}
                    className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${
                      active === "telefonat" ? "bg-blue-900 text-white" : "text-blue-900 hover:bg-blue-900/10"
                    }`}
                  >
                    <FiPhone />
                    Telefonat
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive("video")}
                    aria-pressed={active === "video"}
                    className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${
                      active === "video" ? "bg-blue-900 text-white" : "text-blue-900 hover:bg-blue-900/10"
                    }`}
                  >
                    <FiVideo />
                    Video
                  </button>
                </div>
              </div>

              {/* Calendly */}
              <div className="mt-4 relative flex-1 min-h-0">
                {loading && (
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-white to-gray-50 z-[1]" />
                )}
                <div className="absolute inset-0">
                  <div ref={containerRef} className="h-full w-full overflow-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>      
    </section>
  );
};

export default CalendlyBooking1;