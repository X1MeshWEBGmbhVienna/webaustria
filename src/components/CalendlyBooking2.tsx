import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiPhone, FiVideo } from "react-icons/fi";

type Props = { id?: string };

/** Singleton: Calendly-Script nur einmal laden */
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

const CalendlyBooking2: React.FC<Props> = ({ id }) => {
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

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      const url = active === "telefonat" ? urls.telefonat : urls.video;

      // Verhindert unnötige Re-Initialisierung
      if (currentUrlRef.current === url) return;

      setLoading(true);
      await loadCalendlyScript();
      if (cancelled) return;

      const parent = containerRef.current;
      const Calendly = (window as any).Calendly;
      if (!parent || !Calendly) return;

      // Neu rendern
      parent.innerHTML = "";
      currentUrlRef.current = url;

      Calendly.initInlineWidget({
        url,
        parentElement: parent,
        prefill: {},
        utm: {},
      });

      // Ladeende zuverlässig erkennen: iFrame suchen und onload binden
      const poll = window.setInterval(() => {
        if (!parent) return;
        const iframe = parent.querySelector("iframe") as HTMLIFrameElement | null;
        if (iframe) {
          const done = () => !cancelled && setLoading(false);
          // Falls bereits komplett geladen
          try {
            const ready = (iframe as any).contentWindow?.document?.readyState;
            if (ready === "complete") {
              window.clearInterval(poll);
              done();
              return;
            }
          } catch {
            // Cross-origin read; verlassen uns auf onload
          }
          iframe.addEventListener(
            "load",
            () => {
              window.clearInterval(poll);
              done();
            },
            { once: true }
          );
        }
      }, 50);

      (init as any).cleanup = () => window.clearInterval(poll);
    };

    init();

    return () => {
      cancelled = true;
      if ((init as any).cleanup) (init as any).cleanup();
    };
  }, [active, urls]);

  return (
    <section id={id} className="relative bg-blue-800 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        {id && (
          <div className="mb-4 flex items-center gap-2">
            <span className="text-xs font-mono bg-blue-900/40 text-blue-200 border border-blue-700/50 px-2 py-1 rounded">
              #{id}
            </span>
            <span className="text-xs text-blue-100/80">Sandbox Sektion</span>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          {/* Left */}
          <div className="min-h-[700px]">
            <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-blue-100/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                  Ablauf
                </div>
                <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
                  <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                    So läuft das Gespräch ab
                  </span>
                </h2>
                <p className="mt-4 text-blue-100/90">
                  Unverbindlich, klar strukturiert und auf Ihre Ziele ausgerichtet –
                  wir besprechen Bedarf, Möglichkeiten und nächste Schritte.
                </p>

                <div className="mt-6 grid gap-4">
                  {[
                    {
                      n: 1,
                      title: "Kurzes Kennenlernen",
                      text: "Ziele und Rahmen abstecken – kompakt und angenehm.",
                    },
                    {
                      n: 2,
                      title: "Bedarf verstehen",
                      text: "Kontext, Prioritäten und mögliche Wege präzisieren.",
                    },
                    {
                      n: 3,
                      title: "Nächste Schritte",
                      text: "Zeitplan, Optionen und klare Empfehlungen abstimmen.",
                    },
                  ].map((s) => (
                    <div key={s.n} className="flex gap-3 items-start">
                      <div className="h-7 w-7 rounded-full bg-white/15 text-white flex items-center justify-center text-sm font-medium">
                        {s.n}
                      </div>
                      <div>
                        <p className="font-medium">{s.title}</p>
                        <p className="text-blue-100/80 text-sm">{s.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 text-blue-100/70 text-sm">
                Dauer: 15–30 Minuten. Auf Wunsch per Telefon oder Video.
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="min-h-[700px]">
            <div className="h-full rounded-2xl bg-white shadow-xl ring-1 ring-black/5 border border-white/10 overflow-hidden flex flex-col p-4 md:p-6">
              <div className="flex justify-center">
                <div className="inline-flex rounded-full border border-blue-900/15 bg-blue-900/5 p-1">
                  <button
                    type="button"
                    onClick={() => setActive("telefonat")}
                    aria-pressed={active === "telefonat"}
                    className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${
                      active === "telefonat"
                        ? "bg-blue-900 text-white"
                        : "text-blue-900 hover:bg-blue-900/10"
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
                      active === "video"
                        ? "bg-blue-900 text-white"
                        : "text-blue-900 hover:bg-blue-900/10"
                    }`}
                  >
                    <FiVideo />
                    Video
                  </button>
                </div>
              </div>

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

export default CalendlyBooking2;