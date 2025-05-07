import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import Head from "next/head";
import Project1 from "../../public/assets/images/mark-ref.png";
import Project2 from "../../public/assets/images/osteopathie-home.png";
import Project3 from "../../public/assets/images/physio-home1.png";
import Project4 from "../../public/assets/images/alushaj-home.png";
import Project5 from "../../public/assets/images/notrufe-home.png";
import Project6 from "../../public/assets/images/elektro-home.png";
import Project7 from "../../public/assets/images/vien-home.png";
import Project8 from "../../public/assets/images/pizz-home.png";
import Project9 from "../../public/assets/images/ekenaa-home.png";
import Project10 from "../../public/assets/images/ventum-home.png";
import Project11 from "../../public/assets/images/lick-home.png";
import Project12 from "../../public/assets/images/mesh-home.png";
import Project13 from "../../public/assets/images/scholl-home.png";

const categories = [
  "Alles",
  "UI/UX Design",
  "Webentwicklung",
  "Branding",
  "Online Shop",
];

const projects = [
  {
    id: 1,
    image: Project1,
    category: "UI/UX Design, Webentwicklung, Branding",
    title: "MARKU Steuerberatung",
    url: "/projects/marku",
  },
  {
    id: 2,
    image: Project10,
    category: "UI/UX Design, Webentwicklung",
    title: "Ventum Consulting",
    url: "/projects/ventum",
  },
  {
    id: 3,
    image: Project2,
    category: "UI/UX Design",
    title: "Osteopathie Wien",
    url: "/projects/osteopathie",
  },
  {
    id: 4,
    image: Project3,
    category: "UI/UX Design",
    title: "Physio in Motion",
    url: "/projects/physio",
  },
  {
    id: 5,
    image: Project4,
    category: "UI/UX Design, Webentwicklung",
    title: "Alushaj Sanierungen & Installationen",
    url: "/projects/alushaj",
  },
  {
    id: 6,
    image: Project5,
    category: "UI/UX Design",
    title: "Notruf Niederösterreich",
    url: "/projects/notrufe",
  },
  {
    id: 7,
    image: Project6,
    category: "UI/UX Design, Webentwicklung",
    title: "Elektro Kohlbacher",
    url: "/projects/elektro",
  },
  {
    id: 8,
    image: Project7,
    category: "UI/UX Design, Webentwicklung, Branding",
    title: "Vienna local guide",
    url: "/projects/vienna",
  },
  {
    id: 9,
    image: Project8,
    category: "UI/UX Design, Webentwicklung",
    title: "Pizzaboy",
    url: "/projects/pizzaboy",
  },
  {
    id: 10,
    image: Project9,
    category: "UI/UX Design, Webentwicklung, Online Shop",
    title: "Ekena.de",
    url: "/projects/ekena",
  },
  {
    id: 11,
    image: Project11,
    category: "UI/UX Design",
    title: "Elisabeth Lick",
    url: "/projects/lick",
  },
  {
    id: 12,
    image: Project12,
    category: "UI/UX Design, Webentwicklung, Branding",
    title: "Mesh Web",
    url: "/projects/mesh-web",
  },
  {
    id: 13,
    image: Project13,
    category: "UI/UX Design, Webentwicklung",
    title: "Scholl Stahlbau",
    url: "/projects/scholl",
  },
];

export default function ProjectSection() {
  const [selectedCategory, setSelectedCategory] = useState("Alles");

  useEffect(() => {
    AOS.init({ duration: 500, once: true });
  }, []);

  const filtered =
    selectedCategory === "Alles"
      ? projects
      : projects.filter((p) =>
          p.category.split(", ").includes(selectedCategory)
        );

  const heightClasses = [
    "h-[320px] w-[320px] md:h-[580px] md:w-[580px]",
    "h-[360px] w-[320px] md:h-[720px] md:w-[580px]",
    "h-[360px] w-[360px] md:h-[600px] md:w-[1140px]",
    "h-[320px] w-[320px] md:h-[580px] md:w-[580px]",
    "h-[360px] w-[320px] md:h-[720px] md:w-[580px]",
    "h-[360px] w-[360px] md:h-[600px] md:w-[1140px]",
    "h-[320px] w-[320px] md:h-[580px] md:w-[580px]",
    "h-[360px] w-[320px] md:h-[720px] md:w-[580px]",
    "h-[360px] w-[360px] md:h-[600px] md:w-[1180px] md:justify-self-end",
    "h-[320px] w-[320px] md:h-[580px] md:w-[580px]",
    "h-[360px] w-[320px] md:h-[720px] md:w-[580px]",
    "h-[360px] w-[360px] md:h-[600px] md:w-[1140px]",
    "h-[320px] w-[320px] md:h-[580px] md:w-[580px]",
  ];

  return (
    <>
      <Head>
        <link rel="canonical" href="https://www.web-austria.at/projects/" />
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <title>Projekt | Web Austria – Sprechen Sie mit uns</title>
        <meta
          name="description"
          content="Nehmen Sie Projekt mit uns auf. Wir sind für Sie da und beantworten gerne Ihre Fragen zu unseren Dienstleistungen und Angeboten."
        />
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
        />
        <meta property="og:url" content="https://www.web-austria.at/kontakt/" />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <h1 className="text-3xl md:text-5xl font-medium mb-10">
            Referenz-Projekte
          </h1>

          {/* category tabs */}
          <div className="flex flex-wrap gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={
                  selectedCategory === cat
                    ? "pb-1 border-b-2 border-[#0C2CE8] text-[#0C2CE8]"
                    : "text-[#777] hover:text-[#0C2CE8]"
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((project, i) => {
              const spanClass = (i + 1) % 3 === 0 ? "md:col-span-2" : "";
              const heightClass = heightClasses[i] || "h-[580px]";

              return (
                <Link
                  href={project.url}
                  key={project.id}
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                  className={`
                    group block transition-transform transform hover:scale-105 rounded-lg overflow-hidden
                    ${spanClass}
                  `}
                >
                  <div className={`w-full ${heightClass} bg-gray-100 relative`}>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      style={{ objectFit: "cover" }}
                      className="group-hover:opacity-90 transition"
                    />
                  </div>

                  <div className="p-6 flex items-center space-x-4">
                    <div>
                      <p className="text-[#777] text-sm font-medium">
                        {project.category}
                      </p>
                      <h3 className="text-xl font-normal">{project.title}</h3>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
