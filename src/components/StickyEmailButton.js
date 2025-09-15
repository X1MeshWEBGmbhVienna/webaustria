import React, { useEffect, useMemo, useRef, useState } from "react";
// Utility: check if an element is in viewport with a threshold
function isInViewport(el, offset = 0) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const vw = window.innerWidth || document.documentElement.clientWidth;
  return (
    rect.bottom - offset > 0 &&
    rect.right > 0 &&
    rect.left < vw &&
    rect.top + offset < vh
  );
}
const StickyEmailButton = ({ email = "hallo@web-austria.at" }) => {
  const [visible, setVisible] = useState(false);
  const [hiddenByUser, setHiddenByUser] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [clickBlocked, setClickBlocked] = useState(false);
  const [scrollDepthPct, setScrollDepthPct] = useState(0);
  const longPressTimer = useRef(null);
  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent("Anfrage Webdesign in Wien");
    const body = encodeURIComponent(
      "Name:\nFirma:\nProjektziel:\nTimeline:\nBudgetrahmen:\nTelefon:\n"
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
  }, [email]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        // Respect user choice: hide until reload
        setHiddenByUser(true);
        setShowTooltip(false);
        setShowFallback(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // Core visibility logic on scroll/resize
  useEffect(() => {
    if (hiddenByUser) {
      setVisible(false);
      return;
    }
    const hero = document.getElementById("hero1");
    const footer = document.querySelector("footer");
    // no further section-based hides — stays after hero
    function compute() {
      const scrollTop = window.scrollY || window.pageYOffset;
      const doc = document.documentElement;
      const total = (doc.scrollHeight || 1) - (window.innerHeight || 0);
      const pct = Math.max(0, Math.min(100, (scrollTop / Math.max(total, 1)) * 100));
      setScrollDepthPct(Math.round(pct));
      // Show once hero is no longer visible; fallback to 30% if hero missing
      let shouldShow = hero ? !isInViewport(hero, 0) : pct >= 30;
      // Hide if near/overlapping footer (200-300px before footer)
      if (footer) {
        const ft = footer.getBoundingClientRect().top;
        if (ft - window.innerHeight <= 280) shouldShow = false;
      }
      // Do not hide for other sections or overlays — keep it visible
      setVisible(shouldShow);
    }
    const onScroll = () => compute();
    const onResize = () => compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    compute();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [hiddenByUser]);
  // Long-press for mobile to show tooltip
  const onTouchStart = () => {
    if (longPressTimer.current) window.clearTimeout(longPressTimer.current);
    longPressTimer.current = window.setTimeout(() => setShowTooltip(true), 450);
  };
  const onTouchEnd = () => {
    if (longPressTimer.current) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
    setTimeout(() => setShowTooltip(false), 1200);
  };
  const deviceType = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches ? "mobile" : "desktop";
  const handleClick = (e) => {
    e.preventDefault();
    if (clickBlocked) return; // debounce 500ms
    setClickBlocked(true);
    window.setTimeout(() => setClickBlocked(false), 500);
    try {
      // Fire tracking event
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "contact_sticky_email_clicked",
        page: typeof window !== "undefined" ? window.location.pathname : "",
        scroll_depth: scrollDepthPct,
        device: deviceType,
      });
    } catch {}
    // Best-effort mailto launch + fallback if nothing happened
    let fallbackTimer = null;
    const onBlur = () => {
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      window.removeEventListener("blur", onBlur);
    };
    window.addEventListener("blur", onBlur, { once: true });
    try {
      window.location.href = mailtoHref;
    } catch (err) {
      // If direct navigation throws, immediately show fallback
      setShowFallback(true);
    }
    // If no blur within 700ms, assume not supported and show fallback overlay
    fallbackTimer = window.setTimeout(() => {
      setShowFallback(true);
      window.removeEventListener("blur", onBlur);
    }, 700);
  };
  if (!visible || hiddenByUser) return null;
  return (
    <div
      className="fixed z-30"
      style={{
        right: `max(16px, env(safe-area-inset-right))`,
        bottom: `calc(16px + env(safe-area-inset-bottom))`,
      }}
      aria-live="polite"
    >
      {/* Tooltip */}
      {showTooltip && (
        <div className="mb-2 max-w-[240px] rounded-md bg-black/80 text-white text-xs px-3 py-2 shadow-lg">
          Wir antworten innerhalb von 24 Stunden.
        </div>
      )}
      {/* Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleClick}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-label="E-Mail an Web Austria schreiben – wir antworten innerhalb von 24 Stunden"
          className="group inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur border border-gray-300 shadow-[0_6px_18px_rgba(0,0,0,0.08)] hover:shadow-[0_10px_26px_rgba(0,0,0,0.10)] text-gray-900 px-4 py-2 transition"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
            {/* mail icon */}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>
          </span>
          {/* Show the actual visible email address */}
          <span className="text-sm md:text-base font-medium tracking-tight">{email}</span>
        </button>
        {/* Close control */}
        <button
          onClick={() => setHiddenByUser(true)}
          aria-label="Schließen"
          className="ml-1 inline-flex items-center justify-center h-8 w-8 rounded-full bg-white/90 border border-gray-300 text-gray-500 hover:text-gray-800"
          title="Schließen"
        >
          ×
        </button>
      </div>
      {/* Fallback overlay if mailto unsupported */}
      {showFallback && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full mx-4 p-5 relative">
            <button
              onClick={() => setShowFallback(false)}
              aria-label="Overlay schließen"
              className="absolute top-2 right-2 h-8 w-8 rounded-full border border-gray-200 text-gray-500 hover:text-gray-800"
            >
              ×
            </button>
            <h3 className="text-base font-semibold">E-Mail-Adresse</h3>
            <p className="mt-2 text-sm text-gray-600">Falls kein E‑Mail‑Programm geöffnet wurde:</p>
            <div className="mt-3 flex items-center justify-between gap-2 rounded border border-gray-200 bg-gray-50 px-3 py-2">
              <code className="text-sm text-gray-800 break-all">{email}</code>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(email);
                  } catch {}
                }}
                className="whitespace-nowrap text-sm rounded bg-blue-600 text-white px-3 py-1.5 hover:bg-blue-700"
              >
                Adresse kopieren
              </button>
            </div>
            <div className="mt-4 text-xs text-gray-500">Wir antworten innerhalb von 24 Stunden.</div>
          </div>
        </div>
      )}
    </div>
  );
};
export default StickyEmailButton;
