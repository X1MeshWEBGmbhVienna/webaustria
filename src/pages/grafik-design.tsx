import Image from "next/image";
import Link from "next/link";
import logo from "../../public/assets/images/design1.png";
import logo2 from "../../public/assets/images/design2.png";
import logo3 from "../../public/assets/images/design3.webp";
import img1 from "../../public/assets/images/image1.jpg";
import img2 from "../../public/assets/images/image2.jpg";
import img3 from "../../public/assets/images/image3.jpg";
import img4 from "../../public/assets/images/image4.jpg";
import img5 from "../../public/assets/images/image5.jpg";
import img6 from "../../public/assets/images/image6.jpg";
import img7 from "../../public/assets/images/image7.jpg";
import mainImage from "../../public/assets/images/design4.webp";
import { useState } from "react";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";
import Claudia1 from "../../public/assets/images/claudia1.svg";
import Michael1 from "../../public/assets/images/michael1.svg";
import Wolf1 from "../../public/assets/images/wolf1.svg";
import Stars from "../../public/assets/images/stars.svg";
import Jay1 from "../../public/assets/images/jay1.svg";
import Mark from "../../public/assets/images/marku1.png";
import Mark1 from "../../public/assets/images/mark-logo.svg";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Ekena1 from "../../public/assets/images/Ekena-Logo.png";
import webImage from "../../public/assets/images/homeservice.png";
import designImage from "../../public/assets/images/design.png";
import marketingImage from "../../public/assets/images/marketing.png";
import Head from "next/head";
import { GetServerSideProps } from "next";
import CalendlyPopup from "@/components/CalendlyPopup";

const GraphicDesign = ({ latestPosts }: { latestPosts: any[] }) => {
  const industries = [
    { title: "Photoshop", image: "/assets/images/photoshop.png" },
    { title: "Illustrator", image: "/assets/images/illustrator.png" },
    { title: "Sketch", image: "/assets/images/sketch.png" },
    { title: "After Effects", image: "/assets/images/after-effects.png" },
    { title: "InDesign", image: "/assets/images/indesign.png" },
  ];

  const steps = [
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">01</span> Projektstart
        </>
      ),
      description:
        "Beginne dein Designprojekt mit einer klaren Vision und spezifischen Zielen. Lass uns gemeinsam deine Markenidentität analysieren und den optimalen visuellen Ansatz entwickeln.",
      image: "/assets/images/illustration-13.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">02</span> Designentwicklung
        </>
      ),
      description:
        "Tauche ein in den kreativen Prozess, während wir dein Projekt von der Idee bis zum beeindruckenden Designkonzept entwickeln. Unser Team setzt auf innovative Techniken und aktuelle Trends, um dein Projekt zum Erfolg zu führen.",
      image: "/assets/images/illustration-14.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">03</span> Umsetzung und
          Feedback
        </>
      ),
      description:
        "Wir planen und führen jeden Schritt sorgfältig aus. Wir stimmen uns ständig mit dir ab. So stellen wir sicher, dass das Projekt deinen Erwartungen entspricht. Gemeinsam erreichen wir die besten Ergebnisse.",
      image: "/assets/images/illustration-15.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">04</span> Abschluss und
          Lieferung
        </>
      ),
      description:
        "Wenn alle Details perfektioniert sind, bereiten wir alle Endprodukte zur Lieferung vor. Du erhältst hochwertige, einsatzbereite Designs, die deine Marke optimal repräsentieren.",
      image: "/assets/images/illustration-16.webp",
    },
  ];

  const [activeStep, setActiveStep] = useState(0);
  const [showFinalForm, setShowFinalForm] = useState(false);

  type ServiceKey =
    | "Webentwicklung"
    | "Design & Branding"
    | "Digital Marketing";

  const [selectedService, setSelectedService] =
    useState<ServiceKey>("Webentwicklung");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAlert(true);

    setTimeout(() => {
      window.location.href = "/thank-you";
    }, 3000);
  };

  const serviceDetails = {
    Webentwicklung: {
      image: webImage,
      title: [
        <span className="text-blue-600">Grafikdesign</span>, // Blue text
        " Services in Wien", // Normal text
      ],
      description: `
      Unsere Grafikdesign-Agentur in Wien bietet einen ganzheitlichen Ansatz für visuelle Kommunikation. Von der ersten Idee bis zum fertigen Produkt analysieren wir, was du brauchst und wer deine Zielgruppe ist. Wir gestalten ein Grafikdesign, das perfekt zu deiner Marke passt. Deine Wünsche und Ziele stehen bei uns im Mittelpunkt.`,

      items: [
        {
          title: "→ Maßgeschneiderte Grafikdesigns",
          content:
            "Bei Web Austria in punktu Grafikdesign in Wien wissen wir, jedes Design ist einzigartig. Unsere Designer hören genau zu, was du brauchst. Sie erstellen ein Design, das deine Marke perfekt widerspiegelt.",
        },
        {
          title: "→ Kreative Umsetzung",
          content:
            "Unsere Grafikdesigner in Wien nutzen ihre Kreativität und technisches Know-how, um visuell ansprechende und wirkungsvolle Designs zu schaffen. Vom Konzept bis zur finalen Ausführung ist der Prozess transparent und auf deine Bedürfnisse zugeschnitten.",
        },
        {
          title: "→ Kontinuierliche Partnerschaft",
          content:
            "Gutes Design entwickelt sich ständig weiter. Unsere Grafikdesign-Agentur in Wien bietet dir dauerhafte Unterstützung. Wir sorgen mit Updates dafür, dass deine Designs immer aktuell und ansprechend sind.",
        },
      ],
    },
    "Design & Branding": {
      image: designImage,
      title: [
        "Dein ", // Normal text
        <span className="text-blue-600">Grafikdesigner</span>, // Blue text
        " in Wien", // Normal text
      ],
      description: `
Unsere Designer sind Künstler und strategische Denker. Sie verstehen und sprechen deine Zielgruppe an. Sie kennen die neuesten Trends und Techniken im Grafikdesign. Deshalb ist jede Kreation sowohl schön als auch funktional.ht.
      `,
      items: [
        {
          title: "→ Innovative Gestaltung",
          content:
            "Unsere Grafikdesigner entwickeln innovative Konzepte, die deine Botschaft klar vermitteln und deine Zielgruppe fesseln. Mit jedem Projekt streben wir danach, nicht nur zu gestalten, sondern zu begeistern.",
        },
        {
          title: "→ Responsive und adaptives Design",
          content:
            "Wir leben in einer Welt, wo das visuelle Erscheinungsbild überall gleich sein muss. Wir achten darauf, dass unsere Designs auf allen Plattformen gut aussehen.",
        },
        {
          title: "→ Barrierefreiheit in Design",
          content:
            "Wir legen großen Wert darauf, dass unsere Designs für jeden zugänglich sind. Unsere Grafikdesigner in Wien berücksichtigen Barrierefreiheit, um sicherzustellen, dass jeder deine Inhalte erleben kann.",
        },
      ],
    },
    "Digital Marketing": {
      image: marketingImage,
      title: [
        <span className="text-blue-600">Agentur</span>, // Blue text
        " für Grafikdesign", // Normal text
      ],
      description: `
     Unsere Grafikdesign-Agentur bietet dir alles - von der ersten Idee bis zur fertigen Umsetzung. In Wien helfen wir dir, ein kreatives und effektives Design zu erstellen. Wir haben ein tiefes technisches Verständnis und ein scharfes Auge für Ästhetik. Daher sind wir ideal, um deine visuelle Identität zu entwickeln.
      `,
      items: [
        {
          title: "→ Umfassender Designservice",
          content:
            "Wir kümmern uns um alle Aspekte deiner grafischen Bedürfnisse, von der Ideenfindung bis zur Ausführung. Vertraue auf unsere Expertise für ein nahtloses und erfolgreiches Designprojekt.",
        },
        {
          title: "→ Technische Expertise",
          content:
            "Mit modernsten Tools und Techniken gestalten wir beeindruckende Designs, die nicht nur gut aussehen, sondern auch funktional sind. Unsere Lösungen sind anpassungsfähig und zukunftssicher.",
        },
        {
          title: "→ Kundenorientierter Service",
          content:
            "Jedes Projekt wird bei uns individuell behandelt. Wir arbeiten eng mit dir zusammen, um sicherzustellen, dass deine visuellen Ziele erreicht und deine Erwartungen übertroffen werden.",
        },
      ],
    },
  };

  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link
          rel="canonical"
          href="https://www.web-austria.at/grafik-design/"
        />
        <title>Grafikdesign Agentur Wien - Ihre Grafikdesign Agentur</title>
        <meta
          name="description"
          content="Professionelle Grafikdesign-Dienstleistungen in Wien. Ihre erfahrene Grafikdesign-Agentur für maßgeschneiderte Lösungen."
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
          content="https://www.web-austria.at/grafik-design/"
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
      <div>
        {/* Header */}
        <header className="bg-white "></header>
        <div className="w-full">
          <main className="w-full max-w-7xl mx-auto px-4 md:px-8 md:py-14 md:flex">
            <div className="">
              <h1 className="md:text-5xl whitespace-nowrap text-2xl mt-10 leading-tight md:leading-snug">
                Grafik Design in Wien
              </h1>
              <p className="text-gray-500 mt-8">
                Lass unsere Grafikagentur in Wien dich inspirieren. Verwirkliche
                <br className="hidden md:block" />
                einzigartige Designs. Diese stärken deine Markenidentität. Sie
                <br className="hidden md:block" />
                kommunizieren deine Botschaft visuell. Unsere Designs sind
                <br className="hidden md:block" />
                kreativ. Sie sind auch strategisch ausgerichtet. So erzielen sie
                <br className="hidden md:block" />
                maximale Wirkung.
              </p>

              {/* Call to Action Section */}
              <section className="mt-8">
                <a
                  href="https://calendly.com/meshweb/telefonat-webaustria"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="bg-black text-white py-3 px-6 rounded-sm transition duration-300">
                    Kostenlose Beratung anfordern
                  </button>
                </a>
              </section>
              <div className="mt-8">
                <Image src={logo2} alt="Web Austria Logo" />
              </div>
            </div>
            <div className="">
              <Image src={logo} alt="Web Austria Logo" />
            </div>
          </main>
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-20">
            <Image src={logo3} alt="Web Austria Logo" className="mx-auto" />
            <div className="md:flex justify-between items-start mt-10 space-y-6 md:space-y-0">
              <div>
                <p className="text-sm text-blue-600 uppercase">Unser Angebot</p>
                <h3 className="md:text-4xl text-2xl mt-2">
                  Ihre Grafik Design Agentur
                </h3>
              </div>
              <p className="text-gray-700 mt-10 md:text-base text-sm">
                Das klingt nach einem aufregenden Ansatz in der Welt des
                Designs! Die
                <br className="hidden md:block" />
                Verbindung von Kunst und Kommerz ist entscheidend, wenn es darum
                <br className="hidden md:block" />
                geht, einzigartige und zugleich zweckmäßige Ergebnisse zu
                schaffen. Der
                <br className="hidden md:block" />
                Fokus auf maßgeschneiderte Lösungen ist besonders wertvoll, da
                jedes
                <br className="hidden md:block" />
                Unternehmen und Projekt seine eigenen Anforderungen und
                <br className="hidden md:block" />
                Herausforderungen hat.
              </p>
            </div>
          </div>

          <div className="border border-b border-gray-200 mb-10 md:mx-36 md:block hidden"></div>
          {/* Services Section */}
          <section className="max-w-7xl mx-auto px-4 md:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/pen-tool.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h4 className="md:text-lg text-base font-normal mt-4">
                  Grafikdesign
                </h4>
                <p className="text-gray-500 mt-2 text-sm">
                  Grafikdesign in Wien: Von der Konzeption bis zur finalen
                  Umsetzung, wir bringen deine Ideen mit innovativen Designs zum
                  Leben.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/color-swatch.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h4 className="md:text-lg text-base font-normal mt-4 whitespace-nowrap">
                  Branding
                </h4>
                <p className="text-gray-500 mt-2 text-sm">
                  Stärke deine Marke mit kohärentem und wiedererkennbarem
                  Branding, das sich in allen Medien konsistent durchsetzt.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/ruler&pen.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h4 className="md:text-lg text-base font-normal mt-4">
                  Werbematerial
                </h4>
                <p className="text-gray-500 mt-2 text-sm">
                  Gestaltung von überzeugenden Werbematerialien, die deine
                  Zielgruppe ansprechen und dein Marketingziel unterstützen.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/paintbucket.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h4 className="md:text-lg text-base font-normal mt-4">
                  Digitale Illustration
                </h4>
                <p className="text-gray-500 mt-2 text-sm">
                  Kreative digitale Illustrationen, die deine Geschichten
                  visuell erzählen und deine Inhalte auf ein neues Level heben. 
                </p>
              </div>
            </div>
          </section>
        </div>
        <div className="relative h-[600px] overflow-hidden">
          {/* Image Scroller */}
          <div className="absolute top-0 left-0  flex">
            <div className="whitespace-nowrap animate-image-slide">
              <Image
                src={img1}
                alt="Image 1"
                width={508}
                height={480}
                className="inline-block  object-cover"
              />
              <Image
                src={img2}
                alt="Image 2"
                width={508}
                height={480}
                className="inline-block  object-cover"
              />
              <Image
                src={img3}
                alt="Image 3"
                width={508}
                height={480}
                className="inline-block  object-cover"
              />
              <Image
                src={img4}
                alt="Image 4"
                width={508}
                height={480}
                className="inline-block object-cover"
              />

              <Image
                src={img5}
                alt="Image 1"
                width={508}
                height={480}
                className="inline-block  object-cover"
              />
              <Image
                src={img6}
                alt="Image 2"
                width={508}
                height={480}
                className="inline-block object-cover"
              />
              <Image
                src={img7}
                alt="Image 3"
                width={508}
                height={480}
                className="inline-block  object-cover"
              />
              <Image
                src={img4}
                alt="Image 4"
                width={508}
                height={480}
                className="inline-block  object-cover"
              />
            </div>
          </div>

          {/* Semi-transparent Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <Link href="/referenzen">
              <button className="bg-white text-black h-28 w-28 rounded-full font-normal text-sm hover:bg-gray-200 transition duration-300">
                zu den<br></br> Projekten
              </button>
            </Link>
          </div>
        </div>
        <style jsx>{`
          .animate-image-slide {
            display: flex;
            animation: image-slide 30s linear infinite;
          }

          @keyframes image-slide {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>

        <div className="">
          <div className=" bg-black flex items-center justify-center">
            <div className="container 2xl:mx-auto">
              <div className="bg-black md:h-[600px] h-[400px] text-white lg:px-28 md:mx-0 px-8 md:py-20 py-5">
                <div className="md:grid md:grid-cols-2 md:pt-10 pt-1 2xl:ml-20 space-y-4 md:space-y-0">
                  <div>
                    <p className="md:text-4xl text-2xl leading-tight md:leading-snug">
                      Ihr unverbindliches
                      <br /> Strategiegespräch
                    </p>
                    <p className="pt-6 md:text-base text-sm">
                      Für eine unverbindliche 30-minütige Besprechung mit uns
                      <br className="hidden md:inline" />
                      klicken Sie auf den Button unten.
                    </p>
                  </div>
                  <div>
                    <div className="md:mt-28">
                      <a
                        href="https://calendly.com/meshweb/strategiegesprach-web-austria?month=2024-10"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <button className="bg-white 2xl:ml-52 lg:ml-60 text-gray-900 font-medium py-4 px-12 hover:text-black hover:bg-slate-100 hover:font-semibold">
                          Zum Strategiegespräch &gt;
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="relative md:mt-[50px] mt-10 2xl:ml-20 ml-0 md:mr-0 mr-5">
                  <Image
                    src={mainImage}
                    alt="test"
                    className="object-cover absolute w-80 lg:w-[1100px] md:w-[700px]"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-100 md:py-28 py-10  md:pt-[360px]">
            <div className="container 2xl:mx-auto lg:px-16 px-2">
              {/* Header */}
              <div className="text-center mb-16">
                <p className="text-sm text-blue-800 uppercase">
                  Tools die wir täglich nutzen
                </p>
                <p className="md:text-4xl text-2xl  mb-4">
                  Graphic Design Tools
                </p>
                <p className="md:text-base text-sm text-gray-600 mt-4">
                  Erlebe mit uns die Vielfalt der Programmiersprachen und Tools,
                  die wir nutzen, um innovative
                  <br className="hidden md:inline" />
                  Lösungen zu entwickeln und komplexe Herausforderungen zu
                  meistern.
                </p>
                {/* Button */}
                <div className="text-center mt-2">
                  <div className="">
                    <CalendlyPopup />
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="grid grid-cols-2 px-4  md:grid-cols-5 lg:grid-cols-5 gap-4 lg:px-36">
                {industries.map((industry) => (
                  <div
                    key={industry.title}
                    className="bg-white rounded-lg p-2 gap-4 md:w-36 flex flex-row whitespace-nowrap items-center justify-center space-y-2 hover:bg-gray-50 transition duration-300"
                  >
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      width={23}
                      height={23}
                      className="rounded-sm"
                    />
                    <p className="text-base text-center">{industry.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <section className="bg-white md:py-20 py-10">
            <div className="max-w-7xl mx-auto px-4">
              <h2 className="text-sm mb-2 font-normal uppercase">
                Graphic Design
              </h2>
              <p className="md:-4xl text-2xl md:mb-12 mb-6">
                Innovatives Grafikdesign für<br></br>dein{" "}
                <span className="text-blue-800">Projekt</span>
              </p>
            </div>

            {/* Container */}
            <div className="max-w-7xl mx-auto md:py-10 px-4 flex flex-col md:flex-row">
              {/* Right side - Image */}
              <div className="md:w-1/2 flex justify-center items-center">
                <div className="w-full md:h-80 relative">
                  <Image
                    key={steps[activeStep].image}
                    src={steps[activeStep].image}
                    alt="test"
                    layout="fill"
                    objectFit="cover"
                    className=" hidden md:block"
                  />
                </div>
              </div>

              {/* Left side - Steps */}
              <div className="md:w-1/2 mb-8 md:mb-0">
                <div className="space-y-6">
                  {steps.map((step, index) => {
                    const backgroundClass = (() => {
                      if (index % 2 === 0)
                        return "bg-[#7C3DFF] text-white px-6 py-8";
                      return "bg-[#0C2CE8] text-white px-6 py-8";
                    })();

                    return (
                      <div
                        key={index}
                        onClick={() => setActiveStep(index)}
                        className={`cursor-pointer p-4  transition-all duration-300 ${
                          activeStep === index
                            ? backgroundClass
                            : "border-transparent"
                        }`}
                      >
                        <h3 className="md:text-lg text-lg font-semibold md:font-medium mb-2">
                          {step.title}
                        </h3>
                        <p
                          className={`text-white ${
                            activeStep === index ? "" : "hidden"
                          }`}
                        >
                          {step.description}
                        </p>
                        <p className="sr-only">{step.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="max-w-7xl mx-auto py-14 md:py-20 md:px-0">
              <p className="uppercase text-sm md:px-0 px-2">Testimonials</p>
              <p className="text-2xl md:text-4xl md:mb-8 md:px-0 px-2  font-normal">
                Was unsere <span className="text-blue-800">Kunden</span> sagen
              </p>
              <div className="md:grid md:grid-cols-2 gap-6">
                {/* Testimonial Card */}
                <div className="md:border-b p-4 max-w-4xl">
                  <div className="space-y-4 pb-4">
                    <Image
                      src={Mark1}
                      alt="Michael Tinhof"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                    <Image
                      src={Stars}
                      alt="Stars"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                  </div>
                  <p className="text-sm md:text-base text-gray-800">
                    "Das Logo, Branding und Webdesign spiegeln genau das wider,
                    was wir mit unserer Kanzlei vermitteln möchten – Klarheit,
                    Vertrauen und Persönlichkeit. Ein großes Danke an das Team
                    von Web Austria für die kreative und unermüdliche Begleitung
                    auf diesem Weg. Wir freuen uns auf alles, was noch kommt –
                    gemeinsam wachsen!"
                  </p>
                  <div className="flex items-center mt-4">
                    <Image
                      src={Mark}
                      alt="Michael Tinhof"
                      width={55}
                      height={55}
                      className="rounded-sm"
                    />
                    <div className="md:ml-6 ml-2 md:flex">
                      <p className="text-base text-left md:text-start font-medium mr-2">
                        Mark Marku
                      </p>
                      <p className="text-gray-600 text-sm md:ml-2 whitespace-nowrap">
                        / Geschäftsführung
                      </p>
                    </div>
                  </div>
                </div>
                <div className="md:border-b p-4 max-w-4xl">
                  <div className="space-y-4 pb-4">
                    <Image
                      src={Ekena1}
                      alt="Michael Tinhof"
                      width={100}
                      height={100}
                      className="rounded-sm filter grayscale"
                    />
                    <Image
                      src={Stars}
                      alt="Stars"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                  </div>
                  <p className="text-sm md:text-base text-gray-800">
                    „Wir sind super zufrieden mit dem Ergebnis. Web Austria hat
                    für uns einen modernen Onlineshop erstellt, der perfekt zu
                    unserer Marke passt. Die Zusammenarbeit war unkompliziert
                    und professionell – alles lief reibungslos. Besonders stark
                    war die SEO-Strategie: Unsere Sichtbarkeit bei Google ist
                    seit dem Relaunch deutlich gestiegen. Danke für die tolle
                    Arbeit!“
                  </p>
                  <div className="flex items-center mt-4">
                    <Image
                      src={Ekena}
                      alt="Michael Tinhof"
                      width={55}
                      height={55}
                      className="rounded-sm"
                    />
                    <div className="md:ml-6 ml-2 md:flex">
                      <p className="text-base text-left md:text-start font-medium mr-2">
                        Fisnik Gjikokaj
                      </p>
                      <p className="text-gray-600 text-sm md:ml-2 whitespace-nowrap">
                        / Geschäftsführung
                      </p>
                    </div>
                  </div>
                </div>
                <div className="md:border-b p-4 max-w-4xl">
                  <div className="space-y-4 pb-4">
                    <Image
                      src={Jay1}
                      alt="Jay Gushin"
                      width={130}
                      height={130}
                      className="rounded-sm"
                    />
                    <Image
                      src={Stars}
                      alt="Stars"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                  </div>
                  <p className="text-sm md:text-base text-gray-800">
                    "Unsere Investition in eine Website durch Web-Austria hat
                    sich mehr als ausgezahlt. Zwar liegen die Kosten etwas über
                    dem Durchschnitt, aber der WOW-Effekt unserer neuen
                    Online-Präsenz ist unübertroffen. Unsere Website sticht nun
                    deutlich aus der Masse heraus, ein echter Gewinn für unser
                    Unternehmen."
                  </p>
                  <div className="flex items-center mt-4">
                    <Image
                      src={Jay}
                      alt="Jay Gushin"
                      width={55}
                      height={55}
                      className="rounded-sm"
                    />
                    <div className="md:ml-6 ml-2 md:flex">
                      <p className="text-base text-left md:text-start font-medium mr-2">
                        Jay Gushin
                      </p>
                      <p className="text-gray-600 text-sm md:ml-2 whitespace-nowrap">
                        / CEO, StraightUp Consulting
                      </p>
                    </div>
                  </div>
                </div>

                {/* Additional Testimonial Cards */}
                <div className="md:border-b p-4 max-w-4xl">
                  <div className="space-y-4 pb-4">
                    <Image
                      src={Claudia1}
                      alt="Claudia Dallinger"
                      width={150}
                      height={150}
                      className="rounded-sm"
                    />
                    <Image
                      src={Stars}
                      alt="Stars"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                  </div>
                  <p className="text-sm md:text-base text-gray-800">
                    "Bis zu unserer Zusammenarbeit mit Web-Austria spiegelte
                    unsere Website nicht wider, was unser Unternehmen
                    einzigartig macht. Erst durch ihre Expertise erkannten wir,
                    wie wichtig eine repräsentative Online-Präsenz ist. Jetzt
                    ist unsere Website sowohl optisch als auch inhaltlich auf
                    einem Top-Niveau und repräsentiert perfekt unsere Werte und
                    unser Angebot."
                  </p>
                  <div className="flex items-center mt-4">
                    <Image
                      src={Claudia}
                      alt="Claudia Dallinger"
                      width={55}
                      height={55}
                      className="rounded-sm"
                    />
                    <div className="md:ml-6 ml-2 md:flex">
                      <p className="text-base text-left md:text-start font-medium mr-2">
                        Claudia Dallinger
                      </p>
                      <p className="text-gray-600 text-sm md:ml-2 whitespace-nowrap">
                        / CEO, CardSeven GmbH
                      </p>
                    </div>
                  </div>
                </div>

                <div className="md:border-b p-4 max-w-4xl">
                  <div className="space-y-4 pb-4">
                    <Image
                      src={Michael1}
                      alt="Michael Tinhof"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                    <Image
                      src={Stars}
                      alt="Stars"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                  </div>
                  <p className="text-sm md:text-base text-gray-800">
                    "Als neugegründetes Unternehmen waren wir uns unsicher,
                    welche Schritte für eine erfolgreiche Markenpräsenz
                    notwendig sind. Die Beratung und Umsetzung durch Meriton von
                    Web-Austria war erstklassig. Von unserem Logo bis zur
                    Website wurde alles perfekt realisiert, sodass wir uns
                    optimal am Markt positionieren können."
                  </p>
                  <div className="flex items-center mt-4">
                    <Image
                      src={Micheal}
                      alt="Michael Tinhof"
                      width={55}
                      height={55}
                      className="rounded-sm"
                    />
                    <div className="md:ml-6 ml-2 md:flex">
                      <p className="text-base text-left md:text-start font-medium mr-2">
                        Michael Tinhof
                      </p>
                      <p className="text-gray-600 text-sm md:ml-2 whitespace-nowrap">
                        / CEO, Energie Konzept GmbH
                      </p>
                    </div>
                  </div>
                </div>

                <div className="md:border-b p-4 max-w-4xl">
                  <div className="space-y-4 pb-4">
                    <Image
                      src={Wolf1}
                      alt="Wolfgang Geist"
                      width={130}
                      height={130}
                      className="rounded-sm"
                    />
                    <Image
                      src={Stars}
                      alt="Stars"
                      width={100}
                      height={100}
                      className="rounded-sm"
                    />
                  </div>
                  <p className="text-sm md:text-base text-gray-800">
                    "Trotz meiner langjährigen Erfahrung in der Branche fehlte
                    es mir an einem erkennbaren Namen, einem Logo und einer
                    Online-Präsenz. Dank Web-Austria habe ich jetzt nicht nur
                    ein einprägsames Branding, sondern auch eine beeindruckende
                    Website. Ich bin zufriedener denn je und fühle mich perfekt
                    aufgestellt für die Zukunft."
                  </p>
                  <div className="flex items-center mt-4">
                    <Image
                      src={Wolf}
                      alt="Wolfgang Geist"
                      width={55}
                      height={55}
                      className="rounded-sm"
                    />
                    <div className="md:ml-6 ml-2 md:flex">
                      <p className="text-base text-left md:text-start font-medium mr-2">
                        Wolfgang Geist
                      </p>
                      <p className="text-gray-600 text-sm md:ml-2 whitespace-nowrap">
                        / Inhaber, Vienna Local Guide
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div className="bg-black flex items-center justify-center">
            <div className="max-w-7xl mx-auto md:px-0 px-4 md:py-28 py-10">
              <div className="relative md:grid md:grid-cols-2 overflow-hidden bg-black gap-8">
                {/* Mobile-first ordering */}
                <div className="flex flex-col md:items-start">
                  <div className="relative order-2 md:order-1 md:pt-20 pt-6">
                    <div className="md:hidden flex justify-center">
                      {/* Mobile image layout */}
                      <Image
                        src={serviceDetails[selectedService].image}
                        alt="Unsere Dienstleistungen"
                        className="w-full max-w-[400px] object-cover rounded-sm shadow-lg"
                      />
                    </div>
                    <div className="hidden md:block">
                      {/* Desktop image layout */}
                      <Image
                        src={serviceDetails[selectedService].image}
                        alt="Unsere Dienstleistungen"
                        className="w-[400px] object-cover rounded-sm shadow-lg"
                      />
                    </div>
                  </div>
                  <div className="pt-6 space-y-6 text-xl order-1 md:order-2">
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Webentwicklung" ? "font-bold" : ""
                      }`}
                      onClick={() => setSelectedService("Webentwicklung")}
                    >
                      Grafikdesign Services in Wien
                    </p>
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Design & Branding"
                          ? "font-bold"
                          : ""
                      }`}
                      onClick={() => setSelectedService("Design & Branding")}
                    >
                      Dein Grafikdesigner in Wien
                    </p>
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Digital Marketing"
                          ? "font-bold"
                          : ""
                      }`}
                      onClick={() => setSelectedService("Digital Marketing")}
                    >
                      Agentur für Grafikdesign
                    </p>
                  </div>
                </div>

                <div className="text-white md:pl-8">
                  <p className="text-lg">Unsere Dienstleistungen</p>
                  <p className="text-4xl pb-10">
                    <span className="text-4xl">
                      {serviceDetails[selectedService].title}
                    </span>
                  </p>
                  <p className="text-lg whitespace-pre-line">
                    {serviceDetails[selectedService].description}
                  </p>
                  <div className="pt-10">
                    {serviceDetails[selectedService].items.map((item) => (
                      <div
                        key={item.title}
                        className="md:flex items-center pb-4"
                      >
                        <button
                          className="md:text-lg text-base font-normal text-white cursor-pointer"
                          onClick={() =>
                            setSelectedItem(
                              item.title === selectedItem ? null : item.title
                            )
                          }
                          aria-pressed={selectedItem === item.title}
                        >
                          <h3>{item.title}</h3>
                        </button>
                        {selectedItem === item.title && (
                          <div className="ml-6 text-lg">{item.content}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hidden Content for SEO */}
                <div style={{ display: "none" }}>
                  {Object.entries(serviceDetails).map(
                    ([serviceName, details]) => (
                      <div key={serviceName}>
                        <h3>{details.title}</h3>
                        <p>{details.description}</p>
                        {details.items.map((item) => (
                          <div key={item.title}>
                            <h3>{item.title}</h3>
                            <p>{item.content}</p>
                          </div>
                        ))}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          <section className="bg-gray-50">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:py-20 py-10">
              {/* Left Side: Information */}
              <div className="md:w-2/3 px-4 md:mt-28 md:mb-0">
                <h2 className="text-sm uppercase text-blue-800">
                  Kontakt & Anfragen
                </h2>
                <p className="md:text-3xl font-light text-2xl mb-6 leading-tight md:leading-snug">
                  Gerne beraten wir Sie kostenfrei und ganz unverbindlich
                </p>
                <p className="md:text-base text-sm mb-2 text-gray-600">
                  Sie haben Fragen zu unseren Angeboten oder möchten mehr über
                  unsere Dienstleistungen erfahren? Rufen Sie uns einfach an!
                  Unter der Nummer
                  <a href="tel:+436766559798">
                    <span className="text-blue-800"> +43 676 6559798 </span>
                  </a>{" "}
                  stehen wir Ihnen persönlich, kompetent und engagiert zur
                  Seite.
                </p>
                <p className="text-base mb-2 text-gray-600">
                  Bevorzugen Sie den schriftlichen Weg? Schreiben Sie uns eine
                  Nachricht über das nebenstehende Kontaktformular. Ob
                  unverbindliche Beratung, Angebot oder Informationen – wir
                  freuen uns darauf, von Ihnen zu hören und melden uns umgehend
                  bei Ihnen.
                </p>
              </div>

              {/* Right Side: Form */}
              <div className="md:w-2/3 xl:ml-48">
                <form
                  onSubmit={handleSubmit}
                  className="md:bg-white md:p-8 p-4 rounded-lg shadow-lg text-gray-800"
                >
                  <p className="text-3xl mb-6">Kontakt</p>

                  {/* Name */}
                  <div className="mb-6">
                    <input
                      type="text"
                      id="name"
                      placeholder="Name *"
                      className="w-full px-4 py-3 text-black border-b rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* Telephone */}
                  <div className="mb-6">
                    <input
                      type="text"
                      id="telefon"
                      placeholder="Telefonnummer *"
                      className="w-full px-4 py-3 text-black border-b rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-6">
                    <input
                      type="email"
                      id="email"
                      placeholder="E-Mail Adresse *"
                      className="w-full px-4 py-3 text-black border-b rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <textarea
                      name="message"
                      placeholder="Nachricht *"
                      rows={5}
                      className="w-full px-4 py-3 border-b border-gray-300 rounded-none focus:outline-none"
                      required
                    ></textarea>
                  </div>

                  {/* Terms & Conditions */}
                  <div className="mb-6 flex items-center">
                    <input
                      type="checkbox"
                      id="terms"
                      className="h-4 w-4 text-blue-800 focus:ring-blue-500 border-gray-300"
                      required
                    />
                    <label htmlFor="terms" className="text-gray-500 pl-4">
                      Ich habe die{" "}
                      <span className="font-medium text-black">
                        Datenschutzerklärung
                      </span>{" "}
                      gelesen und akzeptiere/bestätige diese hiermit.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="flex pb-5">
                    <button
                      type="submit"
                      className="bg-[#0C2CE8] hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-sm shadow-lg transition duration-300 ease-in-out"
                    >
                      Senden
                    </button>
                  </div>
                  <div className="mt-4">
                    <p
                      className={`border border-green-600 text-green-700 bg-white p-2 rounded-lg ${
                        showAlert ? "" : "hidden"
                      }`}
                    >
                      Vielen Dank für Ihre Nachricht. Sie wurde
                      <br /> abgeschickt.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </section>
          <section className="bg-white">
            <div className="max-w-7xl mx-auto py-10 md:py-20 md:px-0 px-4">
              <div className="flex justify-between items-center">
                <p className="text-sm uppercase text-blue-600 mb-2">News</p>
                {/* Butoni 'See All' për desktop */}
                <div className="hidden md:block">
                  <Link href="/blog" passHref>
                    <button className="underline decoration-2  underline-offset-4 hover:underline">
                      Alle anzeigen
                    </button>
                  </Link>
                </div>
              </div>
              <p className="md:text-3xl text-xl font-normal mb-10 whitespace-nowrap">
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
                      <div className="bg-white md:p-6 md:py-0 py-2 transition-shadow duration-300 ease-in-out cursor-pointer">
                        <Image
                          src={`https://backend.web-austria.at${post.image}`}
                          alt={post.title}
                          className="mb-5"
                          width={600}
                          height={500}
                        />
                        <div className="text-sm text-gray-500 mb-2 space-y-2 space-x-2 md:space-y-0">
                          <button className="border border-gray-500 rounded-full px-4 py-2">
                            {new Date(post.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </button>
                          <button className="border border-blue-500 rounded-full px-4 py-2">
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
              {/* Butoni 'See All' për mobile */}
              <div className="flex justify-center  md:hidden">
                <Link href="/blog" passHref>
                  <button className="underline decoration-2  underline-offset-4 hover:underline">
                    Alle anzeigen
                  </button>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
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

export default GraphicDesign;
