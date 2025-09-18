import Head from "next/head";
import Link from "next/link";

export default function Register() {
  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/register/" />
        <title>Registrierung deaktiviert | Web Austria</title>
        <meta
          name="description"
          content="Der interne Registrierungsbereich wurde deaktiviert. Kontaktieren Sie uns direkt, um mit Web Austria zu sprechen."
        />
      </Head>

      <main className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold">Registrierung nicht mehr erforderlich</h1>
          <p className="text-gray-600">
            Unser früherer interne Bereich wird nicht mehr über ein separates Backend verwaltet.
            Wenn Sie Inhalte aktualisieren oder Fragen haben, schreiben Sie uns bitte direkt.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition"
          >
            Kontakt aufnehmen
          </Link>
        </div>
      </main>
    </>
  );
}
