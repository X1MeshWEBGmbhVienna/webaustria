import { NextPage } from "next";
import Head from "next/head";
import Seo from "../components/Seo";

const Impressum: NextPage = () => {
  return (
    <>
      <Seo
        title="Impressum | Web Austria"
        description="Das Impressum von Web Austria bietet Ihnen alle wichtigen Informationen über unser Unternehmen, einschließlich Kontaktdaten und rechtlicher Hinweise."
        canonical="https://www.web-austria.at/impressum/"
      />
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="profile" href="https://microformats.org/profile/h-card" />
        {/* Schema.org Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Web Agentur in Österreich",
            url: "https://www.web-austria.at/",
            logo: "https://www.web-austria.at/_next/image/?url=%2F_next%2Fstatic%2Fmedia%2FWeb-austria-logo.4f66a90c.webp&w=256&q=75",
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+43 676 655 9798",
                contactType: "Customer Service",
                areaServed: "AT",
                availableLanguage: "German",
                email: "info@web-austria.at",
              },
            ],
            sameAs: [
              "https://www.facebook.com/x1meshweb",
              "https://twitter.com/yourpage",
              "https://www.instagram.com/x1meshweb/?igsh=bW43NGppMzlnYWFy",
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Your Street Address Here",
              addressLocality: "Wien",
              addressRegion: "Wien",
              postalCode: "Your Postal Code Here",
              addressCountry: "AT",
            },
          })}
        </script>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-blue-50 to-indigo-50/60">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-700">
            Impressum
          </h1>
          <p className="mt-3 text-gray-700 text-lg max-w-3xl">
            Rechtliche Informationen und Kontaktdaten der Web Austria GmbH auf einen Blick.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-10 text-gray-800">
        {/* Highlight cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900">Unternehmensangaben</h2>
            <div className="mt-4 text-gray-700 leading-relaxed">
              <p>
                Firmenname: X1 Mesh WEB GmbH
                <br />Adresse: Zimmermanngasse 8, 1090 Wien, Österreich
                <br />Telefon: +43 676 6559798
                <br />E-Mail: <a href="mailto:ms@mesh-web.com" className="text-blue-700 hover:text-blue-900 underline decoration-2 underline-offset-4">ms@mesh-web.com</a>
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-900">Rechtliche Details</h2>
            <div className="mt-4 text-gray-700 leading-relaxed">
              <p>
                Umsatzsteuer-Identifikationsnummer (UID): ATU77147856
                <br />Firmenbuchnummer (FN): 555871h
                <br />Vertretungsberechtigter: Meriton Shurdhani
                <br />Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV: Meriton Shurdhani, Adresse wie oben.
              </p>
            </div>
          </div>
        </div>

        {/* Legal text */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white shadow-sm p-6 md:p-8">
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Haftungsausschluss für Inhalte und Links</h2>
            <p className="text-gray-700 leading-relaxed">
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Urheberrecht</h2>
            <p className="text-gray-700 leading-relaxed">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Hinweis zu externen Links</h2>
            <p className="text-gray-700 leading-relaxed">
              Unsere Webseite enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Urheberrechtsinformation für Fotos und Inhalte</h2>
            <p className="text-gray-700 leading-relaxed">
              Für alle auf dieser Webseite verwendeten Fotos und Inhalte, bei denen der Urheber nicht unmittelbar auf dem Foto oder neben dem Inhalt genannt wird, erfolgt die Urhebernennung an dieser Stelle im Impressum. Wir sind bestrebt, in allen Veröffentlichungen die Urheberrechte der verwendeten Bilder, Grafiken und Texte zu beachten, von uns selbst erstellte Bilder, Grafiken und Texte zu nutzen oder auf lizenzfreie Grafiken, Bilder und Texte zurückzugreifen. Die Urheberrechte für veröffentlichte, vom Seitenbetreiber selbst erstellte Objekte bleiben allein beim Seitenbetreiber der Seiten. Eine Vervielfältigung oder Verwendung solcher Grafiken, Tondokumente, Videosequenzen und Texte in anderen elektronischen oder gedruckten Publikationen ist ohne ausdrückliche Zustimmung des Urhebers nicht gestattet.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Sollten Sie auf unserer Webseite Inhalte finden, deren Urheberrecht nicht oder nicht korrekt gekennzeichnet ist, bitten wir um einen Hinweis per E-Mail an <a href="mailto:office@mesh-web.com" className="text-blue-700 hover:text-blue-900 underline decoration-2 underline-offset-4">office@mesh-web.com</a>, damit wir die entsprechenden Urheberrechte ergänzen oder die Inhalte entfernen können.
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default Impressum;
