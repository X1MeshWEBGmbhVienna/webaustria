import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Assets
import Stars from "../../public/assets/images/stars.svg";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Mark from "../../public/assets/images/marku1.png";

type Variant = "light" | "dark";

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
      const sizePct = Math.min(1, clientWidth / Math.max(clientWidth, scrollWidth));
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

export default function KundenstimmenSlider({ variant = "light" }: { variant?: Variant }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { progress, scrollBy } = useSlider(scrollerRef);

  const isDark = variant === "dark";
  const sectionId = isDark ? "KundenstimmenSlide2" : "KundenstimmenSlide1";
  const bgClass = isDark ? "bg-[#0B1220]" : "bg-[#F5F7FB]";
  const titleClass = isDark ? "text-white" : "text-gray-900";
  const paraClass = isDark ? "text-indigo-200" : "text-gray-600";
  const cardClass = isDark
    ? "bg-[#121A2A] border border-white/10 text-indigo-100"
    : "bg-white border border-gray-100 text-gray-700";
  const edgeFadeFrom = isDark ? "from-[#0B1220]" : "from-[#F5F7FB]";

  return (
    <section id={sectionId} className={bgClass}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
        <div className="text-center mb-6 md:mb-8">
          <h2 className={`text-3xl md:text-4xl font-semibold ${titleClass}`}>
            Was unsere Kunden sagen
          </h2>
          <p className={`mt-3 max-w-3xl mx-auto ${paraClass}`}>
            Echte Stimmen aus Projekten mit Web Austria – kompakt im Slider.
          </p>
        </div>

        <div className="relative">
          <button
            aria-label="Vorherige Bewertungen"
            onClick={() => scrollBy(-420)}
            className={`hidden md:flex items-center justify-center absolute -left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full ${
              isDark ? "bg-white/90 hover:bg-white" : "bg-white hover:bg-gray-50"
            } shadow ${progress.canLeft ? "opacity-100" : "opacity-40 pointer-events-none"}`}
          >
            <span className="sr-only">Zurück</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={isDark ? "text-gray-900" : "text-gray-800"}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <button
            aria-label="Nächste Bewertungen"
            onClick={() => scrollBy(420)}
            className={`hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full ${
              isDark ? "bg-white/90 hover:bg-white" : "bg-white hover:bg-gray-50"
            } shadow ${progress.canRight ? "opacity-100" : "opacity-40 pointer-events-none"}`}
          >
            <span className="sr-only">Weiter</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={isDark ? "text-gray-900" : "text-gray-800"}><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>

          <div
            ref={scrollerRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory overscroll-x-contain no-scrollbar drag-scroll"
            style={{ touchAction: "pan-x" }}
          >
            {testimonials.map((t, i) => (
              <article
                key={i}
                className={`snap-start shrink-0 w-[88vw] sm:w-[82vw] md:w-[420px] lg:w-[460px] ${cardClass} rounded-xl shadow-md p-5 md:p-6`}
              >
                <Image src={Stars} alt="Bewertung: 5 Sterne" width={100} height={20} />
                <p className={`mt-4 text-sm md:text-base leading-relaxed ${isDark ? "text-indigo-100/90" : "text-gray-700"}`}>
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
                    <p className={`font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{t.name}</p>
                    <p className={`${isDark ? "text-indigo-200" : "text-gray-500"} text-sm`}>{t.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Edge fades */}
          <div className={`pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r ${edgeFadeFrom} to-transparent hidden md:block`} />
          <div className={`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l ${edgeFadeFrom} to-transparent hidden md:block`} />

          {/* Scroll progress bar (without labels) */}
          <div className="mt-3 mx-auto max-w-4xl">
            <div className={`relative h-1.5 ${isDark ? "bg-white/10" : "bg-gray-200"} rounded-full overflow-hidden`}>
              <div
                className={`absolute top-0 bottom-0 ${isDark ? "bg-white/70" : "bg-blue-600"} rounded-full transition-all`}
                style={{
                  width: `${Math.max(8, progress.sizePct * 100)}%`,
                  left: `${progress.pct * (100 - Math.max(8, progress.sizePct * 100))}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .drag-scroll { cursor: grab; }
        .drag-scroll.grabbing, .grabbing { cursor: grabbing; }
      `}</style>
    </section>
  );
}
