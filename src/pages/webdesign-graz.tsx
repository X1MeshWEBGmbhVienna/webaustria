import Image from "next/image";
import Link from "next/link";
import logo from "../../public/assets/images/graz1.png";
import Cert1 from "../../public/assets/images/cert-1.png";
import Cert2 from "../../public/assets/images/cert-3.png";
import Cert3 from "../../public/assets/images/cert-2.png";
import Cert4 from "../../public/assets/images/cert-4.png";
import img1 from "../../public/assets/images/image1.jpg";
import img2 from "../../public/assets/images/image2.jpg";
import img3 from "../../public/assets/images/image3.jpg";
import img4 from "../../public/assets/images/image4.jpg";
import img5 from "../../public/assets/images/image5.jpg";
import img6 from "../../public/assets/images/image6.jpg";
import img7 from "../../public/assets/images/image7.jpg";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Ekena1 from "../../public/assets/images/Ekena-Logo.png";
import mainImage from "../../public/assets/images/mainservice.png";
import { useEffect, useState } from "react";
import arnela from "../../public/assets/images/meriton2.png";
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
import webImage from "../../public/assets/images/service2.png";
import designImage from "../../public/assets/images/design.png";
import marketingImage from "../../public/assets/images/marketing.png";
import Head from "next/head";
import { GetServerSideProps } from "next";
import CalendlyPopup from "../components/CalendlyPopup";
import click from "../../public/assets/images/check-circle.png";
import { FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/router";

const WebdesignGraz = ({ latestPosts }: { latestPosts: any[] }) => {
  const industries = [
    { title: "WordPress", image: "/assets/images/wordpress.png" },
    { title: "Webflow", image: "/assets/images/webflow.png" },
    // { title: "Figma", image: "/assets/images/figma.png" },
    { title: "HTML", image: "/assets/images/html.png" },
    { title: "CSS", image: "/assets/images/css.png" },
    { title: "PHP", image: "/assets/images/php.png" },
    { title: "React", image: "/assets/images/react.png" },
    { title: "TypeScript", image: "/assets/images/typescript.png" },
    { title: "NextJS", image: "/assets/images/nextjs.png" },
    { title: "Java", image: "/assets/images/java.png" },
    { title: "Laravel", image: "/assets/images/laravel.png" },
    { title: "Fillament", image: "/assets/images/fi.png" },
    { title: "Adobe", image: "/assets/images/adobe.png" },
  ];

  const steps = [
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">01</span> Einführung und
          Projektstart
        </>
      ),
      description:
        "Der Weg zu Ihrem erfolgreichen Online-Auftritt beginnt mit einem ausführlichen Einführungsgespräch. Hier lernen wir Ihr Unternehmen, Ihre Ziele und Ihre Zielgruppe kennen. Gemeinsam legen wir die Grundlagen für das Projekt und definieren die Vision, die Ihre Website vermitteln soll.",
      image: "/assets/images/illustration1.png",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">02</span> Entdeckung und
          Planung
        </>
      ),
      description:
        "Im zweiten Schritt analysieren wir die Anforderungen und Potenziale Ihres Unternehmens und entwickeln eine gezielte Strategie. Hier entstehen die Grundpfeiler der Website-Struktur und die inhaltliche Planung – eine detaillierte Roadmap, die den weiteren Verlauf des Projekts klar und strukturiert aufzeigt.",
      image: "/assets/images/illustration-2.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">03</span>Kreativer Rausch UX
          & UI Design
        </>
      ),
      description:
        "Nun beginnt die Gestaltung! Unser Team entwickelt ein individuelles Design, das Benutzerfreundlichkeit (UX) und visuelle Ästhetik (UI) vereint. Mit einem kreativen Ansatz gestalten wir eine Oberfläche, die Ihre Besucher begeistert und intuitiv durch die Website führt – eine digitale Erfahrung, die im Gedächtnis bleibt.",
      image: "/assets/images/illustration-4.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">04</span> Meisterwerk wird
          lebendig: Die Umsetzung
        </>
      ),
      description:
        "Im finalen Schritt setzen wir das Design technisch um. Unsere Entwickler sorgen für höchste Qualität und Funktionalität und führen umfassende Tests und Optimierungen durch. Nach Abschluss dieser Phase ist Ihre Website bereit für die Veröffentlichung und repräsentiert Ihr Unternehmen optimal im digitalen Raum – ein echtes Meisterwerk, das zum Leben erwacht.",
      image: "/assets/images/illustration-3.webp",
    },
  ];

  const [activeStep, setActiveStep] = useState(0);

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
  const [showFinalForm, setShowFinalForm] = useState(false);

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

  useEffect(() => {
    const loadCalendlyScript = () => {
      const script = document.createElement("script");
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    };

    const initializeCalendlyWidget = () => {
      const container = document.getElementById("calendly-widget-container");

      if (window.Calendly && container) {
        window.Calendly.initInlineWidget({
          url: "https://calendly.com/meshweb/telefonat-webaustria",
          parentElement: container,
          prefill: {},
          utm: {},
        });
      }
    };

    if (!window.Calendly) {
      loadCalendlyScript();
      window.addEventListener("load", initializeCalendlyWidget);
    } else {
      initializeCalendlyWidget();
    }

    return () => {
      const existingScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]'
      );

      // Check if the existingScript is actually in the document body
      if (existingScript && existingScript.parentNode === document.body) {
        document.body.removeChild(existingScript);
      }
      window.removeEventListener("load", initializeCalendlyWidget);
    };
  }, []);

  const serviceDetails = {
    Webentwicklung: {
      image: webImage,
      title: [<span className="text-blue-600">Website</span>, "entwicklung"],
      description: `
      Mit unserem Webentwicklungsservice hebt Web Austria das Webdesign in Graz auf ein neues Niveau. Als Experten im Bereich Webdesign bieten wir maßgeschneiderte, technisch hochwertige Weblösungen, die sowohl visuell ansprechend als auch benutzerfreundlich gestaltet sind.\n\n
     Unser Team in Graz erstellt Webseiten, die schnell laden, intuitiv zu bedienen sind und auf allen Endgeräten optimal dargestellt werden. Von der ersten Beratung bis zur finalen Umsetzung und darüber hinaus begleiten wir Sie umfassend, um Ihre Online-Präsenz nachhaltig zu stärken.`,

      items: [
        {
          title: "→ Website erstellen lassen *",
          content:
            "Eine professionelle Website ist oft der erste Eindruck, den potenzielle Kunden von Ihrem Unternehmen gewinnen. Bei Web Austria entwickeln wir individuelle Webseiten, die sowohl funktional als auch ästhetisch überzeugen und Ihre Marke ideal präsentieren.",
        },
        {
          title: "→ Online Shops *",
          content:
            "Machen Sie Ihr Geschäft online erlebbar! Wir entwickeln leistungsstarke Onlineshops, die benutzerfreundlich und mobil optimiert sind. Von der ansprechenden Produktpräsentation bis zur sicheren Zahlungsabwicklung gestalten wir E-Commerce-Lösungen, die Ihren Umsatz erhöhen und die Kundenbindung stärken.",
        },
        {
          title: "→ Webseite optimieren *",
          content:
            "Mit unserer Webseiten-Optimierung bei Web Austria sorgen wir dafür, dass Ihre Online-Präsenz noch effektiver wird. Ob Sie eine neue Webseite erstellen lassen möchten oder Ihre bestehende Seite optimieren wollen – wir bieten Ihnen professionelles Design und umfassende Verbesserungen, um Ihre Ziele zu erreichen.",
        },
      ],
    },
    "Design & Branding": {
      image: designImage,
      title: [
        <span className="text-blue-600">Webdesigner</span>, // Blue text
        "  in Gratzr",
      ],
      description: `
      Web Austria bietet maßgeschneiderte digitale Lösungen, die sowohl ästhetisch als auch funktional überzeugen. Unser Team entwickelt Webseiten und Online-Shops, die Ihre Markenidentität authentisch widerspiegeln und Ihre Zielgruppe gezielt ansprechen.

\n\n
     Wir legen besonderen Wert auf modernes, responsives Webdesign, das auf allen Endgeräten optimal dargestellt wird. Von der ersten Konzeptphase bis zur finalen Umsetzung begleiten wir Sie Schritt für Schritt, um eine Website zu schaffen, die Ihre Ziele unterstützt und Ihre Online-Präsenz in Graz nachhaltig stärkt.

      `,
      items: [
        {
          title: "→ Responsive Design für alle Endgeräte ",
          content:
            "   Web Austria sorgt dafür, dass Ihre Website auf jedem Gerät optimal aussieht. Unser responsives Design passt sich automatisch an jede Bildschirmgröße an und bietet eine perfekte Darstellung, die sowohl Ihre Nutzer als auch Google begeistert.",
        },
        {
          title: "→ SEO-freundliches Webdesign",
          content:
            "   Ästhetik allein genügt nicht – Sichtbarkeit zählt! Mit unserem Webdesign verknüpfen wir Design und SEO, sodass Ihre Website nicht nur überzeugt, sondern auch gefunden wird. Schnelle Ladezeiten und eine klare Struktur helfen Ihnen, sich im Ranking abzuheben.",
        },
        {
          title: "→ Beste Benutzererfahrung",
          content:
            "   Das UX/UI-Design sollte intuitiv, klar und ansprechend sein. Unser Fokus auf UX/UI sorgt dafür, dass Nutzer gerne verweilen und Ihre Conversion-Rate steigt.",
        },
      ],
    },
    "Digital Marketing": {
      image: marketingImage,
      title: [
        <span className="text-blue-600">Agentur</span>, // Blue text
        " für Webdesign",
      ],
      description: `
        Als Agentur für Webdesign in Graz bieten wir maßgeschneiderte Lösungen für einen einzigartigen Online-Auftritt. Wir gestalten Websites, die nicht nur visuell beeindrucken, sondern auch funktional und benutzerfreundlich sind.
 
\n\n
       Unser Ziel: eine Website, die Ihre Marke perfekt repräsentiert, Ihre Kunden begeistert und Ihre Online-Präsenz nachhaltig stärkt. Mit uns als Partner profitieren Sie von innovativem Design, moderner Technologie und einem umfassenden Service, der keine Wünsche offenlässt.

      `,
      items: [
        {
          title: "→ Smarteres Webdesign",
          content:
            "   Unser Webdesign setzt auf intelligentes Design, das weit über die Oberfläche hinausgeht. Im Mittelpunkt stehen strategische und zielgerichtete Ansätze, die Ihre Ziele unterstützen und Ihre Botschaft klar vermitteln.",
        },
        {
          title: "→ Begeisterung fürs Web",
          content:
            "   Webdesign ist für uns mehr als Arbeit – es ist unsere Leidenschaft. Unser Enthusiasmus für innovative Designs, neueste Technologien und kreative Lösungen zeigt sich in jedem unserer Projekte.",
        },
        {
          title: "→ -Persönliche Betreuung",
          content:
            "   Bei uns steht die persönliche Betreuung im Vordergrund. Wir legen großen Wert darauf, Ihre Vision und Ihre Ziele zu verstehen und Sie während des gesamten Projekts engagiert zu begleiten.",
        },
      ],
    },
  };

  // const jsonLd = {
  //   "@context": "https://schema.org",
  //   "@type": "Service",
  //   serviceType: Object.keys(serviceDetails).map((service) => service),
  //   provider: {
  //     "@type": "Organization",
  //     name: "Your Company Name",
  //     url: "https://wwww.web-austria.at/", // Replace with your actual website
  //   },
  //   offers: Object.keys(serviceDetails).map((service) => ({
  //     "@type": "Offer",
  //     name: service,
  //     description: serviceDetails[service].description,
  //     image: serviceDetails[service].image,
  //   })),
  // };

  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <title>Webdesign Graz | Professionelle Websites von Web Austria</title>
        <link
          rel="canonical"
          href="https://www.web-austria.at/webdesign-graz/"
        />
        <meta
          name="description"
          content="Ihr Partner für Webdesign in Graz: Kreative Websites, SEO und responsive Designs, perfekt abgestimmt auf Ihre Unternehmensziele. Jetzt starten!"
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
          content="https://www.web-austria.at/website-erstellen-lassen-wien/"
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

        <div className="lg:container lg:px-0 lg:gap-x-20 items-center flex flex-col lg:flex-row justify-between">
          <div className="lg:w-6/12">
            <Image src={logo} alt="Homepage erstellen lassen" />
          </div>
          <div className="lg:w-6/12 px-4 lg:px-0 py-10 lg:py-0">
            <h1 className="md:text-5xl text-2xl md:mt-20 mt-0">
              Webdesign Graz
            </h1>
            <div className="flex mt-6">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 ">
                Zertifizierter KMU Digital Consultant – Ihr Partner für die
                digitale Transformation
              </p>
            </div>
            <div className="flex mt-4 ">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 ">
                Maßgeschneiderte Lösungen – Websites, die genau auf Ihre
                Bedürfnisse und<br></br> die Ihrer Kunden zugeschnitten sind
              </p>
            </div>
            <div className="flex mt-4 ">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 ">
                Langjährige Branchenerfahrung – Mehr als 10 Jahre Erfolg in
                Webdesign und<br></br> Online - Marketing
              </p>
            </div>
            <div className="flex mt-4 ">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 pt-1 ">
                Zufriedene Kunden – Über 99% unserer Kunden empfehlen uns weiter
              </p>
            </div>

            <a
              href="https://calendly.com/meshweb/telefonat-webaustria"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-[#2E2E2E] flex text-white py-3 px-6 my-10 rounded-sm transition duration-300">
                Reden wir miteinander{" "}
                <FaArrowRight className="text-white ml-4 mt-1" />
              </button>
            </a>

            <div className="flex md:gap-8 gap-4 pt-8">
              <div>
                <Image
                  src={Cert1}
                  alt="Review 1"
                  width={74}
                  height={32}
                  className="object-cover rounded-t-lg"
                />
              </div>
              <div>
                <Image
                  src={Cert2}
                  alt="Review 1"
                  width={70}
                  height={32}
                  className="object-cover rounded-t-lg"
                />
              </div>
              <div>
                <Link target="blank" href="http://www.kmudigital.at/">
                  <Image
                    src={Cert3}
                    alt="Review 1"
                    width={123}
                    height={32}
                    className="object-cover"
                  />
                </Link>
              </div>
              <div>
                <Image
                  src={Cert4}
                  alt="Review 1"
                  width={60}
                  height={32}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto  ">
          {/* Offer Section */}
          <div className=" mx-auto   py-10 md:pt-20 pt-20 md:py-20">
            {/* <Image src={logo3} alt="Web Austria Logo" className="mx-auto" /> */}
            <div className="md:flex justify-between items-start space-y-6 md:space-y-0">
              <div>
                <p className="text-sm text-blue-600 uppercase">Unser Angebot</p>
                <h3 className="text-2xl md:text-4xl "> Webdesign Graz</h3>
              </div>
              <p className="text-gray-700 md:mt-10 mt-2 md:text-base text-sm">
                Graz ist innovativ, charmant und einzigartig – genauso sollte
                auch Ihr<br></br> Webauftritt sein. Mit Web Austria als Ihrem
                Partner für Webdesign in Graz<br></br> gestalten wir gemeinsam
                eine Online-Präsenz, die Ihre Unternehmensziele<br></br> fördert
                und die richtigen Impulse setzt.
              </p>
            </div>
          </div>

          {/* Separator */}
          <div className="border-b border-gray-200 md:mb-20 mb-10 max-w-7xl mx-auto hidden md:block"></div>

          {/* Services Section */}
          <section className=" mx-auto  md:pb-20 pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: "/assets/images/global.svg",
                  title: "Webdesign",
                  description:
                    "Kreative Konzepte, benutzerfreundliche Interfaces und professionelle Umsetzung für Unternehmen.",
                },
                {
                  icon: "/assets/images/bag.svg",
                  title: "SEO",
                  description:
                    "Effektive SEO-Optimierung für mehr Sichtbarkeit und steigenden Website-Traffic.",
                },
                {
                  icon: "/assets/images/mobile.svg",
                  title: "Responsive",
                  description:
                    "Optimiertes Webdesign für verschiedene Bildschirmgrößen und Geräte.",
                },
                {
                  icon: "/assets/images/message-edit.svg",
                  title: "CMS",
                  description:
                    "Modernes Content Management für einzigartige Benutzererfahrungen.",
                },
              ].map((service, index) => (
                <div key={index} className="p-6 bg-[#F8F9FF]">
                  <img
                    src={service.icon}
                    alt={`${service.title} Icon`}
                    className="w-6 h-6 text-[#7C3DFF]"
                  />
                  <h3 className="md:text-lg text-base font-normal mt-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 mt-2 text-sm">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
        {/* <FloatingVideo /> */}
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

        <section className="bg-gray-100">
          <section className="bg-black lg:py-28 py-16 h-[400px] lg:h-[600px]">
            <div className="container flex lg:flex-row flex-col lg:items-end text-white">
              <div>
                <h2 className="text-2xl md:text-3xl">
                  Ihr unverbindliches Beratungsgespräch
                </h2>
                <p className="pt-6 md:text-base md:w-10/12 text-sm">
                  In nur 30 Minuten klären wir, wie Ihre Website sichtbarer wird
                  und mehr Kunden anzieht. Klicken Sie rechts, um Ihren Termin
                  zu vereinbaren.
                </p>
              </div>
              <div>
                <a
                  href="https://calendly.com/meshweb/strategiegesprach-web-austria?month=2024-10"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="bg-white 2xl:ml-52 whitespace-nowrap lg:ml-60 text-gray-900 font-medium py-4 px-12 lg:mt-0 mt-4 hover:text-black hover:bg-slate-100 hover:font-semibold">
                    Zum Strategiegespräch &gt;
                  </button>
                </a>
              </div>
            </div>
          </section>
          <div className="container  lg:mt-[-300px] mt-[-60px]">
            <Image src={mainImage} alt="test" />
          </div>
        </section>

        <div className="">
          <div className="bg-gray-100 lg:py-28 py-10 ">
            <div className="container mx-auto lg:px-16 px-2">
              {/* Header */}
              <div className="text-center mb-16">
                <p className="text-sm text-blue-800 uppercase">
                  Tools die wir täglich nutzen
                </p>
                <p className="md:text-4xl text-2xl mb-4">
                  Programmiersprachen und Tools
                </p>
                <p className="md:text-base  lg:w-7/12 text-sm mx-auto text-[#353546] mt-4">
                  Erleben Sie mit uns die Vielfalt der Programmiersprachen und
                  Tools, die wir nutzen, um innovative Lösungen zu entwickeln
                  und komplexe Herausforderungen zu meistern.
                </p>

                {/* Button */}
                <div className="text-center mt-4">
                  <div className="">
                    <CalendlyPopup />
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="grid grid-cols-2 lg:grid-cols-6 md:grid-cols-4 gap-4 md:gap-10 px-2 md:px-20">
                {industries.map((industry, index) => (
                  <div
                    key={industry.title}
                    className={`bg-white rounded-lg p-2 space-x-2 flex flex-row items-center justify-center space-y-2 hover:bg-gray-50 transition duration-300 ${
                      index < 6 ? "md:w-44 lg:w-[150px]" : "md:w-36"
                    }`}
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
          <div className="bg-blue-700 relative mb-48 md:mb-72 text-white h-[600px]">
            <div className="max-w-7xl mx-auto  md:py-20 py-10 px-4">
              <p className="md:text-3xl text-2xl font-light md:mb-4 lg:w-8/12 leading-tight md:leading-snug">
                Buchen Sie ein unverbindliches Strategiegespräch, um innovative
                Lösungen für Ihr Unternehmen zu entdecken.
              </p>
              <p className="md:pt-6 pt-3 md:text-base text-sm lg:w-6/12 ">
                Ergreifen Sie die Chance, in einem ausführlichen Dialog mit
                unseren Branchenexperten spezifische Strategien und Lösungen für
                Ihre unternehmerischen Visionen zu entwickeln.
              </p>
            </div>

            <div
              id="calendly-widget-container"
              className="lg:mt-[-100px] px-4 left-0  w-full h-full overflow-hidden"
              style={{ minWidth: "320px", height: "950px" }}
            />
          </div>
          <section className="bg-white md:py-20  md:pt-0 mt-[700px]">
            <div className="max-w-7xl mx-auto px-4">
              <p className="text-sm mb-2 font-normal uppercase">
                Unser Prozess
              </p>
              <p className="md:text-4xl text-2xl md:mb-12 mb-6 leading-tight md:leading-snug">
                <span className="text-blue-800">Entwickeln</span> oder
                verbessern
                <br />
                Sie Ihr digitales Produkt.
              </p>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto py-10 px-4 flex flex-col md:flex-row">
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
          <section className="bg-gray-50 lg:pt-28">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between md:py-10 py-14 md:px-0 px-4">
              <div className="lg:w-6/12">
                <p className="text-lg md:text-3xl font-light mb-4 ">
                  <span className="text-sm  uppercase text-blue-600 pr-4">
                    Unsere Mission
                  </span>
                  ist es, für Sie eine Website zu entwickeln, die nicht nur
                  ansprechend gestaltet ist, sondern Ihr Unternehmen gezielt
                  voranbringt. Sie soll Ihre Kunden begeistern, Ihre Marke
                  stärken und nachhaltige Erfolge erzielen. Dabei setzen wir auf
                  kreative Lösungen, modernes Design und eine intuitive
                  Benutzerführung. Vertrauen Sie auf unsere Expertise – ob in
                  Wien oder darüber hinaus
                </p>
              </div>

              {/* Image Section */}
              <div className="relative  mt-4 lg:mt-0 lg:w-4/12">
                <Image src={arnela} alt="Arnela" className=" shadow-lg" />

                <div className="absolute bottom-0 w-full h-1/5 bg-black/50 backdrop-blur-sm rounded-b-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-lg font-semibold">Meriton Shurdhani</p>
                    <p className="text-sm">CEO & Founder / Web Austria</p>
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
              <div className="lg:grid md:grid-cols-2 gap-6">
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
                {/* Main content */}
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
                  <div className="pt-6 space-y-6 lg:text-xl order-1 md:order-2">
                    {(Object.keys(serviceDetails) as ServiceKey[]).map(
                      (service) => (
                        <p
                          key={service}
                          className={`${
                            selectedService === service
                              ? "text-white"
                              : "text-gray-400"
                          } ${
                            selectedService === service ? "" : "cursor-default"
                          }`}
                          onClick={() => setSelectedService(service)}
                          role="button"
                          aria-pressed={selectedService === service}
                        >
                          {service === "Webentwicklung"
                            ? "Webentwicklung"
                            : service === "Design & Branding"
                            ? "Webdesigner in Gra"
                            : "Agentur für Webdesign"}
                        </p>
                      )
                    )}
                  </div>
                </div>

                <div className="text-white md:pl-8">
                  <p className="text-sm font-normal uppercase md:pt-0 pt-6">
                    Unsere Dienstleistungen
                  </p>
                  <h3 className="lg:text-4xl md:text-3xl text-2xl md:pb-10 pb-0">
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

                {/* Hidden SEO content */}
                <div style={{ display: "none" }}>
                  {Object.entries(serviceDetails).map(
                    ([serviceName, details]) => (
                      <div key={serviceName}>
                        <h3>
                          {details.title} - {serviceName}
                        </h3>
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
            <div className="md:py-20 py-10 max-w-7xl mx-auto flex flex-col lg:flex-row">
              {/* Left Side: Information */}
              <div className=" md:px-0 px-4 md:mt-28 md:mb-0 lg:w-6/12">
                <p className="text-sm uppercase text-blue-800">
                  Kosten-Kalkulator
                </p>
                <h2 className="md:text-4xl text-2xl mb-6 leading-tight md:leading-snug">
                  Website Kosten
                </h2>

                <p className="text-sm md:text-lg mb-2 text-gray-600">
                  Nutzen Sie unseren groben Preisrechner, um eine erste
                  Schätzung der Kosten für Ihr digitales Projekt zu erhalten.
                </p>
                <p className="text-sm md:text-lg mb-2 text-gray-600">
                  Wählen Sie einfach die Art des Projekts, den gewünschten
                  Funktionsumfang und eventuelle zusätzliche Dienstleistungen
                  aus und passen Sie den Zeitrahmen für die Umsetzung an. Bitte
                  beachten Sie, dass dies eine vorläufige Kostenschätzung ist,
                  die Ihnen einen ersten Überblick verschaffen soll. Für ein
                  detailliertes Angebot kontaktieren Sie uns bitte direkt.
                </p>
              </div>

              {/* Right Side: Form */}
              <div className="lg:w-1/3 lg:ml-40">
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
                  <form className="bg-white md:p-8 p-4 rounded-lg nd:shadow-lg text-gray-800 mx-4 md:mx-0 mt-8 lg:mt-0">
                    <p className="text-2xl lg:text-3xl font-light md:mb-6 md:mt-0 mt-6 mb-4">
                      Starten Sie Ihre Kostenkalkulation jetzt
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
                      <div className="px-4 py-4 flex flex-col lg:flex-row justify-between">
                        <p className="text-white pt-2 mb-4 lg:mb-0">
                          Kostenschatzung:
                        </p>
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
            <div className="max-w-7xl mx-auto py-10 md:py-28 md:px-0 px-4">
              <div className="flex justify-between items-center">
                <p className="text-sm uppercase text-blue-600 mb-2">
                  NEUIGKEITEN
                </p>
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

export default WebdesignGraz;
