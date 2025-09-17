import React from "react";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaBehance } from "react-icons/fa";

type FooterProps = {
  reopenCookieBanner: () => void;
};

// Redesigned footer in the dark/glass style of index2
const Footer: React.FC<FooterProps> = ({ reopenCookieBanner }) => {
  return (
    <footer className="relative overflow-hidden bg-[#070C17] text-indigo-100">
      {/* Ambient background blobs to match index2 aesthetics */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute bottom-[-100px] right-[-40px] h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 h-40 w-40 rounded-full bg-blue-400/10 blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
        {/* CTA */}
        <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 md:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.25)]">
          <div className="grid gap-6 md:grid-cols-3 md:items-center">
            <div className="md:col-span-2">
              <p className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-white/10 text-indigo-200 border border-white/10 px-3 py-1 rounded-full mb-3">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-indigo-200"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Digital stark. Sichtbar wachsen.
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">Bereit, sichtbar zu wachsen?</h3>
              <p className="mt-2 text-sm md:text-base text-indigo-200/90">Kostenloses Erstgespräch sichern oder Website-Kosten kalkulieren – in wenigen Klicks.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#calendlysektion1"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition"
                aria-label="Kostenloses Erstgespräch sichern – öffnet den Calendly-Dialog"
              >
                Kostenloses Erstgespräch
              </a>
              <Link
                href="#kalkulator1"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/15 text-white hover:bg-white/20 transition"
                aria-label="Website-Kosten berechnen – Webagentur Wien, Webdesign Wien, Website erstellen lassen"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
                </span>
                Kosten berechnen
              </Link>
            </div>
          </div>
        </div>

        {/* Links + Info */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-10">
          {/* Unternehmen */}
          <div>
            <h4 className="text-sm text-indigo-300 mb-3">Unternehmen</h4>
            <ul className="space-y-2 text-indigo-100/90">
              <li>
                <Link className="hover:text-white transition text-base" href="/referenzen/">Projekte</Link>
              </li>
              <li>
                <Link className="hover:text-white transition text-base" href="/uber-uns/">Über uns</Link>
              </li>
              <li>
                <Link className="hover:text-white transition text-base" href="/website-kosten/">Website Kostenrechner</Link>
              </li>
            </ul>
          </div>

          {/* Leistungen */}
          <div>
            <h4 className="text-sm text-indigo-300 mb-3">Leistungen</h4>
            <ul className="space-y-2 text-indigo-100/90">
              <li><Link className="hover:text-white transition text-base" href="/website-erstellen-lassen-wien/">Webseite erstellen</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/app-entwicklung-wien/">App Entwicklung</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/crm-system/">CRM System</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/onlineshop-agentur-in-wien/">Online Shop</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/ux-agentur-wien/">UI/UX</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/seo-wien/">SEO</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/social-media-agentur-wien/">Social Media</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/webdesign-graz/">Webdesign Graz</Link></li>
              <li><Link className="hover:text-white transition text-base" href="/homepage-erstellen-lassen/">Homepage erstellen</Link></li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="text-sm text-indigo-300 mb-3">Kontakt</h4>
            <div className="space-y-2 text-indigo-100/90 text-base">
              <p>X1 Mesh WEB GmbH</p>
              <p>Zimmermanngasse 8</p>
              <p>1090 Wien, Österreich</p>
              <a href="mailto:hallo@web-austria.at" id="track-email" className="underline decoration-dotted underline-offset-4 hover:text-white">hallo@web-austria.at</a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm text-indigo-300 mb-3">Folgen Sie uns</h4>
            <div className="flex gap-3">
              <Link target="_blank" href="https://www.linkedin.com/company/meshweb/posts/?feedView=all" aria-label="LinkedIn" className="group">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white group-hover:bg-white/20 transition">
                  <FaLinkedinIn size={18} />
                </span>
              </Link>
              <Link target="_blank" href="https://www.instagram.com/x1meshweb/?igsh=bW43NGppMzlnYWFy" aria-label="Instagram" className="group">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white group-hover:bg-white/20 transition">
                  <FaInstagram size={18} />
                </span>
              </Link>
              <Link target="_blank" href="https://www.facebook.com/x1meshweb/" aria-label="Facebook" className="group">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white group-hover:bg-white/20 transition">
                  <FaFacebookF size={18} />
                </span>
              </Link>
              <Link target="_blank" href="https://www.behance.net/meshweb" aria-label="Behance" className="group">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white group-hover:bg-white/20 transition">
                  <FaBehance size={18} />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between text-sm text-indigo-300 border-t border-white/10 pt-6">
          <p>&copy; 2025 X1 Mesh WEB GmbH. Alle Rechte vorbehalten.</p>
          <div className="flex flex-wrap items-center gap-6 mt-4 md:mt-0">
            <button onClick={reopenCookieBanner} className="hover:text-white underline decoration-dotted underline-offset-4">Cookies</button>
            <Link href="/impressum/" className="hover:text-white">Impressum</Link>
            <Link href="/datenschutzerklarung/" className="hover:text-white">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
