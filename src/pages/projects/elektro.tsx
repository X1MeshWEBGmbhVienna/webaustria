// pages/projects/[slug].jsx
import React from "react";
import Image from "next/image";
import Head from "next/head";
import { useRouter } from "next/router";
import HeroImg from "../../../public/assets/images/ele-1.png";
import Section1Img from "../../../public/assets/images/e-1.png";
import Section2Img from "../../../public/assets/images/e-2.png";
import Section3Img from "../../../public/assets/images/e-3.png";
import Section4Img from "../../../public/assets/images/e-4.png";
import Section6Img from "../../../public/assets/images/e-5.png";

const mockProject = {
  title: "Metag – Webauftritt für Bauunternehmen",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "lösung", title: "Unsere Lösung", image: Section2Img },
    { id: "ergebnis", title: "Das Ergebnis", image: Section3Img },
    { id: "ergebniss", title: "Ergebnis Teil 2", image: Section4Img },
    { id: "ergebnisss", title: "Ergebnis Teil 3", image: Section6Img },
  ],
};

export default function ProjectPage() {
  const router = useRouter();
  const project = mockProject;

  return (
    <>
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>Elektro Kohlbacher | Unsere Projekte</title>
        <meta name="description" content={`Case Study: ${project.title}`} />
      </Head>

      <article className="bg-white">
        {/* Page title */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm text-[#19232D] tracking-wider">
                UI/UX Design, Webentwicklung
              </p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                Elektro Kohlbacher
              </h1>
              <p className="text-sm md:text-base text-[#353546] ">
                Klarer Auftritt für verlässliche Technik.<br></br>Für den
                Elektrotechnikbetrieb Elektro Kohlbacher entwickelten wir eine
                moderne Website, die Übersichtlichkeit und Funktionalität in den
                <br></br>
                Mittelpunkt stellt. Die Umsetzung legt besonderen Wert auf eine
                intuitive Navigation, mobile Optimierung und eine strukturierte
                Darstellung<br></br> der Leistungen – abgestimmt auf die
                Bedürfnisse eines handwerksnahen Unternehmens mit regionalem
                Fokus.
              </p>
              <a
                target="_blank"
                href="https://elektro-kohlbacher.at/"
                className="inline-block text-[#0C2CE8] hover:underline underline"
              >
                Zur Webseite
              </a>
            </div>
          </div>
        </section>

        {/* Hero banner */}
        <div className="w-full h-[300px] sm:h-[400px] md:h-[900px] relative mb-3">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            style={{ objectFit: "cover" }}
            placeholder="empty"
            quality={100}
            unoptimized
          />
        </div>

        {/* Project sections */}
        {project.sections.map((sec) => (
          <section
            key={sec.id}
            className="
            bg-[#ECEDF0]
            border-t-[4px] border-l-[24px] border-r-[24px] border-white
            pt-[60px] md:pt-[60px]
            px-4 md:px-[60px]
            mb-6
          "
          >
            <div className="flex justify-center">
              <div className="w-full max-w-[1460px]">
                <Image
                  src={sec.image}
                  alt={sec.title}
                  width={sec.image.width}
                  height={sec.image.height}
                  className="w-full h-auto"
                  placeholder="empty"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </section>
        ))}
      </article>
    </>
  );
}
