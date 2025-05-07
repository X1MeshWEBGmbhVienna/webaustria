// pages/404.tsx
import Head from "next/head";
import Image from "next/image";
import image404 from "../../public/assets/images/404error.png";

const Custom404 = () => {
  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/404/" />
        <title>404 - Webdesign Wien</title>
        <meta name="description" content="404: This page could not be found" />
        {/* Microformats */}
        <link rel="profile" href="https://microformats.org/profile/h-card" />
        {/* Schema.org Markup */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Web Agentur in Österreich",
            url: "https://www.web-austria.at/",
            logo: "https://www.web-austria.at/_next/image/?url=%2F_next%2Fstatic%2Fmedia%2FWeb-austria-logo.4f66a90c.webp&w=256&q=75", // Next.js image URL
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+43 676 655 9798",
              contactType: "Customer Service",
              areaServed: "AT",
              availableLanguage: "German",
              email: "info@web-austria.at", // Optional but recommended
            },
            sameAs: [
              "https://www.facebook.com/x1meshweb",
              "https://www.twitter.com/yourpage",
              "https://www.instagram.com/x1meshweb/?igsh=bW43NGppMzlnYWFy",
            ],
            address: {
              "@type": "PostalAddress",
              addressLocality: "Wien", // Add your city
              addressCountry: "AT", // Ensure country is included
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
        <meta property="og:url" content="https://www.web-austria.at/" />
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
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="flex items-center justify-center min-h-screen bg-white">
        <Image
          src={image404}
          alt="404 - Page Not Found"
          className="w-full max-w-[90%] sm:max-w-[700px] md:max-w-[900px] lg:max-w-[1100px] mx-auto"
        />
      </div>
    </>
  );
};

export default Custom404;
