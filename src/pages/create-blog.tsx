import Head from "next/head";
import Link from "next/link";

export default function CreateBlogPlaceholder() {
  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/create-blog/" />
        <title>Blogverwaltung | Web Austria</title>
        <meta
          name="description"
          content="Der frühere Blog-Editor wird nicht mehr benötigt. Blogartikel werden direkt im Frontend gepflegt."
        />
      </Head>

      <main className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold">Blog-Editor entfernt</h1>
          <p className="text-gray-600">
            Wir erstellen und aktualisieren Blogbeiträge jetzt direkt im Projekt. Falls du Inhalte anpassen
            möchtest, melde dich kurz bei uns.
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
