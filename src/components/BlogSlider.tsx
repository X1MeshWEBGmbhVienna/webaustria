import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type LatestPost = {
  id: string | number;
  title: string;
  slug?: string;
  date: string;
  category?: string;
  image?: string;
  images?: string[];
};

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const normalizeImageSrc = (post: LatestPost): string => {
  let src = (post.image || (post.images && post.images[0]) || "").trim();
  if (!src) return "/assets/images/blog11.png";
  // Normalize protocol
  if (src.startsWith("//")) src = "https:" + src;
  if (src.startsWith("http://")) src = "https://" + src.slice(7);
  // Absolute URL
  if (src.startsWith("https://") || src.startsWith("http://")) return src;
  // Relative path from backend; ensure leading slash
  if (!src.startsWith("/")) src = "/" + src;
  return `https://backend.web-austria.at${src}`;
};

const slugFromTitle = (title: string) =>
  title.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

export default function BlogSlider({ posts = [] as LatestPost[] }) {
  const items = useMemo(() => posts, [posts]);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const measure = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const styles = getComputedStyle(el);
      const gap = parseFloat((styles as any).columnGap || styles.gap || "0") || 0;
      const step = first.getBoundingClientRect().width + gap;
      const visible = Math.max(1, Math.floor((el.clientWidth + gap) / step));
      const totalPages = Math.max(1, items.length - visible + 1);
      setPageCount(totalPages);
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
  }, [items.length]);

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
    <section id="blogs1" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-16">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase text-blue-600">Neuigkeiten</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-1">Neu im Blog</h2>
          </div>
          <div className="hidden md:block">
            <Link href="/blog" passHref className="underline decoration-2 underline-offset-4 px-3 py-2">Alle anzeigen</Link>
          </div>
        </div>

        {items && items.length > 0 ? (
          <div className="relative mt-6">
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
              {items.map((post, idx) => {
                const src = normalizeImageSrc(post);
                const href = post.slug ? `/blog/${post.slug}` : `/blog/${slugFromTitle(post.title)}`;
                return (
                  <Link
                    key={`${post.id}-${post.slug || post.title}`}
                    href={href}
                    className="snap-start shrink-0 w-[86vw] sm:w-[70vw] md:w-[360px] lg:w-[380px] bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] overflow-hidden hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition"
                  >
                    <div className="relative h-[200px] md:h-[220px]">
                      <Image src={src} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 86vw, 380px" priority={idx < 2} />
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                    <div className="p-5">
                      <div className="text-[12px] text-gray-600 mb-3 flex flex-wrap gap-2">
                        <span className="inline-flex items-center rounded-full border border-gray-300 px-3 py-1">
                          {new Date(post.date).toLocaleDateString("de-DE", { year: "numeric", month: "long", day: "numeric" })}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-blue-300 text-blue-700 px-3 py-1">{post.category || "Allgemein"}</span>
                      </div>
                      <h3 className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition">{post.title}</h3>
                      <div className="mt-4 inline-flex items-center text-blue-700 group-hover:translate-x-1 transition-transform">
                        Weiterlesen
                        <svg className="ml-2 h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" />
                          <path d="M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent hidden md:block" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent hidden md:block" />
          </div>
        ) : (
          <p className="mt-6 text-gray-500">Keine Beiträge verfügbar.</p>
        )}

        {/* Slider dots */}
        {items && items.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${i === page ? "w-6 bg-blue-600" : "w-2.5 bg-gray-300"}`}
              />
            ))}
          </div>
        )}

        <div className="flex justify-center md:hidden mt-6">
          <Link href="/blog" passHref className="underline decoration-2 underline-offset-4 text-lg px-5 py-3">Alle anzeigen</Link>
        </div>
      </div>
    </section>
  );
}
