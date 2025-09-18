import Head from "next/head";
import Link from "next/link";

export default function Intern() {
  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/intern/" />
        <title>Interner Bereich | Web Austria</title>
        <meta
          name="description"
          content="Der geschützte Login-Bereich ist nicht mehr aktiv. Für Aktualisierungen kontaktieren Sie uns direkt."
        />
      </Head>

      <main className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold">Interner Bereich deaktiviert</h1>
          <p className="text-gray-600">
            Wir pflegen unsere Inhalte nun vollständig statisch. Der frühere Login entfällt.
            Senden Sie uns bei Bedarf einfach eine Nachricht, wir kümmern uns darum.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition"
          >
            Zum Kontaktformular
          </Link>
        </div>
      </main>
    </>
  );
}
