import { NextPage } from "next";
import Head from "next/head";
import Seo from "../components/Seo";

const Datenschutzerklarung: NextPage = () => {
  return (
    <>
      <Seo
        title="Datenschutzerklärung | Web Austria"
        description="Erfahren Sie alles über die Datenschutzrichtlinien von Web Austria. Wir legen großen Wert auf den Schutz Ihrer persönlichen Daten."
        canonical="https://www.web-austria.at/datenschutzerklarung/"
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
            Datenschutzerklärung
          </h1>
          <p className="mt-3 text-gray-700 text-lg max-w-3xl">
            Informationen zum Schutz Ihrer personenbezogenen Daten bei der Nutzung unserer Website.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-10 text-gray-800">
        {/* Intro + Responsible */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
            <p className="font-medium">
              Angaben gemäß Informationspflicht laut §5 E-Commerce Gesetz, §14 Unternehmensgesetzbuch, §63 Gewerbeordnung und Offenlegungspflicht laut §25 Mediengesetz.
            </p>
            <h2 id="verantwortlicher" className="mt-4 text-base font-semibold text-gray-900">
              Verantwortlicher für die Datenerfassung
            </h2>
            <div className="mt-2 text-gray-700 leading-relaxed">
              <p>
                Unternehmen: Zimmermanngasse 8, 1090 Wien
                <br />Telefon: +43 676 6559798
                <br />E-Mail: <span className="text-blue-700 underline">ms@mesh-web.com</span>
                <br />UID: ATU77147856
                <br />FN: 555871h
              </p>
            </div>
          </div>
          <aside className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-900">Inhaltsverzeichnis</h3>
            <nav className="mt-3 text-sm space-y-2">
              <a className="block text-blue-700 hover:text-blue-900" href="#verantwortlicher">Verantwortlicher</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#dpo">Datenschutzbeauftragter</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#protokolle">Server- und Protokolldaten</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#rechte">Ihre Rechte</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#kontakt">Kontaktformular & E-Mail</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#ssl">SSL-Verschlüsselung</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#werbe-mails">Widerspruch Werbe-E-Mails</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#dritte">Übermittlung an Dritte</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#anbieter">Informationen zu Drittanbietern</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#sicherheit">Datensicherheit</a>
              <a className="block text-blue-700 hover:text-blue-900" href="#aenderungen">Änderungen</a>
            </nav>
          </aside>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white shadow-sm p-6 md:p-8">
          <section className="mb-8" id="dpo">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Datenschutzbeauftragter</h2>
            <p className="text-gray-700 leading-relaxed">
              Unser Datenschutzbeauftragter ist erreichbar unter:
            </p>
            <p className="text-gray-700 leading-relaxed mt-2">
              Meriton Shurdhani
              <br />Zimmermanngasse 8, 1090 Wien
              <br />+43 676 655 9798
            </p>
            <p className="text-gray-700 leading-relaxed mt-4" id="protokolle">
              Um den Rahmen unserer Datenerfassung transparent zu machen, erklären wir hiermit, dass beim Zugriff auf unsere Webseite bestimmte Nutzerinformationen automatisch erfasst werden (Art. 6 Abs. 1 f) DSGVO). Dazu zählen u. a.:
            </p>
            <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
              <li>IP-Adresse des Nutzers</li>
              <li>Art, Version und Spracheinstellungen des Browsers</li>
              <li>Verwendetes Betriebssystem</li>
              <li>Zugriffsstatus (HTTP-Statuscode)</li>
              <li>Datum, Uhrzeit der Anfrage inkl. Zeitzone</li>
              <li>Inhalt der Anforderung und Referer-URL</li>
              <li>Übertragenes Datenvolumen</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-3">
              Diese Informationen werden nur solange gespeichert, wie es zur Erfüllung der genannten Zwecke erforderlich ist. Sie haben das Recht, bei einer Datenschutzbehörde Beschwerde einzulegen. Weitere Informationen finden Sie auf der Website der zuständigen Datenschutzbehörde.
            </p>
          </section>

          <section className="mb-8" id="rechte">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Ihre Rechte als Betroffener</h2>
            <p className="text-gray-700">Sie haben das Recht auf:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
              <li>Berichtigung und Löschung Ihrer Daten</li>
              <li>Datenübertragbarkeit</li>
              <li>Einschränkung der Verarbeitung</li>
              <li>Auskunft über Ihre personenbezogenen Daten</li>
              <li>Widerspruch gegen die Verarbeitung Ihrer Daten</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-3">
              Die genauen Bedingungen für die Ausübung dieser Rechte ﬁnden sich in der DSGVO und im BDSG-neu.
            </p>
          </section>

          <section className="mb-8" id="kontakt">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Kontaktformular und E-Mail-Kontakt</h2>
            <p className="text-gray-700 leading-relaxed">
              Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden die von Ihnen mitgeteilten Daten gespeichert, um Ihre Fragen zu beantworten. Die Daten aus dem Kontaktformular werden verschlüsselt übermittelt. Rechtsgrundlage ist Art. 6 Abs. 1 b) oder f) DSGVO, je nach Inhalt Ihrer Anfrage.
            </p>
          </section>

          <section className="mb-8" id="ssl">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">SSL-Verschlüsselung</h2>
            <p className="text-gray-700 leading-relaxed">
              Zum Schutz Ihrer Daten nutzen wir eine SSL-Verschlüsselung. Sie erkennen eine verschlüsselte Verbindung daran, dass die Adresszeile des Browsers von „http://“ zu „https://“ wechselt.
            </p>
          </section>

          <section className="mb-8" id="werbe-mails">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Widerspruch gegen Werbe-E-Mails</h2>
            <p className="text-gray-700 leading-relaxed">
              Wir widersprechen der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien.
            </p>
          </section>

          <section className="mb-8" id="dritte">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Übermittlung Ihrer Daten an Dritte</h2>
            <p className="text-gray-700 leading-relaxed">
              Ihre personenbezogenen Daten werden nur unter bestimmten Umständen und unter strikter Einhaltung aller Datenschutzbestimmungen an Dritte weitergegeben. Durch den Besuch unserer Website werden Daten an folgende Dienste und Plattformen übermittelt:
            </p>
            <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
              <li>Google Analytics</li>
              <li>Google Search Console</li>
              <li>Google Ads</li>
              <li>Facebook</li>
              <li>Instagram</li>
              <li>LinkedIn</li>
              <li>Twitter</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              Bei der aktiven Übermittlung Ihrer Daten (z. B. über Formulare) kann zudem eine Weitergabe an folgende Dienste erfolgen: Zoho CRM, Google Docs, Google Drive, Microsoft, Apple.
            </p>
          </section>

          <section className="mb-8" id="anbieter">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Informationen von Drittanbietern</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="font-medium">Google Analytics</p>
              <p>Verarbeitete Daten: Besuchszeitpunkte, Seitenaufrufe, Verweildauer, Absprungraten, Quellen des Verkehrs, demografische Daten (Alter, Interessen).</p>
              <p>Datenschutzerklärung: Informationen finden Sie in der Google Datenschutzerklärung.</p>

              <p className="font-medium pt-2">Google Search Console</p>
              <p>Verarbeitete Daten: Sichtbarkeit/Performance in der Google-Suche, Suchanfragen, CTR.</p>
              <p>Datenschutzerklärung: Es gilt die allgemeine Google Datenschutzerklärung.</p>

              <p className="font-medium pt-2">Google Ads</p>
              <p>Verarbeitete Daten: Interaktion mit Anzeigen (Klicks, Anzeigenleistung, Zugriffsquellen).</p>
              <p>Datenschutzerklärung: Details in der Google Datenschutzerklärung.</p>

              <p className="font-medium pt-2">Facebook, Instagram, LinkedIn</p>
              <p>Verarbeitete Daten: Interaktionen, demografische Daten, Interessen und Verhalten.</p>
              <p>Datenschutzerklärungen auf den jeweiligen Websites der Anbieter.</p>

              <p className="font-medium pt-2">Twitter</p>
              <p>Verarbeitete Daten: Interaktionen, angezeigte Inhalte, ggf. Standortdaten.</p>
              <p>Datenschutzerklärung: Siehe Twitter Datenschutzerklärung.</p>

              <p className="font-medium pt-2">Zoho CRM</p>
              <p>Verarbeitete Daten: Kontaktinformationen, Historien, Kampagneninteraktionen.</p>
              <p>Datenschutzerklärung: Siehe Zoho.</p>

              <p className="font-medium pt-2">Google Docs & Google Drive</p>
              <p>Verarbeitete Daten: Dokumentinhalte, Bearbeitungshistorie, Kommentare, Freigaben.</p>
              <p>Datenschutzerklärung: Abgedeckt durch Google.</p>

              <p className="font-medium pt-2">Microsoft</p>
              <p>Verarbeitete Daten: Nutzeridentitäten, Dokumente, Nutzungs- und Kommunikationsdaten.</p>
              <p>Datenschutzerklärung: Siehe Microsoft.</p>

              <p className="font-medium pt-2">Apple</p>
              <p>Verarbeitete Daten: Nutzeridentitäten, Gerätekonfigurationen, Nutzungsdaten (z. B. iCloud).</p>
              <p>Datenschutzerklärung: Siehe Apple.</p>
            </div>
          </section>

          <section className="mb-8" id="sicherheit">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Datensicherheit</h2>
            <p className="text-gray-700 leading-relaxed">
              Wir haben umfangreiche technische und organisatorische Maßnahmen ergriffen, um Ihre Daten vor Verlust, Zerstörung, Manipulation und unberechtigtem Zugriff zu schützen.
            </p>
          </section>

          <section id="aenderungen">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Änderungen unserer Datenschutzerklärung</h2>
            <p className="text-gray-700 leading-relaxed">
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, um sie stets aktuellen rechtlichen Anforderungen anzupassen oder um Änderungen unserer Dienste umzusetzen.
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default Datenschutzerklarung;
