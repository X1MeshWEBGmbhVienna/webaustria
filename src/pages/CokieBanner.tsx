import React, { useState } from "react";
import Footer from "./footer";

interface CookieBannerProps {
  onConsentChange: (consent: {
    necessary: boolean;
    preferences?: boolean;
    statistics?: boolean;
    marketing?: boolean;
  }) => void;
}

type Section = "necessary" | "preferences" | "statistics" | "marketing";

const CookieBanner: React.FC<CookieBannerProps> = ({ onConsentChange }) => {
  const [consentGiven, setConsentGiven] = useState(false);
  const [expanded, setExpanded] = useState({
    necessary: false,
    preferences: false,
    statistics: false,
    marketing: false,
  });

  const toggleSection = (section: Section) => {
    setExpanded((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleAcceptAll = () => {
    const consent = {
      necessary: true,
      preferences: true,
      statistics: true,
      marketing: true,
    };
    onConsentChange(consent);
    setConsentGiven(true);
  };

  const handleRejectAll = () => {
    const consent = {
      necessary: false,
      preferences: false,
      statistics: false,
      marketing: false,
    };
    onConsentChange(consent);
    setConsentGiven(true);
  };

  const handleNecessaryOnly = () => {
    const consent = {
      necessary: true,
      preferences: false,
      statistics: false,
      marketing: false,
    };
    onConsentChange(consent);
    setConsentGiven(true);
  };

  const reopenCookieBanner = () => {
    setConsentGiven(false);
  };

  if (consentGiven) return <Footer reopenCookieBanner={reopenCookieBanner} />;

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <div className="bg-white shadow-lg p-6 rounded-md max-w-md w-full mx-4 text-center">
          <div className="text-left">
            <h2 className="text-lg font-semibold flex items-center">
              <span className="mr-2">🍪</span> Wir respektieren Ihre
              Privatsphäre
            </h2>
            <p className="text-sm text-gray-700 mt-2">
              Wir verwenden Cookies, um Ihr Surferlebnis zu verbessern,
              personalisierte Anzeigen oder Inhalte einzusetzen und unseren
              Datenverkehr zu analysieren. Wenn Sie auf „Alle zulassen" klicken,
              stimmen Sie der Anwendung von Cookies zu.
            </p>

            <div className="mt-4">
              <button
                className="flex justify-between w-full text-left font-semibold text-black mb-2"
                onClick={() => toggleSection("necessary")}
              >
                Notwendige Cookies
                <span>{expanded.necessary ? "▲" : "▼"}</span>
              </button>
              {expanded.necessary && (
                <p className="text-sm text-gray-600 mb-2">
                  Diese Cookies sind für das Funktionieren der Website notwendig
                  und können nicht abgelehnt werden.
                </p>
              )}

              <button
                className="flex justify-between w-full text-left font-semibold text-black mb-2"
                onClick={() => toggleSection("preferences")}
              >
                Präferenzen Cookies
                <span>{expanded.preferences ? "▲" : "▼"}</span>
              </button>
              {expanded.preferences && (
                <p className="text-sm text-gray-600 mb-2">
                  Diese Cookies speichern Ihre bevorzugten Einstellungen auf der
                  Website.
                </p>
              )}

              <button
                className="flex justify-between w-full text-left font-semibold text-black mb-2"
                onClick={() => toggleSection("statistics")}
              >
                Statistik Cookies
                <span>{expanded.statistics ? "▲" : "▼"}</span>
              </button>
              {expanded.statistics && (
                <p className="text-sm text-gray-600 mb-2">
                  Diese Cookies helfen uns, die Nutzung der Website zu
                  analysieren.
                </p>
              )}

              <button
                className="flex justify-between w-full text-left font-semibold text-black mb-2"
                onClick={() => toggleSection("marketing")}
              >
                Marketing Cookies
                <span>{expanded.marketing ? "▲" : "▼"}</span>
              </button>
              {expanded.marketing && (
                <p className="text-sm text-gray-600 mb-2">
                  Diese Cookies werden verwendet, um Ihnen personalisierte
                  Werbung anzuzeigen.
                </p>
              )}
            </div>

            <div className="md:flex grid grid-cols-1 gap-4 md:gap-4 justify-center whitespace-nowrap">
              <button
                onClick={handleRejectAll}
                className="px-3 py-2 text-sm border border-black text-black rounded hover:bg-gray-300"
              >
                Alle ablehnen
              </button>
              <button
                onClick={handleNecessaryOnly}
                className="px-3 py-2 text-sm bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
              >
                Nur notwendig
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-3 py-2 text-sm bg-black text-white rounded hover:bg-gray-800"
              >
                Alle zulassen
              </button>
            </div>

            <div className="mt-4 text-xs text-gray-500 text-center">
              <a href="/datenschutzerklarung/" className="underline">
                Datenschutzhinweise
              </a>{" "}
              |{" "}
              <a href="/impressum/" className="underline">
                Impressum
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CookieBanner;
