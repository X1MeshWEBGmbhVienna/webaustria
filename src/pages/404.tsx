// pages/404.tsx
import { useEffect, useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import image404 from "../../public/assets/images/404error.png";

const Custom404 = () => {
  const DEFAULT_QUIP = "Diese Seite ist wohl auf Kaffee‑Pause.";
  const quips = [
    DEFAULT_QUIP,
    "Hier gibt’s nichts – außer gute Laune.",
    "Verlaufen? Keine Sorge, wir bringen dich zurück.",
    "Du hast den geheimen 404‑Pfad gefunden. Leider ohne Schatz.",
  ];
  const [quip, setQuip] = useState(DEFAULT_QUIP);

  // Pick a random quip only on the client to avoid hydration mismatch
  useEffect(() => {
    setQuip(quips[Math.floor(Math.random() * quips.length)]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Head>
        <title>404 – Seite nicht gefunden | Web Austria</title>
        <meta
          name="description"
          content="Ups! Diese Seite konnte nicht gefunden werden. Vielleicht hilft unsere Startseite, Referenzen oder der direkte Kontakt."
        />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content="404 – Seite nicht gefunden" />
        <meta
          property="og:description"
          content="Verlaufen? Keine Sorge – hier sind ein paar gute Abkürzungen."
        />
        <meta
          property="og:image"
          content="https://www.web-austria.at/assets/images/404error.png"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.web-austria.at/404/" />
      </Head>

      <main className="relative bg-white">
        <section className="mx-auto max-w-7xl px-6 md:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-3">Fehler 404</p>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900">
                Ups! Seite nicht gefunden.
              </h1>
              <p className="mt-4 text-gray-600" suppressHydrationWarning>
                {quip}
              </p>
              <p className="mt-2 text-gray-600">
                Vielleicht war der Link alt, vertippt – oder die Seite wurde umgezogen.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition"
                >
                  Zur Startseite
                </Link>
                <Link
                  href="/referenzen"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-50"
                >
                  Referenzen ansehen
                </Link>
                <Link
                  href="/kontakt"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-50"
                >
                  Kontakt aufnehmen
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <Link
                  href="/webdesign-und-entwicklungsdienste"
                  className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50"
                >
                  <span className="block font-medium text-gray-900">🔧 Leistungen</span>
                  <span className="block text-gray-600">Webdesign & Entwicklung im Überblick</span>
                </Link>
                <Link
                  href="/website-kosten"
                  className="block rounded-xl border border-gray-200 p-4 hover:bg-gray-50"
                >
                  <span className="block font-medium text-gray-900">💶 Website‑Kosten</span>
                  <span className="block text-gray-600">Transparente Pakete & Beispiele</span>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
                <Image
                  src={image404}
                  alt="404 – Seite nicht gefunden"
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Custom404;
