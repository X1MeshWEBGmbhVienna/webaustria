import Head from "next/head";
import Link from "next/link";

const ThankYouPage = () => {
  <Head>
    <link rel="icon" href="../assets/images/svgweb.svg" />
    <title>Thank You | Web Austria</title>
    <link rel="canonical" href="https://www.web-austria.at/thank-you/" />
    <meta
      name="description"
      content="Erhöhe die Sichtbarkeit deiner Marke mit einer professionellen SEO-Agentur in Wien. Wir bieten maßgeschneiderte SEO-Lösungen, um deine Website zu optimieren, mehr Leads zu generieren und deinen Umsatz zu steigern – basierend auf einer fundierten Analyse von Zielgruppe und Wettbewerb."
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
    <meta property="og:url" content="https://www.web-austria.at/thank-you/" />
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
  </Head>;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-10">
      <h1 className="text-3xl font-bold">Vielen Dank für Ihre Nachricht!</h1>
      <p className="mt-4 text-lg">
        Wir werden uns so schnell wie möglich bei Ihnen melden.
      </p>

      {/* Button to return to the website */}
      <Link href="/">
        <p className="mt-6 bg-black text-white font-semibold py-3 px-8 rounded-sm shadow-lg border border-black hover:bg-white hover:text-black transition duration-300 ease-in-out">
          Weiter auf der Website
        </p>
      </Link>
    </div>
  );
};

export default ThankYouPage;
