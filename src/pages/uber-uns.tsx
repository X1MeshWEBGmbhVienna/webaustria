import type { GetServerSideProps, NextPage } from "next";
import Image from "next/image";

import About4 from "../../public/assets/images/home-12.png";
import AboutHero from "../../public/assets/images/uber-uns-hero.webp";
import meriton from "../../public/assets/images/meriton1.png";

import Head from "next/head";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
const AboutUs: NextPage<{ latestPosts: any[] }> = ({ latestPosts }) => {
  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/uber-uns/" />
        <title>Über uns | Web Austria</title>
        <meta
          name="description"
          content="Web Austria, Ihre Webdesign-Agentur in Wien für maßgeschneiderte Websites und SEO. Von der Planung bis zur Wartung alles perfekt auf Sie abgestimmt."
        />
        {/* Microformats */}
        <link rel="profile" href="https://microformats.org/profile/h-card" />
        {/* Schema.org Markup */}
        <meta
          property="og:url"
          content="https://www.web-austria.at/uber-uns/"
        />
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
          content="https://www.web-austria.at/uber-uns/"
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
      <section>
        <div className="lg:container lg:px-0 lg:gap-x-20 items-center flex flex-col lg:flex-row justify-between">
          <div className="lg:w-6/12">
            <Image src={AboutHero} alt="Uber uns " />
          </div>
          <div className="lg:w-6/12 px-4 lg:px-0 py-10 lg:py-0">
            <p className="text-sm text-violet-500 pb-2">WIR SIND WEB AUSTRIA</p>
            <h1 className="md:text-4xl text-2xl pb-4">
              Eine professionelle Webdesign-Agentur in Wien
            </h1>
            <p className="text-sm lg:text-base text-gray-600 pb-8">
              Wir sind Web Austria – Ihre Webdesign-Agentur in Wien. Mit über 10
              Jahren Erfahrung realisieren wir maßgeschneiderte Websites,
              leistungsstarke Webanwendungen, und effiziente Onlineshops für
              B2B- und B2C-Unternehmen.
            </p>
            <a
              href="https://calendly.com/meshweb/telefonat-webaustria"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-[#2E2E2E] flex text-white py-3 text-sm lg:text-base px-6 rounded-sm transition duration-300">
                Reden wir miteinander{" "}
                <FaArrowRight className="text-white ml-4 mt-1" />
              </button>
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="container flex flex-col justify-center text-center md:py-28 py-10">
          <p className="text-sm text-violet-500 pb-2">WIR SIND WEB AUSTRIA</p>
          <h2 className="text-black md:text-3xl text-2xl pb-4">
            Lösungskompetenz mit Impact
          </h2>
          <p className=" text-sm lg:text-base md:w-8/12 w-full  mx-auto pb-10 text-gray-600">
            Wir kombinieren Strategie, User Experience Design und innovative
            Technologien, um erfolgreiche Ergebnisse in Webdesign, Apps und
            digitalen Projekten zu schaffen. In der dynamischen digitalen Welt
            sind wir Ihr verlässlicher Partner.
          </p>
          <Image src={About4} alt="Click Video" className="mx-auto w-full" />
        </div>
      </section>

      <section className="md:py-28 py-10">
        <div className="container flex md:flex-row justify-center flex-col md:gap-x-20">
          <div className="md:w-6/12">
            <p className="text-sm text-violet-500 pb-2">WIR SIND WEB AUSTRIA</p>
            <h2 className="text-black md:text-4xl text-2xl  md:pb-2 pb-8">
              Darum sind wir die richtige Webdesign-Agentur für Sie
            </h2>
          </div>
          <div className=" flex flex-col md:w-6/12 md:gap-y-16 gap-y-8">
            <div>
              <p className="text-sm font-medium text-black">01</p>
              <h3 className="text-lg lg:text-xl font-normal pt-3 pb-5">
                Erfahrung und Spezialisierung
              </h3>
              <p className="text-sm font-normal text-black ">
                Als Webdesign-Agentur verfügen wir über mehr als 10 Jahre
                Erfahrung in der Entwicklung von Websites, Webanwendungen, und
                Onlineshops für B2B- und B2C-Unternehmen. Diese Expertise zeigt
                sich in jedem unserer Projekte.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-black">02</p>
              <h3 className="text-lg lg:text-xl font-normal pt-3 pb-5">
                Integrität und Verlässlichkeit
              </h3>
              <p className="text-sm font-normal text-black ">
                Wir legen großen Wert auf eine offene und transparente
                Kommunikation auf Augenhöhe. Wir hören aufmerksam zu, teilen
                unsere Einschätzungen ehrlich mit und verzichten bewusst auf
                unrealistische Versprechungen. Unsere Beratung zeichnet sich
                durch fachliche Kompetenz und eine konsequente
                Lösungsorientierung aus.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-black">03</p>
              <h3 className="text-lg lg:text-xl font-normal pt-3 pb-5">
                Qualitative Lösungen
              </h3>
              <p className="text-sm font-normal text-black ">
                Unsere Produkte vereinen höchste Design- und
                Entwicklungsstandards. Der Nutzer steht im Mittelpunkt, wobei
                Wirtschaftlichkeit und Nachhaltigkeit gleichermaßen
                berücksichtigt werden. In allem, was wir tun, legen wir größten
                Wert auf Qualität und die Erreichung definierter Ziele.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F9FF] md:py-28 py-10">
        <div className="container flex md:flex-row flex-col md:gap-x-28 items-center">
          <div className="">
            <div className="relative  mt-4 lg:mt-0">
              <Image src={meriton} alt="Meriton" className=" shadow-lg" />

              <div className="absolute bottom-0 w-full h-1/5 bg-black/50 backdrop-blur-sm rounded-b-lg flex items-center justify-start pl-4">
                <div className="text-left text-white">
                  <p className="text-lg font-normal">Meriton Shurdhani</p>
                  <p className="text-sm">CEO & Founder / Web Austria</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-8/12">
            <p className="font-light md:text-3xl text-lg pt-8 text-[#111111] md:leading-[48px]">
              <span className="text-sm text-violet-600 uppercase mr-2">
                Unsere Mission
              </span>
              ist es, Unternehmen eine vollumfängliche digitale Lösung aus einer
              Hand zu bieten. Wir kümmern uns um alle Aspekte der digitalen
              Transformation – von der Erneuerung der Online-Präsenz bis zur
              Digitalisierung und Automatisierung interner Prozesse.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto py-10 md:py-28 md:px-0 px-4">
          <div className="flex justify-between items-center">
            <p className="text-sm uppercase text-blue-600 mb-2">NEUIGKEITEN</p>
            {/* 'See All' Button for Desktop */}
            <div className="hidden md:block">
              <Link href="/blog" passHref>
                <button className="underline decoration-2 underline-offset-4 hover:underline px-3 py-2">
                  Alle anzeigen
                </button>
              </Link>
            </div>
          </div>
          <p className="md:text-3xl text-xl font-normal lg:mb-10 whitespace-nowrap">
            Verwandte Einblicke & Ressourcen
          </p>
          {latestPosts.length === 0 ? (
            <p className="text-gray-500">Keine Beiträge verfügbar.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-8">
              {latestPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${generateSlug(post.title)}`}
                  passHref
                >
                  <div className="bg-white  md:py-0 py-4 transition-shadow duration-300 ease-in-out cursor-pointer">
                    <Image
                      src={`https://backend.web-austria.at${post.image}`}
                      alt={post.title}
                      className="mb-5"
                      width={600}
                      height={500}
                    />
                    <div className="text-sm text-gray-500 mb-2 space-y-2 md:space-y-0 space-x-2">
                      <button className="border border-gray-500 rounded-full px-5 py-3 md:px-4 md:py-2">
                        {new Date(post.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </button>
                      <button className="border border-blue-500 rounded-full px-5 py-3 md:px-4 md:py-2">
                        {post.category || "Allgemein"}
                      </button>
                    </div>
                    <p className="md:text-2xl text-lg font-normal mb-3">
                      {post.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {/* 'See All' Button for Mobile */}
          <div className="flex justify-center md:hidden mt-4">
            <Link href="/blog" passHref>
              <button className="underline decoration-2 underline-offset-4 hover:underline text-lg px-5 py-3">
                Alle anzeigen
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
const generateSlug = (title: any) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
};

interface BlogPost {
  id: number;
  title: string;
  date: string;
  content: string;
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const response = await fetch(`https://backend.web-austria.at/api/blogs`);
    if (!response.ok) {
      throw new Error(`Failed to fetch blogs: ${response.status}`);
    }
    const latestPostsData: BlogPost[] = await response.json();

    const latestPosts = latestPostsData
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 2);

    return {
      props: {
        latestPosts,
      },
    };
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return {
      props: {
        latestPosts: [], // Fallback: No blogs available
      },
    };
  }
};
export default AboutUs;
