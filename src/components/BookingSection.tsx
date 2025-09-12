import React from "react";
import { FiPhone, FiClock, FiShield, FiCheckCircle } from "react-icons/fi";

type Props = { id?: string };

const BookingSection: React.FC<Props> = ({ id = "calendlysektion1" }) => {
  return (
    <section id={id} className="relative bg-blue-900 text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-24 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          {/* Left: Inhalt */}
          <div className="min-h-[520px]">
            <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 flex flex-col">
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

              <div className="mt-6 grid gap-4">
                {[
                  {
                    n: "1",
                    title: "Kontext & Zielbild",
                    text: "Wo stehen Sie heute? Was soll sich konkret ändern? 1–2 messbare Resultate.",
                  },
                  {
                    n: "2",
                    title: "Hebel & Roadmap",
                    text: "Optionen, Priorisierung nach Wirkung/Aufwand und pragmatische Reihenfolge.",
                  },
                  {
                    n: "3",
                    title: "Nächste Schritte",
                    text: "Konkrete To-dos, Zeitfenster und Verantwortlichkeiten für den Start.",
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

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: <FiCheckCircle />, t: "Greifbare Empfehlung", s: "1–2 klare Entscheidungen möglich" },
                  { icon: <FiClock />, t: "Schnell", s: "In 15–30 Min. belastbares Bild" },
                  { icon: <FiShield />, t: "Diskret", s: "Vertraulich. Keine Weitergabe." },
                  { icon: <FiPhone />, t: "Flexibel", s: "Telefon oder Video möglich" },
                ].map((b, i) => (
                  <div key={i} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 flex items-start gap-3">
                    <div className="mt-0.5">{b.icon}</div>
                    <div>
                      <p className="text-sm font-medium">{b.t}</p>
                      <p className="text-xs text-blue-100/80">{b.s}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-white/10 text-xs text-blue-100/75 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5">
                  <FiShield className="opacity-80" /> DSGVO-konform. Auf Wunsch NDA.
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiPhone className="opacity-80" /> Telefon oder Video – nach Wahl.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Platzhalter statt Calendly */}
          <div className="min-h-[520px]">
            <div className="h-full rounded-2xl bg-white shadow-xl ring-1 ring-black/5 border border-white/10 overflow-hidden flex flex-col items-center justify-center p-6">
              <p className="text-gray-800 text-lg md:text-xl text-center">
                Terminbuchung ist aktuell über Calendly deaktiviert.
              </p>
              <p className="text-gray-600 mt-2 text-center">
                Kontaktieren Sie uns direkt per Telefon oder E‑Mail.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a href="tel:+436766559798" className="inline-block">
                  <button className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-md">
                    Jetzt anrufen
                  </button>
                </a>
                <a href="mailto:info@web-austria.at" className="inline-block">
                  <button className="bg-white text-blue-900 border border-blue-200 hover:bg-gray-50 px-5 py-3 rounded-md">
                    E‑Mail schreiben
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;

