import { useState } from "react";
import MainImage from "../../public/assets/images/karrier.webp";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

// Job listings data
// const jobListings = [
//   // {
//   //   id: 1,
//   //   title: "Backend Developer",
//   //   category: "development",
//   //   skills: "Java, Spring Boot, Docker",
//   //   experience: "4 + Years",
//   //   remainingDays: 24,
//   //   text: "Entwicklung",
//   // },
//   // {
//   //   id: 2,
//   //   title: "Frontend Developer",
//   //   category: "development",
//   //   skills: "React, Next.js, Tailwind CSS",
//   //   experience: "4 + Years",
//   //   remainingDays: 4,
//   //   text: "Entwicklung",
//   // },
//   // {
//   //   id: 3,
//   //   title: "Graphic Designer",
//   //   category: "design",
//   //   skills: "Adobe Illustrator, Photoshop",
//   //   experience: "1 + Years",
//   //   remainingDays: 12,
//   //   text: "Digitales Marketing",
//   // },
//   // {
//   //   id: 4,
//   //   title: "Digital Marketing",
//   //   category: "marketing",
//   //   skills: "SEO, SEM, Google Analytics",
//   //   experience: "2 + Years",
//   //   remainingDays: 24,
//   //   text: "Digitales Marketing",
//   // },
// ];

const jobCategories = [
  { id: "all", name: "Alle offenen Stellen" },
  { id: "development", name: "Entwicklung" },
  { id: "design", name: "Design" },
  { id: "marketing", name: "Digital Marketing" },
];

const OffeneStellenPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredJobs = selectedCategory === "all";
  // ? jobListings
  // : jobListings.filter((job) => job.category === selectedCategory);

  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/karriere/" />
        <title>Karriere | Arbeiten bei Web Austria</title>
        <meta
          name="description"
          content="Spannende Karrierechancen bei Web Austria. Werden Sie Teil unseres innovativen Teams und gestalten Sie die Zukunft der digitalen Welt mit."
        />
        {/* Microformats */}
        <link rel="profile" href="https://microformats.org/profile/h-card" />
        {/* Schema.org Markup */}
        <meta
          property="og:url"
          content="https://www.web-austria.at/karriere/"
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
          content="https://www.web-austria.at/karriere/"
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
      <div className="">
        <div className="bg-white">
          {/* Hero Section */}
          <div className="py-20">
            {/* Introduction */}
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12 px-4">
                <h1 className="text-3xl md:text-4xl mb-36">
                  Wir sind immer auf der Suche nach
                  <br className="hidden md:block" />
                  neuen Talenten, die sich dem Team
                  <br className="hidden md:block" />
                  anschließen möchten – egal wo du dich
                  <br className="hidden md:block" />
                  auf der Welt befindest.
                </h1>
              </div>

              <div className="md:mb-[520px] mb-48 md:ml-0 ml-8  ">
                <Image
                  src={MainImage}
                  alt="test"
                  className="object-cover absolute w-80 md:w-[780px] lg:w-[1300px]"
                />
              </div>
            </div>

            {/* Good Work Section */}
            <div className="bg-gray-950 text-white  px-8 py-20">
              <div className="grid md:grid-cols-2 max-w-7xl justify-between md:pt-56 pt-28 container mx-auto">
                <div>
                  <p className="md:text-4xl text-2xl">
                    Auf der Suche nach <br></br> neuen Talenten, die dem{" "}
                    <br></br> Team beitreten möchten.
                  </p>
                </div>
                <div className="space-y-12">
                  <div className="mb-12">
                    <h3 className="text-2xl font-semibold mb-4">
                      Gute Arbeit.
                    </h3>
                    <p className="text-lg text-gray-300">
                      Bei Web Austria zu arbeiten bedeutet, dass einige der
                      <br></br>
                      interessantesten Unternehmen in der Technologiebranche dir
                      ihre anspruchsvollsten Probleme zur Lösung übertragen
                      werden. Es wird nicht immer einfach sein, aber
                      andererseits, wie spannend wäre das dann?
                    </p>
                  </div>

                  {/* Good Atmosphere Section */}
                  <div className="mb-12">
                    <h3 className="text-2xl font-semibold mb-4">
                      Gute Stimmung.
                    </h3>
                    <p className="text-lg text-gray-300">
                      Arbeit ist ein großer Teil des Lebens, und das Leben ist
                      ein großer Teil der Arbeit. Deshalb geben wir wirklich
                      unser Bestes, um Web Austria zu einem Ort zu machen, den
                      wir alle gerne fünf Tage die Woche besuchen.
                    </p>
                  </div>

                  {/* Good Career Section */}
                  <div>
                    <h3 className="text-2xl font-semibold mb-4">
                      Gute Karriere.
                    </h3>
                    <p className="text-lg text-gray-300">
                      Bei Web Austria geht es nicht nur darum, Marken, Websites
                      und Produkte zu entwickeln. Wir setzen uns auch nach
                      Kräften dafür ein, unseren Mitarbeitern dabei zu helfen,
                      erfolgreiche Karrieren aufzubauen. Dein berufliches
                      Wachstum ist uns wichtig. Und wir sagen das nicht nur so.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Job Section */}

          <div className="max-w-7xl mx-auto px-4 md:py-16">
            <div className="lg:flex justify-between">
              <h2 className="text-4xl font-semibold text-center mb-10">
                Offene Stellen
              </h2>
              {/* Job Category Tabs */}
              <div className="lg:flex justify-center lg:ml-0 ml-20 mb-10 space-x-4">
                {/* {jobCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center px-4 py-2 border-b-2 ${
                      selectedCategory === category.id
                        ? "border-blue-500 text-blue-800"
                        : "border-transparent text-gray-400 hover:border-gray-300"
                    }`}
                  >
                    {category.name}
                  </button>
                ))} */}
              </div>
            </div>

            <div className="text-left py-10">
              <h3 className="text-2xl font-semibold mb-4">
                Derzeit keine offenen Stellen
              </h3>
              <p className="text-lg text-gray-500">
                Momentan haben wir keine vakanten Positionen. Schau bald wieder
                vorbei!
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OffeneStellenPage;
