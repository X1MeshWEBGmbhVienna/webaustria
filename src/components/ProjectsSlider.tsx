import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Straightup3 from "../../public/assets/images/straightup-3.png";
import Cardseven from "../../public/assets/images/cardseven.jpg";
import EnergieUX from "../../public/assets/images/UX-Design-energi.png";
import VienHome from "../../public/assets/images/vien-home.png";
import VentumHome from "../../public/assets/images/ventum-home.png";
import AlushajHome from "../../public/assets/images/alushaj-home.png";

type Project = {
  id: string;
  title: string;
  desc: string;
  year: string | number;
  tag: string;
  tagColor: string; // e.g. bg-blue-600
  image: any; // Static import for next/image
};

// Helper to clamp
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const ProjectsSlider: React.FC = () => {
  const projects: Project[] = useMemo(
    () => [
      {
        id: "straightup",
        title: "StraightUp Consulting",
        desc: "Relaunch der Unternehmenswebsite mit klarer Positionierung und Performance-Optimierung.",
        year: 2024,
        tag: "Corporate",
        tagColor: "bg-sky-600",
        image: Straightup3,
      },
      {
        id: "cardseven",
        title: "CardSeven GmbH",
        desc: "Moderne Firmenwebsite mit CMS, Blog und Lead-Formularen.",
        year: 2024,
        tag: "Corporate",
        tagColor: "bg-blue-600",
        image: Cardseven,
      },
      {
        id: "energie-konzept",
        title: "Energie Konzept GmbH",
        desc: "UX-/UI-Design und Website für Energie- und Gebäudetechnik.",
        year: 2024,
        tag: "Dienstleistung",
        tagColor: "bg-emerald-600",
        image: EnergieUX,
      },
      {
        id: "vienna-local-guide",
        title: "Vienna Local Guide",
        desc: "Tourismus-Website mit klarer Struktur und schneller Buchungsanfrage.",
        year: 2023,
        tag: "Tourismus",
        tagColor: "bg-violet-600",
        image: VienHome,
      },
      {
        id: "ventum",
        title: "Ventum Consulting",
        desc: "Konzernwebsite mit CMS, Leistungsseiten und Karrieresektion.",
        year: 2024,
        tag: "Corporate",
        tagColor: "bg-indigo-600",
        image: VentumHome,
      },
      {
        id: "alushaj",
        title: "Alushaj Bau & Handel",
        desc: "E‑Commerce-Ansatz mit Produktpräsentation und Angebotsanfrage-Flow.",
        year: 2023,
        tag: "E‑Commerce",
        tagColor: "bg-rose-600",
        image: AlushajHome,
      },
    ],
    []
  );

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  // Measure layout to derive page count
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const itemW = first.getBoundingClientRect().width; // includes padding/border
      const styles = getComputedStyle(el);
      const gap = parseFloat((styles as any).columnGap || styles.gap || "0") || 0;
      const step = itemW + gap;
      const visible = Math.max(1, Math.floor((el.clientWidth + gap) / step));
      const totalPages = Math.max(1, projects.length - visible + 1);
      setPageCount(totalPages);
      // Update current page based on current scroll
      const p = Math.round((el.scrollLeft + 1) / step);
      setPage(clamp(p, 0, totalPages - 1));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener("scroll", measure, { passive: true } as any);
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", measure as any);
    };
  }, [projects.length]);

  const goTo = (targetPage: number) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    if (!first) return;
    const styles = getComputedStyle(el);
    const gap = parseFloat((styles as any).columnGap || styles.gap || "0") || 0;
    const step = first.getBoundingClientRect().width + gap;
    const p = clamp(targetPage, 0, pageCount - 1);
    el.scrollTo({ left: p * step, behavior: "smooth" });
  };

  const next = () => goTo(page + 1);
  const prev = () => goTo(page - 1);

  return (
    <section id="projekte1" className="bg-[#F6F7FB]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-4 flex items-center justify-center gap-2">
          <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded">#projekte1</span>
          <span className="text-xs text-gray-500">Sandbox Sektion</span>
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Ausgewählte Projekte – Slider Layout</h2>
          <p className="mt-3 text-gray-600">
            Ein Einblick in reale Kundenprojekte: modern, schnell und auf Conversion ausgerichtet.
          </p>
        </div>

        <div className="relative mt-10">
          {/* Prev/Next buttons */}
          <button
            aria-label="Previous"
            onClick={prev}
            className="hidden md:flex items-center justify-center absolute -left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow hover:bg-gray-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-800"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button
            aria-label="Next"
            onClick={next}
            className="hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow hover:bg-gray-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-800"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>

          {/* Track */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
            style={{ scrollBehavior: "smooth", touchAction: "pan-x" }}
          >
            {projects.map((p, idx) => (
              <article
                key={p.id}
                className="snap-start shrink-0 w-[86vw] sm:w-[70vw] md:w-[360px] lg:w-[380px] bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] overflow-hidden"
              >
                <div className="relative h-48 md:h-52">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 86vw, 380px"
                    className="object-cover"
                    priority={idx < 2}
                  />
                  {/* gradient bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
                  {/* Tag */}
                  <span className={`absolute left-3 top-3 inline-flex items-center text-white text-xs font-medium px-3 py-1 rounded-full shadow ${p.tagColor}`}>
                    {p.tag}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-gray-900 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-gray-600 text-sm">{p.desc}</p>

                  <div className="mt-4 flex items-center justify-between">
                    {/* Color dots – visual accents only */}
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    </div>
                    <span className="text-sm text-gray-500">{p.year}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#F6F7FB] to-transparent hidden md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F6F7FB] to-transparent hidden md:block" />
        </div>

        {/* Slider dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === page ? "w-6 bg-blue-600" : "w-2.5 bg-gray-300"
              }`}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="/referenzen"
            className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition"
          >
            Alle Projekte ansehen
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSlider;
