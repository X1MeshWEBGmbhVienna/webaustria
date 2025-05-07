import { NextPage } from "next";
import Head from "next/head";

const Datenschutzerklarung: NextPage = () => {
  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link
          rel="canonical"
          href="https://www.web-austria.at/datenschutzerklarung/"
        />
        <title>Datenschutzerklärung | Web Austria</title>
        <meta
          name="description"
          content="Erfahren Sie alles über die Datenschutzrichtlinien von Web Austria. Wir legen großen Wert auf den Schutz Ihrer persönlichen Daten."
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
          content="https://www.web-austria.at/datenschutzerklarung/"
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
        <h1 className=" text-2xl font-bold mb-6">
          Datenschutzerklärung der Web Austria GmbH
        </h1>

        <section className="mb-6">
          <p className=" font-medium pb-4">
            Angaben gemäß Informationspﬂicht laut §5 E-Commerce Gesetz, §14
            Unternehmensgesetzbuch, §63 Gewerbeordnung und<br></br>{" "}
            Offenlegungspﬂicht laut §25 Mediengesetz.
          </p>
          <p className="underline text-lg pb-4">
            Verantwortlicher für die Datenerfassung auf dieser Webseite ist:
          </p>
          <p>
            Unternehmen: Zimmermanngasse 8, 1090 Wien <br />
            Telefon: +43 676 6559798 <br />
            E-Mail:
            <span className="text-blue-500 underline">
              ms@mesh-web.com
            </span>{" "}
            <br />
            UID: ATU77147856 <br />
            FN: 555871h
          </p>
        </section>

        <section className="mb-6">
          <p className="pb-4">
            Unser Datenschutzbeauftragter ist erreichbar unter:
          </p>
          <p className="text-lg">Datenschutzbeauftragter:</p>
          <p className="pb-4">
            Meriton Shurdhani <br />
            Zimmermanngasse 8, 1090 Wien <br />
            +43 676 655 9798
          </p>
          <p className="">
            Um den Rahmen unserer Datenerfassung transparent zu machen, erklären
            wir hiermit, dass beim Zugriff auf unsere Webseite bestimmte
            Nutzerinformationen automatisch erfasst werden. Diese Erfassung
            dient dem Zweck, Ihnen die Nutzung unserer Webseite zu ermöglichen
            und um eine durchgängige Sicherheit und Performance der Seite zu
            gewährleisten. Gemäß Art. 6 Abs. 1 f) DSGVO ist diese Verarbeitung
            von personenbezogenen Daten legitimiert. Im Rahmen Ihres Besuchs
            werden speziﬁsche Daten erhoben, wie:
          </p>
        </section>

        <section>
          <ul className="list-disc ml-10 mb-4 space-y-2">
            <li>Die IP-Adresse des Nutzers</li>
            <li>Art, Version und Spracheinstellungen des Browsers</li>
            <li>Das verwendete Betriebssystem und seine Oberﬂäche</li>
            <li>Der Zugriffsstatus, dargestellt durch den HTTP-Statuscode</li>
            <li>Datum, Uhrzeit der Anfrage und die dazugehörige Zeitzone</li>
            <li>
              Der Inhalt der Anforderung sowie die Ursprungsseite dieser
              Anforderung
            </li>
            <li>Das Datenvolumen, das übertragen wurde</li>
          </ul>
          <p>
            Diese Informationen werden nur solange vorgehalten, wie sie zur
            Erfüllung der<br></br> genannten Zwecke notwendig sind. Zusätzlich
            möchten wir Sie informieren, dass Sie das Recht haben, bei einer
            Datenschutzbehörde Beschwerde einzulegen, sollten Sie Bedenken
            hinsichtlich der Verarbeitung Ihrer Daten haben. Für weitere
            Informationen zu den Datenschutzbeauftragten und deren
            Kontaktaufnahme besuchen Sie bitte den folgenden Link: [Link zur
            Datenschutzbehörde].
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-medium mt-4">
            Ihre Rechte als Betroffener
          </h2>
          <p className="mb-4 mt-4">Sie haben das Recht auf:</p>
          <ul className="list-disc ml-10 space-y-2">
            <li>Berichtigung und Löschung Ihrer Daten</li>
            <li>Datenübertragbarkeit</li>
            <li>Einschränkung der Verarbeitung</li>
            <li>Auskunft über Ihre personenbezogenen Daten</li>
            <li>Widerspruch gegen die Verarbeitung Ihrer Daten</li>
          </ul>
          <p className="pt-4">
            Die genauen Bedingungen für die Ausübung dieser Rechte ﬁnden sich in
            der DSGVO und im BDSG-neu.
          </p>
        </section>

        <section className="mb-6">
          <h3 className="text-2xl font-medium pb-4">
            Kontaktformular und E-Mail-Kontakt
          </h3>
          <p className="pb-3">
            Wenn Sie uns über das Kontaktformular auf unserer Webseite Anfragen
            zukommen lassen, werden die von Ihnen mitgeteilten Daten
            gespeichert, um Ihre Fragen zu beantworten. Die Daten aus dem
            Kontaktformular werden verschlüsselt übermittelt.
          </p>
          <p>
            Rechtsgrundlage für die Verarbeitung dieser Daten ist Art. 6 Abs. 1
            b) oder f) DSGVO, je nach Inhalt Ihrer Anfrage.
          </p>
        </section>

        <section className="mb-6">
          <h2 className=" text-2xl font-medium pb-4">SSL-Verschlüsselung</h2>
          <p>
            Zum Schutz Ihrer Daten nutzen wir auf unserer Webseite eine
            SSL-Verschlüsselung. Sie erkennen eine verschlüsselte Verbindung
            daran, dass die Adresszeile des Browsers von „http://“ zu „https://“
            wechselt.{" "}
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-medium pb-4">
            Widerspruch gegen Werbe-E-Mails
          </h2>
          <p>
            Wir widersprechen der Nutzung von im Rahmen der Impressumspﬂicht
            veröffentlichten Kontaktdaten zur Übersendung von nicht ausdrücklich
            angeforderter Werbung und Informationsmaterialien.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-medium pb-4">
            Übermittlung Ihrer Daten an Dritte
          </h2>
          <p className="mb-4">
            Ihre personenbezogenen Daten werden nur unter bestimmten Umständen
            und unter strikter Einhaltung aller Datenschutzbestimmungen an
            Dritte weitergegeben. Im Einzelnen handelt es sich um folgende Fälle
            und Empfänger:
          </p>
          <p className="mb-6">
            Durch den Besuch unserer Website werden Daten an folgende Dienste
            und Plattformen übermittelt:
          </p>
          <ul className="list-disc ml-10 space-y-6 mb-4">
            <li>Google Analytics</li>
            <li>Google Search Console</li>
            <li>Google Ads</li>
            <li>Facebook</li>
            <li>Instagram</li>
            <li>LinkedIn</li>
            <li>Twitter</li>
          </ul>

          <p className="mt-6">
            Bei der Zusendung Ihrer Daten, beispielsweise durch Ausfüllen eines
            Kontaktformulars oder einer Anmeldung, erfolgt eine Weitergabe Ihrer
            Informationen an folgende Dienste zur weiteren Verarbeitung und
            Speicherung:
          </p>
          <ul className="list-disc ml-10 space-y-6 mt-4">
            <li>Zoho CRM</li>
            <li>Google Docs</li>
            <li>Google Ads</li>
            <li>Google Drive</li>
            <li>Microsoft</li>
            <li>Apple</li>
          </ul>
          <p className="mt-4">
            Wir gewährleisten, dass diese Übermittlungen im Einklang mit den
            geltenden <br></br> Datenschutzgesetzen erfolgen und setzen uns
            dafür ein, die Sicherheit Ihrer Daten zu jeder Zeit zu schützen.
          </p>
        </section>
        <section className="mb-6">
          <h2 className="text-2xl font-medium pb-4">
            Information von dritten Anbietern
          </h2>
          <p className="pb-4">Google Analytics</p>
          <p className="pb-4">
            Verarbeitete Daten: Besuchszeitpunkte, Seitenaufrufe, Verweildauer,
            Absprungraten, die Quellen des Verkehrs und demograﬁsche Daten wie
            Alter und Interessen der Nutzer.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Google hat eine umfassende
            Datenschutzerklärung, die<br></br> beschreibt, wie Daten gesammelt
            und verwendet werden. Suchen Sie nach “Google Datenschutzerklärung”
            für die neuesten Informationen.
          </p>
          <p className="pb-4 pt-4">Google Search Console</p>
          <p className="pb-4">
            Verarbeitete Daten: Informationen über die Sichtbarkeit und
            Performance der Website in der Google-Suche, einschließlich
            Suchanfragen, die zu einer Website führten, und die
            Click-Through-Rate (CTR) für bestimmte Keywords.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Da dies ein Google-Service ist, gilt auch hier
            die allgemeine Google Datenschutzerklärung.
          </p>
          <p className="pb-4 pt-4">Google Ads </p>
          <p className="pb-4">
            Verarbeitete Daten: Daten über die Interaktionen der Nutzer mit
            Werbeanzeigen, wie Klicks auf Anzeigen, Anzeigenleistung und
            Informationen darüber, wie Nutzer auf die Website gekommen sind.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Google bietet detaillierte Informationen zur
            Datennutzung in Verbindung mit Google Ads in seiner
            Datenschutzerklärung
          </p>
          <p className="pb-4 pt-4">Facebook, Instagram, und LinkedIn</p>
          <p className="pb-4">
            Verarbeitete Daten: Informationen über Interaktionen mit
            Werbeanzeigen oder Beiträgen, demograﬁsche Daten, Interessen und
            Verhalten der Nutzer auf diesen Plattformen.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Alle diese Plattformen bieten ausführliche
            <br></br>
            Datenschutzerklärungen auf ihren Websites an, die erklären, wie sie
            Daten sammeln
          </p>
          <p className="pb-4">
            und verwenden (suchen Sie nach “Facebook Datenschutzerklärung”,
            “Instagram Datenschutzerklärung”, “LinkedIn Datenschutzerklärung”).
          </p>
          <p className="pb-4 pt-4">Twitter</p>
          <p className="pb-4">
            Verarbeitete Daten: Interaktionen mit Tweets, Anzeigen, die
            angezeigten Inhalte und möglicherweise Standortdaten, um die
            Nutzungserfahrung zu personalisieren.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Twitter bietet eine Datenschutzerklärung, die
            Einzelheiten darüber enthält, wie Nutzerdaten gesammelt, verwendet
            und geteilt werden
          </p>
          <p className="pb-4 pt-4">Zoho CRM</p>
          <p className="pb-4">
            Verarbeitete Daten: Kundenmanagementdaten, einschließlich
            Kontaktinformationen, Kommunikationshistorie, Kaufhistorie und
            Interaktionen mit Marketingkampagnen.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Zoho hat eine Datenschutzerklärung, die
            speziﬁsch für ihre Produkte gilt und die Verarbeitung
            personenbezogener Daten beschreibt.
          </p>
          <p className="pb-4 pt-4">Google Docs & Google Drive </p>
          <p className="pb-4">
            Verarbeitete Daten: Dokumentinhalte, Bearbeitungshistorie,
            Kommentare und Freigabeeinstellungen für Dokumente und Dateien, die
            auf Google Drive gespeichert sind.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Die Google Datenschutzerklärung deckt auch
            diese Dienste ab.
          </p>
          <p className="pb-4 pt-4">Microsoft</p>
          <p className="pb-4">
            Verarbeitete Daten: Je nach genutztem Service (z.B. Oﬃce 365) können
            Daten wie Nutzeridentitäten, Dokumentinhalte, Nutzungsdaten und
            Kommunikationsdaten verarbeitet werden.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Microsoft bietet detaillierte
            Datenschutzrichtlinien für seine verschiedenen Dienste an.
          </p>
          <p className="pb-4 pt-4">Apple </p>
          <p className="pb-4">
            Verarbeitete Daten: Informationen zu Nutzeridentitäten,
            Gerätekonﬁgurationen, sowie Nutzungsinformationen von Diensten wie
            iCloud.
          </p>
          <p className="pb-4">
            Datenschutzerklärung: Apple veröffentlicht Datenschutzrichtlinien,
            die die Sammlung und Nutzung personenbezogener Daten durch ihre
            Produkte und Dienstleistungen abdecken.
          </p>
          <h3 className="font-medium text-2xl mt-4 mb-4">Datensicherheit</h3>
          <p>
            Wir haben umfangreiche technische und organisatorische Maßnahmen
            ergriffen, um Ihre Daten vor Verlust, Zerstörung, Manipulation und
            unberechtigtem Zugriff zu schützen.
          </p>
          <h3 className="font-medium text-2xl mt-4 mb-4">
            Änderungen unserer Datenschutzerklärung
          </h3>
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung anzupassen, um sie
            stets aktuellen rechtlichen Anforderungen anzupassen oder um
            Änderungen unserer Dienste in der Datenschutzerklärung umzusetzen.
          </p>
        </section>
      </div>
    </>
  );
};

export default Datenschutzerklarung;
