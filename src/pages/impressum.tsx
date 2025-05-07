import { NextPage } from "next";
import Head from "next/head";

const Impressum: NextPage = () => {
  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/impressum/" />
        <title>Impressum | Web Austria</title>
        <meta
          name="description"
          content="Das Impressum von Web Austria bietet Ihnen alle wichtigen Informationen über unser Unternehmen, einschließlich Kontaktdaten und rechtlicher Hinweise."
        />
        {/* Microformats */}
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
        {/* Open Graph Meta Tags */}
        <meta
          property="og:title"
          content="Web Agentur in Österreich - Webdesign Wien"
        />
        <meta
          property="og:description"
          content="Ihre professionelle Web Agentur in Österreich. Wir bieten maßgeschneiderte Webdesign- und Entwicklungsdienstleistungen für beeindruckende, funktionale Websites."
        />
        <meta
          property="og:image"
          content="https://yourwebsite.com/assets/images/og-image.jpg"
        />{" "}
        {/* Replace with your image URL */}
        <meta
          property="og:url"
          content="https://www.web-austria.at/impressum/"
        />
        <meta property="og:type" content="website" />
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Web Agentur in Österreich - Webdesign Wien"
        />
        <meta
          name="twitter:description"
          content="Ihre professionelle Web Agentur in Österreich. Wir bieten maßgeschneiderte Webdesign- und Entwicklungsdienstleistungen für beeindruckende, funktionale Websites."
        />
        <meta
          name="twitter:image"
          content="https://yourwebsite.com/assets/images/twitter-card-image.jpg"
        />{" "}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="p-6 text-gray-800 w-full max-w-7xl mx-auto  py-10 px-8 ">
        <h1 className="text-3xl font-bold mb-6">Impressum</h1>

        <section className="mb-6">
          <h2 className="mb-4">
            Angaben gemäß den gesetzlichen Anforderungen:
          </h2>
          <p>
            Firmenname: X1 Mesh WEB GmbH <br />
            Adresse: Zimmermanngasse 8, 1090 Wien, Österreich <br />
            Telefon: +43 676 6559798 <br />
            E-Mail:{" "}
            <a href="mailto:ms@mesh-web.com" className="text-blue-600">
              ms@mesh-web.com
            </a>
          </p>
        </section>

        <section className="mb-6">
          <p>
            Umsatzsteuer-Identifikationsnummer (UID): ATU77147856 <br />
            Firmenbuchnummer (FN): 555871h
          </p>
        </section>

        <section className="mb-6">
          <p>
            Vertretungsberechtigter: Meriton Shurdhani <br />
            Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV: Meriton
            Shurdhani, Adresse wie oben.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-4 mt-6">
            Haftungsausschluss für Inhalte und Links:
          </h2>
          <p>
            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für
            die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können
            wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir für
            eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
            verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte
            oder gespeicherte fremde Informationen zu überwachen oder nach
            Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
            hinweisen.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-4 mt-10">Urheberrecht:</h2>
          <p>
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
            diesen Seiten unterliegen dem Urheberrecht. Die Vervielfältigung,
            Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
            Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des
            jeweiligen Autors bzw. Erstellers.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-4 mt-10">
            Hinweis zu externen Links:
          </h2>
          <p>
            Unsere Webseite enthält Links zu externen Webseiten Dritter, auf
            deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
            diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte
            der verlinkten Seiten ist stets der jeweilige Anbieter oder
            Betreiber der Seiten verantwortlich.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-4 mt-10">
            Urheberrechtsinformation für Fotos und Inhalte:
          </h2>
          <p>
            Für alle auf dieser Webseite verwendeten Fotos und Inhalte, bei
            denen der Urheber nicht unmittelbar auf dem Foto oder neben dem
            Inhalt genannt wird, erfolgt die Urhebernennung an dieser Stelle im
            Impressum. Wir sind bestrebt, in allen Veröffentlichungen die
            Urheberrechte der verwendeten Bilder, Grafiken und Texte zu
            beachten, von uns selbst erstellte Bilder, Grafiken und Texte zu
            nutzen oder auf lizenzfreie Grafiken, Bilder und Texte
            zurückzugreifen. Die Urheberrechte für veröffentlichte, vom
            Seitenbetreiber selbst erstellte Objekte bleiben allein beim
            Seitenbetreiber der Seiten. Eine Vervielfältigung oder Verwendung
            solcher Grafiken, Tondokumente, Videosequenzen und Texte in anderen
            elektronischen oder gedruckten Publikationen ist ohne ausdrückliche
            Zustimmung des Urhebers nicht gestattet.
          </p>
          <p className="pt-4">
            Sollten Sie auf unserer Webseite Inhalte finden, deren Urheberrecht
            nicht oder nicht korrekt gekennzeichnet ist, bitten wir um einen
            Hinweis per E-Mail an{" "}
            <a href="mailto:office@mesh-web.com" className="text-blue-600">
              office@mesh-web.com
            </a>
            , damit wir die entsprechenden Urheberrechte ergänzen oder die
            Inhalte entfernen können.
          </p>
        </section>
      </div>
    </>
  );
};

export default Impressum;
