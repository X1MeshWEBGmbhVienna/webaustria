import Image from "next/image";
import Link from "next/link";
import logo from "../../public/assets/images/online.png";
import logo2 from "../../public/assets/images/online5.png";
import logo3 from "../../public/assets/images/online2.webp";
import img1 from "../../public/assets/images/image1.jpg";
import img2 from "../../public/assets/images/image2.jpg";
import img3 from "../../public/assets/images/image3.jpg";
import img4 from "../../public/assets/images/image4.jpg";
import img5 from "../../public/assets/images/image5.jpg";
import img6 from "../../public/assets/images/image6.jpg";
import img7 from "../../public/assets/images/image7.jpg";
import mainImage from "../../public/assets/images/onlin3.webp";
import { useState } from "react";
import arnela from "../../public/assets/images/online12.png";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";
import Claudia1 from "../../public/assets/images/claudia1.svg";
import Michael1 from "../../public/assets/images/michael1.svg";
import Wolf1 from "../../public/assets/images/wolf1.svg";
import Stars from "../../public/assets/images/stars.svg";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Ekena1 from "../../public/assets/images/Ekena-Logo.png";
import Jay1 from "../../public/assets/images/jay1.svg";
import Mark from "../../public/assets/images/marku1.png";
import Mark1 from "../../public/assets/images/mark-logo.svg";
import webImage from "../../public/assets/images/homeservice.png";
import designImage from "../../public/assets/images/design.png";
import marketingImage from "../../public/assets/images/marketing.png";
import Head from "next/head";
import { GetServerSideProps } from "next";
import CalendlyPopup from "@/components/CalendlyPopup";
import { useRouter } from "next/router";

const OnlineShop = ({ latestPosts }: { latestPosts: any[] }) => {
  const industries = [
    { title: "Shopify", image: "/assets/images/shopify.png" },
    { title: "WooCommerce", image: "/assets/images/woocommerce.png" },
    { title: "WordPress", image: "/assets/images/wordpress.png" },
    { title: "Square Online", image: "/assets/images/square-online.png" },
    { title: "BigCommerce", image: "/assets/images/bigcommerce.png" },
  ];

  const steps = [
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">01</span> Adobe E-Commerce
        </>
      ),
      description:
        "E-Commerce: Entdecken Sie die unendlichen Möglichkeiten des E-Commerce mit Adobe. Unsere Experten helfen Ihnen dabei, einen maßgeschneiderten Online-Shop zu erstellen und Ihre Marke im digitalen Raum zu stärken.",
      image: "/assets/images/illustration-30.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">02</span> Magento
        </>
      ),
      description:
        "Steigern Sie Ihren Online-Erfolg mit Magento, einer leistungsstarken E-Commerce-Plattform. Wir bieten Ihnen professionelle Lösungen für einen effizienten und erfolgreichen Online-Shop.",
      image: "/assets/images/illustration-31.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">03</span> Shopware
        </>
      ),
      description:
        "Erleben Sie die Zukunft des E-Commerce mit Shopware. Unsere Dienstleistungen ermöglichen Ihnen eine innovative und benutzerfreundliche Online-Shopping-Umgebung.",
      image: "/assets/images/illustration-32.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">04</span> WooCommerce
        </>
      ),
      description:
        "Entdecken Sie die Flexibilität von WooCommerce. Wir helfen Ihnen dabei, eine nahtlose Integration in Ihre bestehende Website zu erreichen und Ihren Kunden ein reibungsloses Einkaufserlebnis zu bieten.",
      image: "/assets/images/illustration-33.webp",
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

  const [formData, setFormData] = useState({
    projectType: "",
    projectScope: "",
    additionalServices: "",
    deadline: "",
    email: "",
    fullName: "",
    companyName: "",
    telephone: "",
  });

  const [showAlert, setShowAlert] = useState(false);
  const router = useRouter();

  const handleChange = (event: any) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleShowFinalForm = () => {
    setShowFinalForm(true);
  };

  const handleSubmit = (event: any) => {
    event.preventDefault();

    const data = {
      service_id: "service_ijo2j4j",
      template_id: "template_v9or37n",
      user_id: "ZBs4LfDBr_8HF2bjR",
      template_params: {
        project_type: formData.projectType,
        project_scope: formData.projectScope,
        additional_services: formData.additionalServices,
        deadline: formData.deadline,
        full_name: formData.fullName,
        email: formData.email,
        tel: formData.telephone,
      },
    };

    fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (response.status === 200) {
          setShowFinalForm(false);
          setShowAlert(true); // Show the alert

          setTimeout(() => {
            router.push("/thank-you");
          }, 3000);
        } else {
          alert("Failed to send email. Please try again later.");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  const serviceDetails = {
    Webentwicklung: {
      image: webImage,
      title: [
        "Warum einen ", // Normal text
        <span className="text-blue-600">Onlineshop</span>, // Blue text
        " in Österreich starten?", // Normal text
      ],
      description: `
      Der E-Commerce-Markt wächst stark. Ein eigener Onlineshop erlaubt es dir, deine Produkte oder Dienstleistungen mehr Menschen anzubieten. Du kannst überall verkaufen, ohne an einen Ort gebunden zu sein. Deine Verkäufe können jederzeit stattfinden..`,

      items: [
        {
          title: "→ Erreiche mehr Kunden",
          content:
            "Ein Onlineshop ermöglicht es dir, Kunden über lokale und regionale Grenzen hinaus zu erreichen. Mit gezielten Online-Marketing-Strategien kannst du eine weit größere Zielgruppe ansprechen und deine Produkte oder Dienstleistungen effektiv vermarkten.",
        },
        {
          title: "→ Kosteneffizienz",
          content:
            "Im Vergleich zu traditionellen Einzelhandelsgeschäften sind die laufenden Kosten eines Onlineshops oft niedriger. Du sparst bei Miete, Personal und anderen Betriebskosten, während du deine Reichweite und deinen Umsatz steigerst.",
        },
        {
          title: "→ Flexible Geschäftsführung",
          content:
            "Ein Onlineshop ermöglicht es dir, dein Geschäft flexibel zu führen. Du kannst von überall arbeiten: im Büro, zu Hause oder unterwegs. Du hast volle Kontrolle über Bestellungen, Kundenmanagement und wichtige Geschäftsprozesse",
        },
      ],
    },
    "Design & Branding": {
      image: designImage,
      title: [
        "Wie wir deinen ", // Normal text
        <span className="text-blue-600">Onlineshop</span>, // Blue text
        " zum Erfolg führen", // Normal text
      ],
      description: `
    Wir wollen mehr als nur einen Onlineshop erstellen. Unser Ziel ist es, ein umfassendes E-Commerce-Erlebnis zu schaffen. Dieses Erlebnis soll sowohl für dich als auch für deine Kunden optimal sein. So gehen wir dabei vor:
      `,
      items: [
        {
          title: "→ Umfassende Marktanalyse",
          content:
            "Bevor wir deinen Shop entwickeln, führen wir eine gründliche Analyse deines Marktes und deiner Zielgruppe durch. Diese Einsichten helfen uns, einen Shop zu gestalten, der genau auf die Bedürfnisse und Wünsche deiner Kunden zugeschnitten ist.",
        },
        {
          title: "→ Nahtlose Integration",
          content:
            "Wir sorgen dafür, dass dein Onlineshop nahtlos mit bestehenden Systemen, wie z.B. Warenwirtschafts- oder ERP-Systemen, integriert wird. Dies erleichtert die Verwaltung deines Geschäfts und optimiert die Betriebsabläufe.",
        },
        {
          title: "→ Fortlaufende Unterstützung und Optimierung",
          content:
            "Auch nach dem Launch deines Onlineshops stehen wir dir mit Rat und Tat zur Seite. Wir bieten fortlaufende Support- und Optimierungsdienste an, um sicherzustellen, dass dein Shop stets aktuell bleibt und maximale Leistung bringt.",
        },
      ],
    },
    "Digital Marketing": {
      image: marketingImage,
      title: [
        "Dein ", // Normal text
        <span className="text-blue-600">Onlineshop</span>, // Blue text
        " gestaltet nach Maß", // Normal text
      ],
      description: `
        Dein Onlineshop muss einzigartig sein, genau wie dein Geschäft. Wir bieten keine Standardlösungen an. Stattdessen gestalten wir jeden Webshop individuell. So stellen wir sicher, dass er deine Marke perfekt zeigt. Außerdem erfüllt er deine spezifischen Geschäftsbedürfnisse.
      `,
      items: [
        {
          title: "→ Individualisiertes Design",
          content:
            "Von der Homepage bis zur Checkout-Seite gestalten wir jeden Aspekt deines Onlineshops nach deinen Vorstellungen und Anforderungen. Unsere Designs sind nicht nur visuell ansprechend, sondern auch auf optimale Nutzerführung und Konversionen ausgerichtet",
        },
        {
          title: "→ Skalierbare Lösungen",
          content:
            "Wir erstellen Onlineshops, die mit deinem Geschäft expandieren. Wenn du neu anfängst oder schon etabliert bist, passt es. Unsere Plattformen sind flexibel. Sie passen sich an neue Geschäftsbedürfnisse und Kundenwünsche an",
        },
        {
          title: "→ Integration von Funktionen und Erweiterungen",
          content:
            "Wir integrieren alle notwendigen Funktionen und Erweiterungen, die dein Onlineshop benötigt, von Zahlungsgateways über Produktmanagement-Systeme bis hin zu Kundenbewertungs-Tools. Jede Funktion wird sorgfältig ausgewählt und implementiert, um die Effizienz und Benutzerfreundlichkeit deines Shops zu maximieren.",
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
          href="https://www.web-austria.at/onlineshop-agentur-in-wien/"
        />
        <title>Onlineshop Agentur in Wien - E-Commerce Lösungen</title>
        <meta
          name="description"
          content="Erstelle deinen Onlineshop in Österreich mit uns – professionell und verkaufsstark, von der ersten Idee bis zum erfolgreichen Start."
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
          content="https://www.web-austria.at/onlineshop-agentur-in-wien/"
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
              <h1 className="md:text-5xl text-2xl mt-10 leading-tight md:leading-snug">
                Dein Onlineshop in Österreich
              </h1>
              <p className="text-gray-500 mt-8">
                Erstelle deinen eigenen Onlineshop zusammen mit uns. So erhältst
                <br className="hidden md:block" />
                du Zugang zu unbegrenzten Online-Marktchancen. Wir helfen dir,
                <br className="hidden md:block" />
                einen professionellen und verkaufsstarken Webshop zu erstellen.
                <br className="hidden md:block" />
                Dieser wird nicht nur gut aussehen, sondern auch funktionieren.
                <br className="hidden md:block" />
                Und das von der ersten Idee bis zum Start.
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
                <p className="text-sm text-blue-600 uppercase ">
                  Unser Angebot
                </p>
                <h2 className="md:text-4xl text-2xl mt-2">
                  Onlineshop erstellen in<br></br> Österreich
                </h2>
              </div>
              <p className="text-gray-700 mt-10 md:text-base text-sm">
                Du möchtest online verkaufen und suchst nach einer
                maßgeschneiderten
                <br className="hidden md:block" />
                Lösung? Unser Team bietet dir alles, was du für einen
                <br className="hidden md:block" />
                erfolgreichen Onlineshop brauchst. Wir kombinieren modernste
                Technologien mit
                <br className="hidden md:block" />
                kreativen Designs, um eine Shopping-Erfahrung zu schaffen, die
                deine
                <br className="hidden md:block" />
                Kunden lieben werden.
              </p>
            </div>
          </div>
          <div className="border border-b border-gray-200 mb-10 md:mx-36 md:block hidden"></div>{" "}
          {/* Services Section */}
          <section className="max-w-7xl mx-auto px-4 md:px-8 md:py-10 md:pb-20 pb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/search-favorite.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4 whitespace-nowrap">
                  Benutzerfreundliches Design
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Wir gestalten es so, dass der Shop nicht nur gut aussieht,
                  sondern auch einfach zu bedienen ist. Eine intuitive
                  Benutzeroberfläche sorgt dafür, dass deine Kunden problemlos
                  finden, was sie suchen und einen reibungslosen Kaufprozess
                  erleben.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/pen-tool.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4 whitespace-nowrap">
                  Design and Development
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Da immer mehr Menschen über mobile Geräte einkaufen,
                  optimieren wir deinen Webshop für alle Bildschirmgrößen. So
                  garantieren wir dir und deinen Kunden, dass dein Shop auf
                  Smartphones, Tablets und Desktops perfekt funktioniert.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/shield-tick.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4">
                  Quality Assurance
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Die Sicherheit deines Onlineshops und der Schutz der Daten
                  deiner Kunden haben bei uns höchste Priorität. Wir
                  implementieren fortschrittliche Sicherheitsmaßnahmen, um
                  Vertrauen und Sicherheit zu gewährleisten.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/airplane.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4">
                  Deployment and Launch
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Wir sorgen dafür, dass dein Onlineshop in den Suchmaschinen
                  gut gefunden wird. Durch gezielte SEO-Maßnahmen verbessern wir
                  deine Sichtbarkeit und helfen dir, mehr potenzielle Kunden zu
                  erreichen.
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
          <div className="bg-gray-100 md:py-28 py-16 pt-28 md:pt-[360px]">
            <div className="container 2xl:mx-auto lg:px-16 px-2">
              {/* Header */}
              <div className="text-center mb-16">
                <p className="text-sm text-blue-800 uppercase">
                  Tools die wir täglich nutzen
                </p>
                <p className="md:text-4xl text-2xl  mb-4">
                  Programmierungssprachen, die wir benutzen
                </p>
                <p className="md:text-base text-sm text-gray-600 mt-4">
                  Erlebe mit uns die Vielfalt der Programmiersprachen und Tools,
                  die wir nutzen, um innovative
                  <br className="hidden md:inline" /> Lösungen zu entwickeln und
                  komplexe Herausforderungen zu meistern.
                </p>
                {/* Button */}
                <div className="text-center mt-2">
                  <div className="">
                    <CalendlyPopup />
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-6 lg:px-20">
                {industries.map((industry) => (
                  <div
                    key={industry.title}
                    className="bg-white rounded-lg p-2 gap-4 md:w-40 whitespace-nowrap flex flex-row items-center justify-center space-y-2 hover:bg-gray-50 transition duration-300"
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
              <p className="text-sm mb-2 font-normal uppercase">
                Onlineshop Agentur in Wien
              </p>
              <p className="md:-4xl text-2xl md:mb-12 mb-6">
                Unsere E-Commerce <br></br>
                <span className="text-blue-800">Dienstleistungen</span>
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
                    className="rounded-lg hidden md:block"
                  />
                </div>
              </div>

              {/* Left side - Steps */}
              <div className="md:w-1/2 mb-8 md:mb-0">
                <div className="space-y-6">
                  {steps.map((step, index) => {
                    const backgroundClass =
                      index % 2 === 0
                        ? "bg-[#7C3DFF] text-white px-6 py-8"
                        : "bg-[#0C2CE8] text-white px-6 py-8";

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
          <section className="bg-gray-50">
            <div className="max-w-7xl mx-auto md:px-0 px-4 flex flex-col lg:flex-row items-center justify-between md:py-10 py-14">
              <div>
                <p className="text-lg md:text-3xl font-light mb-4">
                  <span className="text-sm  uppercase text-blue-600 pr-4">
                    Unsere Mission
                  </span>
                  ist es, dir mehr als nur einen<br></br> Onlineshop zu
                  erstellen. Unser Ziel ist es, eine<br></br> komplette
                  E-Commerce-Lösung zu bieten.<br></br> Diese soll deinem
                  Unternehmen langfristigen
                  <br></br> Erfolg bringen. Verlasse dich auf unser Wissen
                  <br></br>
                  und unsere Hingabe. Damit wird dein Traum,<br></br> einen
                  eigenen Onlineshop in Österreich zu<br></br> haben, wahr.
                </p>
              </div>

              {/* Image Section */}
              <div className="relative md:mr-8 mt-4 lg:mt-0">
                <Image src={arnela} alt="Arnela" className=" shadow-lg" />

                <div className="absolute bottom-0 w-full h-1/5 bg-black/50 backdrop-blur-sm rounded-b-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-lg font-semibold">Endrit Kryeziu</p>
                    <p className="text-sm">Head Office / Web Austria</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="bg-gray-50">
            <div className="max-w-7xl  mx-auto py-10   md:py-10 md:pb-20">
              <p className="uppercase text-sm md:px-0 px-4 md:pt-10">
                Testimonials
              </p>
              <p className="text-2xl md:text-4xl md:mb-8 md:px-0 px-4  font-normal">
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
            <div className="max-w-7xl mx-auto md:px-0 px-4 md:py-10 py-6">
              <div className="relative md:grid md:grid-cols-2 overflow-hidden bg-black gap-8">
                {/* Mobile-first ordering */}
                <div className="flex flex-col md:items-start">
                  <div className="relative order-2 md:order-1 md:pt-20 pt-10">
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
                  <div className="pt-10 space-y-6 md:text-xl order-1 md:order-2">
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Webentwicklung" ? "font-bold" : ""
                      }`}
                      onClick={() => setSelectedService("Webentwicklung")}
                    >
                      Warum einen Onlineshop in Österreich starten?
                    </p>
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Design & Branding"
                          ? "font-bold"
                          : ""
                      }`}
                      onClick={() => setSelectedService("Design & Branding")}
                    >
                      Wie wir deinen Onlineshop zum Erfolg führen
                    </p>
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Digital Marketing"
                          ? "font-bold"
                          : ""
                      }`}
                      onClick={() => setSelectedService("Digital Marketing")}
                    >
                      Dein Onlineshop gestaltet nach Maß
                    </p>
                  </div>
                </div>

                <div className="text-white md:pl-8">
                  <p className="text-sm font-normal uppercase md:pt-0 pt-6">
                    Unsere Dienstleistungen
                  </p>
                  <h3 className="md:text-4xl text-2xl md:pb-10 pb-0">
                    {serviceDetails[selectedService].title}
                  </h3>
                  <p className="md:text-lg text-sm font-light whitespace-pre-line">
                    {serviceDetails[selectedService].description}
                  </p>
                  <div className="pt-10">
                    {serviceDetails[selectedService].items.map((item) => (
                      <div key={item.title} className="items-center pb-4">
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
                          <div className="ml-6 text-base text-white">
                            {item.content}
                          </div>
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
            <div className="md:py-20 py-10 max-w-7xl mx-auto flex flex-col md:flex-row">
              {/* Left Side: Information */}
              <div className=" md:px-0 px-4 md:mt-28 md:mb-0">
                <p className="text-sm uppercase text-blue-800">
                  Kosten-Kalkulator
                </p>
                <h2 className="md:text-4xl text-2xl mb-6 leading-tight md:leading-snug">
                  Website Kosten
                </h2>

                <p className="text-sm md:text-lg mb-2 text-gray-600">
                  Nutzen Sie unseren groben Preisrechner, um eine erste
                  Schätzung der Kosten <br></br> für Ihr digitales Projekt zu
                  erhalten.
                </p>
                <p className="text-sm md:text-lg mb-2 text-gray-600">
                  Wählen Sie einfach die Art des Projekts, den gewünschten
                  Funktionsumfang<br></br> und eventuelle zusätzliche
                  Dienstleistungen aus und passen Sie den<br></br> Zeitrahmen
                  für die Umsetzung an. Bitte beachten Sie, dass dies eine
                  <br></br> vorläufige Kostenschätzung ist, die Ihnen einen
                  ersten Überblick verschaffen<br></br> soll. Für ein
                  detailliertes Angebot kontaktieren Sie uns bitte direkt.
                </p>
              </div>

              {/* Right Side: Form */}
              <div className="md:w-1/3 md:ml-40">
                {showFinalForm ? (
                  // Final Form
                  <form
                    onSubmit={handleSubmit}
                    className="md:bg-white p-8 rounded-lg md:shadow-lg text-gray-800"
                  >
                    <h3 className="text-3xl mb-6">Eine letzte Sache...</h3>

                    {/* Email */}
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 text-sm mb-2"
                        htmlFor="email"
                      >
                        E-Mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="E-Mail"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F1F3FF] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    {/* Full Name */}
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 text-sm mb-2"
                        htmlFor="full-name"
                      >
                        Voller Name *
                      </label>
                      <input
                        type="text"
                        id="full-name"
                        name="fullName"
                        placeholder="Voller Name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F1F3FF] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    {/* Company Name */}
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 text-sm mb-2"
                        htmlFor="company-name"
                      >
                        Firmenname *
                      </label>
                      <input
                        type="text"
                        id="company-name"
                        name="companyName"
                        placeholder="Firmenname"
                        value={formData.companyName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F1F3FF] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    {/* Telephone */}
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 text-sm mb-2"
                        htmlFor="tel"
                      >
                        Tel. *
                      </label>
                      <input
                        type="tel"
                        id="tel"
                        name="telephone"
                        placeholder="Tel."
                        value={formData.telephone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F1F3FF] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    {/* Terms & Conditions */}
                    <div className="mb-6 flex items-center">
                      <input
                        type="checkbox"
                        id="terms"
                        className="h-4 w-4 text-blue-800 focus:ring-blue-500 border-gray-300"
                        required
                      />
                      <label
                        htmlFor="terms"
                        className="ml-3 text-gray-600 text-sm"
                      >
                        Ich stimme den Allgemeinen Geschäftsbedingungen und der
                        Datenschutzrichtlinie zu.
                      </label>
                    </div>

                    {/* Submit Button */}
                    <div className="md:flex md:justify-end pb-5">
                      <button
                        type="submit"
                        className="bg-[#0C2CE8] hover:bg-blue-600 w-full md:w-36 text-white font-semibold py-3 px-8 rounded-sm shadow-lg transition duration-300 ease-in-out"
                      >
                        Senden
                      </button>
                    </div>

                    <div className="bg-[#0C2CE8]">
                      <div className="px-4 py-4">
                        <p className="text-white pt-2">Kostenschatzung:</p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p
                        className={`border border-green-600 text-green-700 bg-white p-2 rounded-lg ${
                          showAlert ? "" : "hidden"
                        }`}
                      >
                        Danke für deine Nachricht. Es wurde gesendet.
                      </p>
                    </div>
                  </form>
                ) : (
                  // Initial Form
                  <form className="bg-white md:p-8 p-4 rounded-lg nd:shadow-lg text-gray-800 mx-4 md:mx-0">
                    <p className="text-3xl font-light md:mb-6 md:mt-0 mt-6">
                      Starten Sie Ihre
                      <br /> Kostenkalkulation jetzt
                    </p>

                    {/* Project Type */}
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 text-base font-light mb-2"
                        htmlFor="project-type"
                      >
                        Welche Art von digitalem Projekt möchten Sie umsetzen?
                      </label>
                      <select
                        id="project-type"
                        name="projectType"
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F1F3FF] border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Ihre Auswahl</option>
                        <option value="website">Website-Entwicklung</option>
                        <option value="app">App-Entwicklung</option>
                        <option value="ecommerce">E-Commerce-Shop</option>
                        <option value="other">
                          Digitale Marketingkampagne
                        </option>
                      </select>
                    </div>

                    {/* Project Scope */}
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 text-base font-light mb-2"
                        htmlFor="additional-web"
                      >
                        Wie umfangreich soll Ihr Projekt sein?
                      </label>
                      <select
                        id="additional-web"
                        name="projectScope"
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F1F3FF] border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Ihre Auswahl</option>
                        <option value="basic">
                          Basis (eine einfache Lösung mit Standardfunktionen)
                        </option>
                        <option value="erweitert">
                          Erweitert (eine Lösung mit zusätzlichen Funktionen und
                          Anpassungen)
                        </option>
                        <option value="premium">
                          Premium (eine hochkomplexe Lösung mit umfangreichen
                          Funktionen und individuellen Anpassungen)
                        </option>
                      </select>
                    </div>

                    {/* Additional Services */}
                    <div className="mb-6">
                      <label
                        className="block text-gray-700 text-base font-light mb-2"
                        htmlFor="additional-services"
                      >
                        Benötigen Sie zusätzliche Dienstleistungen?
                      </label>
                      <select
                        id="additional-services"
                        name="additionalServices"
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-[#F1F3FF] border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Ihre Auswahl</option>
                        <option value="seo">SEO-Optimierung</option>
                        <option value="content">Content-Erstellung</option>
                        <option value="maintenance">Wartung und Support</option>
                        <option value="other">Sonstige</option>
                      </select>
                    </div>

                    {/* Deadline */}
                    <div className=" mb-6">
                      <label className="block text-gray-700 text-base font-light mb-2">
                        Bis wann benötigen Sie die Fertigstellung des Projekts?
                      </label>
                      <div className="flex items-center gap-8 mt-2">
                        <div className="flex items-center">
                          <input
                            id="deadline-1-5"
                            type="radio"
                            name="deadline"
                            value="1-5"
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-800 focus:ring-blue-500 border-gray-300"
                          />
                          <label
                            htmlFor="deadline-1-5"
                            className="ml-3 text-gray-600"
                          >
                            1-5
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            id="deadline-5-10"
                            type="radio"
                            name="deadline"
                            value="5-10"
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-800 focus:ring-blue-500 border-gray-300"
                          />
                          <label
                            htmlFor="deadline-5-10"
                            className="ml-3 text-gray-600"
                          >
                            5-10
                          </label>
                        </div>
                        <div className="flex items-center">
                          <input
                            id="deadline-10-15"
                            type="radio"
                            name="deadline"
                            value="10-15"
                            onChange={handleChange}
                            className="h-4 w-4 text-blue-800 focus:ring-blue-500 border-gray-300"
                          />
                          <label
                            htmlFor="deadline-10-15"
                            className="ml-3 text-gray-600"
                          >
                            10-15
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#0C2CE8]">
                      <div className="px-4 py-4 flex justify-between">
                        <p className="text-white pt-2">Kostenschatzung:</p>
                        <button
                          type="button"
                          onClick={handleShowFinalForm}
                          className="bg-white hover:bg-white text-black  py-3 px-8 rounded-sm shadow-lg transition duration-300 ease-in-out"
                        >
                          Berrechnen
                        </button>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p
                        className={`border border-green-600 text-green-700 bg-white p-2 rounded-lg ${
                          showAlert ? "" : "hidden"
                        }`}
                      >
                        Danke für deine Nachricht. Es wurde gesendet.
                      </p>
                    </div>
                  </form>
                )}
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
export default OnlineShop;
