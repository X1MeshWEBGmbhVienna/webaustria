// pages/projects/[slug].jsx
import React from "react";
import Image from "next/image";
import Head from "next/head";
import { useRouter } from "next/router";
import HeroImg from "../../../public/assets/images/Section 1.png";
import Section1Img from "../../../public/assets/images/ma-1.png";
import Section2Img from "../../../public/assets/images/ma-2.png";
import Section3Img from "../../../public/assets/images/ma-3.png";
import Section4Img from "../../../public/assets/images/ma-4.png";
import Section6Img from "../../../public/assets/images/ma-5.png";
import Section7Img from "../../../public/assets/images/section-star.png";
import Section8Img from "../../../public/assets/images/section-star1.png";
import Section9Img from "../../../public/assets/images/home-10.png";
import Section10Img from "../../../public/assets/images/home-9.png";
import Section11Img from "../../../public/assets/images/home-8.png";

const mockProject = {
  title: "Metag – Webauftritt für Bauunternehmen",
  heroImage: HeroImg,
  sections: [
    { id: "challenge", title: "Die Herausforderung", image: Section1Img },
    { id: "lösung", title: "Unsere Lösung", image: Section2Img },
    { id: "ergebnis", title: "Das Ergebnis", image: Section3Img },
    { id: "ergebniss", title: "Ergebnis Teil 2", image: Section4Img },
    { id: "ergebnisss", title: "Ergebnis Teil 3", image: Section6Img },
    { id: "ergebnisss2", title: "Ergebnis Teil 4", image: Section7Img },
    { id: "ergebnisss3", title: "Ergebnis Teil 5", image: Section8Img },
    { id: "ergebnisss4", title: "Ergebnis Teil 6", image: Section9Img },
    { id: "ergebnisss5", title: "Ergebnis Teil 7", image: Section10Img },
    { id: "ergebnisss6", title: "Ergebnis Teil 8", image: Section11Img },
  ],
};

export default function ProjectPage() {
  const router = useRouter();
  const project = mockProject;
  return (
    <>
      <Head>
        <link rel="icon" href="../../assets/images/svgweb.svg" />
        <title>MARKU Steuerberatung | Unsere Projekte</title>
        <meta name="description" content={`Case Study: ${project.title}`} />
      </Head>

      <article className="bg-white">
        {/* Page title */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm text-[#19232D] tracking-wider">
                UI/UX Design, Webentwicklung, Branding
              </p>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                MARKU Steuerberatung
              </h1>
              <p className="text-sm md:text-base text-[#353546] ">
                Ein eleganter und moderner Webauftritt für eine Steuerberatung
                in Wien.
                <br />
                Für MARKU Steuerberatung entwickelten wir eine Website, die
                Expertise, Seriosität und Stil vereint. Klare Inhalte, modernes
                Design und eine
                <br />
                intuitive Struktur machen den neuen Auftritt zu einem starken
                digitalen Aushängeschild.
              </p>
              <a
                target="_blank"
                href="https://www.marku-steuerberatung.wien/"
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

        <section
          className="  bg-white
              border-t-[4px] border-l-[24px] border-r-[24px] border-white
              pt-[60px] md:pt-[60px]
              px-4 md:px-[110px]
              mb-6"
        >
          <div className="max-w-7xl mx-auto space-y-10 px-4 pb-[60px] text-left">
            <h2 className="text-3xl font-medium mb-6">Kundenstimme</h2>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="139"
              height="24"
              viewBox="0 0 139 24"
              fill="none"
            >
              <path
                d="M38.2834 3.23242H43.2826L48.8798 19.1125H48.9357L54.3895 3.23242H59.3329V23.5164H55.9522V7.86473H55.8963L50.2724 23.5164H47.3462L41.7223 7.86473H41.6664V23.5164H38.2858V3.23242H38.2834Z"
                fill="black"
              />
              <path
                d="M69.0204 3.23242H72.7996L80.6108 23.5164H76.8049L74.9019 18.1477H66.8063L64.9033 23.5164H61.2383L69.0228 3.23242H69.0204ZM67.7687 15.4475H73.9613L70.9209 6.72731H70.8359L67.7687 15.4475Z"
                fill="black"
              />
              <path
                d="M82.543 3.2324H92.2305C94.464 3.2324 96.141 3.71605 97.259 4.68091C98.3769 5.64577 98.9359 6.99219 98.9359 8.71533C98.9359 9.68019 98.795 10.4822 98.5106 11.1165C98.2263 11.7509 97.8957 12.2613 97.5166 12.6501C97.1374 13.039 96.7632 13.3185 96.3937 13.4886C96.0243 13.6587 95.7546 13.773 95.5844 13.8289V13.8848C95.8858 13.9236 96.2139 14.0184 96.5639 14.1691C96.9139 14.3222 97.2419 14.5628 97.5433 14.8934C97.8447 15.2239 98.0974 15.6565 98.2967 16.1863C98.496 16.7161 98.5957 17.3796 98.5957 18.1744C98.5957 19.3677 98.6856 20.4516 98.8654 21.4262C99.0453 22.4032 99.3248 23.0983 99.7039 23.5139H95.898C95.633 23.0789 95.4775 22.5952 95.4289 22.0654C95.3827 21.5356 95.3584 21.0228 95.3584 20.5318C95.3584 19.6034 95.3025 18.8038 95.1883 18.1306C95.074 17.4574 94.865 16.9009 94.5636 16.4537C94.2599 16.0089 93.8491 15.6832 93.329 15.4742C92.8089 15.2652 92.1406 15.1607 91.3264 15.1607H86.0986V23.5115H82.5479V3.22754L82.543 3.2324ZM86.0938 12.4654H91.917C93.0544 12.4654 93.9147 12.1956 94.5029 11.6561C95.0886 11.1166 95.3827 10.3072 95.3827 9.22815C95.3827 8.5841 95.2879 8.05914 95.0984 7.65083C94.9088 7.24253 94.6487 6.92658 94.3158 6.69812C93.9852 6.46967 93.6061 6.31898 93.1783 6.24364C92.7506 6.1683 92.3131 6.12941 91.8562 6.12941H86.0889V12.4654H86.0938Z"
                fill="black"
              />
              <path
                d="M102.54 3.23241H106.091V12.4654L115.125 3.23241H119.499L111.404 11.328L120.068 23.5139H115.635L108.988 13.8264L106.091 16.6967V23.5139H102.54V3.22998V3.23241Z"
                fill="black"
              />
              <path
                d="M121.774 3.23242H125.325V15.0489C125.325 15.7319 125.359 16.4221 125.425 17.122C125.49 17.822 125.68 18.4539 125.993 19.0105C126.307 19.5694 126.778 20.0288 127.413 20.3885C128.047 20.7482 128.941 20.928 130.098 20.928C131.255 20.928 132.147 20.7482 132.784 20.3885C133.418 20.0288 133.892 19.5694 134.203 19.0105C134.514 18.4515 134.704 17.822 134.772 17.122C134.838 16.4221 134.872 15.7294 134.872 15.0489V3.23242H138.422V16.2155C138.422 17.5231 138.223 18.658 137.824 19.6253C137.426 20.5926 136.862 21.4019 136.135 22.0533C135.406 22.7071 134.531 23.1956 133.508 23.5164C132.485 23.8372 131.35 24 130.098 24C128.847 24 127.712 23.8396 126.688 23.5164C125.665 23.1956 124.79 22.7071 124.061 22.0533C123.332 21.3995 122.768 20.5902 122.372 19.6253C121.974 18.6605 121.774 17.5231 121.774 16.2155V3.23242Z"
                fill="black"
              />
              <path d="M12.1179 0V5.25448H18.0383V0H12.1179Z" fill="black" />
              <path
                d="M30.1562 10.6963H19.3677L27.6966 19.0301L25.186 21.5407L16.8523 13.202V24.0002H13.3039V13.202L4.95798 21.5528L2.44739 19.0422L10.7885 10.6963H0V7.14551H9.60487C10.5916 7.14551 11.5322 7.48576 12.3536 8.03017C13.107 8.5284 14.0525 8.8249 15.0781 8.8249C16.1037 8.8249 17.0515 8.5284 17.8025 8.03017C18.6264 7.48576 19.567 7.14551 20.5537 7.14551H30.1562V10.6963Z"
                fill="black"
              />
            </svg>
            <div className="flex justify-left mb-4">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-6 h-6 text-red-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.153c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.175 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.073 9.384c-.783-.57-.38-1.81.588-1.81h4.152a1 1 0 00.95-.69l1.287-3.957z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-700 mb-8">
              Das Logo, Branding und Webdesign spiegeln genau das wider, was wir
              mit unserer Kanzlei vermitteln möchten – Klarheit, Vertrauen und
              Persönlichkeit. Ein großes Danke an das Team von Web Austria für
              die kreative und unermüdliche Begleitung auf diesem Weg. Wir
              freuen uns auf alles, was noch kommt – gemeinsam wachsen!
            </p>
            <div className="flex items-center justify-left">
              <div className="w-16 h-16 rounded-sm overflow-hidden mr-4">
                <Image
                  src="/assets/images/mark-mini.png"
                  alt="Mark Marku"
                  width={64}
                  height={64}
                  className="object-cover"
                />
              </div>
              <div className=" flex text-left">
                <p className="font-semibold">Mark Marku</p> /
                <p className="text-gray-500">Geschäftsführer</p>
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
