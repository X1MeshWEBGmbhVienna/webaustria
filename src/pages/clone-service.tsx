import Image from "next/image";
import Link from "next/link";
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
import mainImage from "../../public/assets/images/mainservice.png";
import { useEffect, useState } from "react";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Mark from "../../public/assets/images/marku1.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Ekena1 from "../../public/assets/images/Ekena-Logo.png";
import Wolf from "../../public/assets/images/wolf.png";
import Claudia1 from "../../public/assets/images/claudia1.svg";
import Michael1 from "../../public/assets/images/michael1.svg";
import Mark1 from "../../public/assets/images/mark-logo.svg";
import Wolf1 from "../../public/assets/images/wolf1.svg";
import Stars from "../../public/assets/images/stars.svg";
import Jay1 from "../../public/assets/images/jay1.svg";
import webImage from "../../public/assets/images/service2.png";
import designImage from "../../public/assets/images/design.png";
import marketingImage from "../../public/assets/images/marketing.png";
import websiteErstellen from "../../public/assets/images/website21.png";
import Head from "next/head";
import { GetServerSideProps } from "next";
import CalendlyPopup from "../components/CalendlyPopup";
import click from "../../public/assets/images/check-circle.png";
import { FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/router";

const WebsiteErstellen = ({ latestPosts }: { latestPosts: any[] }) => {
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
          <span className="text-sm pr-2 underline">01</span> Ideenfindung &
          Prüfung
        </>
      ),
      description:
        "Gemeinsam schmieden wir Pläne, um Ihre Idee in ein funktionales digitales Produkt zu verwandeln. Wir analysieren Ihre geschäftlichen Anforderungen und gleichen sie mit den tatsächlichen Nutzerbedürfnissen ab. Darauf aufbauend entwickeln wir eine Umsetzungsstrategie.",
      image: "/assets/images/illustration1.png",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">02</span> Produktgestaltung
        </>
      ),
      description:
        "Im nächsten Schritt vertiefen wir unser Verständnis Ihrer Marke und Ihrer Zielgruppe. Daraus entsteht ein klarer Projektplan mit Meilensteinen, Zeitrahmen und Budget, auf den Sie sich verlassen können.",
      image: "/assets/images/illustration-2.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">03</span> Entwicklung des
          Webauftritts
        </>
      ),
      description:
        "Im nächsten Schritt vertiefen wir unser Verständnis Ihrer Marke und Ihrer Zielgruppe. Daraus entsteht ein klarer Projektplan mit Meilensteinen, Zeitrahmen und Budget, auf den Sie sich verlassen können.",
      image: "/assets/images/illustration-4.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">04</span> Optimierung
        </>
      ),
      description:
        "Jetzt wird aus Konzept Realität. Unsere Entwickler setzen das Design um und testen jede Funktion, damit alles reibungslos läuft. Zum Schluss geht Ihre Website live – bereit, Besucher zu begeistern und Ergebnisse zu liefern.",
      image: "/assets/images/illustration-3.webp",
    },
  ];

  const [activeStep, setActiveStep] = useState(0);
  const [showFinalForm, setShowFinalForm] = useState(false);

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

  type ServiceKey =
    | "Webentwicklung"
    | "Design & Branding"
    | "Digital Marketing";

  const [selectedService, setSelectedService] =
    useState<ServiceKey>("Webentwicklung");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  useEffect(() => {
    const scriptId = "calendly-script";
    const calendlyScriptSrc =
      "https://assets.calendly.com/assets/external/widget.js";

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

    // Load the Calendly script only once
    const existingScript = document.getElementById(scriptId);
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = calendlyScriptSrc;
      script.async = true;
      script.onload = initializeCalendlyWidget; // Wait until script is ready before initializing
      document.body.appendChild(script);
    } else {
      initializeCalendlyWidget();
    }

    return () => {
      const script = document.getElementById(scriptId);
      if (script && script.parentNode === document.body) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const serviceDetails = {
    Webentwicklung: {
      image: webImage,
      title: [
        <span className="text-blue-600">Website</span>,
        " erstellen lassen in Wien",
      ],
      description: `
      Unsere Webdesign-Agentur in Wien nutzt einen ganzheitlichen Ansatz für Websites. Zuerst analysieren wir gründlich, was Sie brauchen und wer Ihre Zielgruppe ist. So erstellen wir ein Webdesign, das genau zu Ihrer Marke passt. Ihre Wünsche und Ziele sind uns dabei sehr wichtig.\n\n
     Wir haben erfahrene Webdesigner in Wien. Sie verwenden neueste Technologien und bewährte Methoden, um Ihre Webseite effizient zu machen. Vom ersten Entwurf bis zur fertigen Webseite sind wir transparent. Wir sprechen regelmäßig mit Ihnen. So sorgen wir dafür, dass Ihre Webseite gut aussieht, Ihre Ziele erfüllt und Ihre Besucher begeistert.`,

      items: [
        {
          title: "→ Maßgeschneidertes Webdesign *",
          content:
            "Bei Webdesign Wien wissen wir, dass jede Website einzigartig ist. Unsere Experten analysieren zuerst Ihre Anforderungen gründlich. Danach erstellen sie ein speziell für Sie zugeschnittenes Webdesign. Dieses Design stellt Ihre Marke perfekt dar.",
        },
        {
          title: "→ Effiziente Entwicklung *",
          content:
            "Unsere Webdesigner in Wien setzen die neuesten Technologien ein. Sie nutzen auch bewährte Methoden, um Ihre Website zu entwickeln. Der Entwicklungsprozess ist von der ersten Skizze bis zur endgültigen Umsetzung transparent. Wir kommunizieren auch regelmäßig mit Ihnen.",
        },
        {
          title: "→ Kontinuierliche Optimierung *",
          content:
            "Eine erfolgreiche Website ist nie komplett fertig. Unsere Webdesign-Agentur in Wien bietet laufende Unterstützung. Wir optimieren Ihre Website regelmäßig, um sicherzustellen, dass sie immer aktuell ist. So helfen wir Ihnen, die bestmöglichen Ergebnisse zu erzielen.",
        },
      ],
    },
    "Design & Branding": {
      image: designImage,
      title: [
        <span className="text-blue-600">Webdesigner</span>, // Blue text
        " in Wien",
      ],
      description: `
      Web Austria bietet maßgeschneiderte digitale Lösungen, die sowohl ästhetisch als auch funktional überzeugen. Unser Team erstellt Webseiten und Online-Shops, die Ihre Markenidentität perfekt widerspiegeln und Ihre Zielgruppe gezielt ansprechen.
\n\n
       Wir legen besonderen Wert auf modernes, responsives Webdesign, das auf allen Endgeräten optimal dargestellt wird. Von der ersten Konzeption bis zur finalen Umsetzung begleiten wir Sie in jedem Schritt, um eine Website zu entwickeln, die Ihre Ziele unterstützt und Ihre Online-Präsenz in Wien nachhaltig stärkt.

      `,
      items: [
        {
          title: "→ Responsive Design für alle Endgeräte ",
          content:
            "Bei Web Austria sorgen wir dafür, dass Ihre Website überall top aussieht. Unser responsives Design passt sich jedem Bildschirm an und sorgt für eine perfekte Darstellung, die Ihre Nutzer und Google lieben.",
        },
        {
          title: "→ SEO-freundliches Webdesign",
          content:
            "Schön allein reicht nicht – sichtbar wird Ihre Website mit uns! Wir verknüpfen Design mit SEO, damit du nicht nur überzeugst, sondern auch gefunden wirst. Schnelle Ladezeiten und klare Strukturen bringen Sie nach oben.",
        },
        {
          title: "→ Beste Benutzererfahrung",
          content:
            "Das UX/UI sollte intuitiv, klar und stilvoll gestaltet sein. Unser Fokus liegt in der UX/UI, damit die Nutzer gehalten werden und die Conversions steigen.",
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
        Als Agentur für Webdesign in Wien bieten wir maßgeschneiderte Lösungen für Ihren perfekten Online-Auftritt. Wir gestalten Websites, die nicht nur optisch ansprechend, sondern auch funktional und benutzerfreundlich sind. 
\n\n
        Unser Ziel: eine Website, die Ihre Marke repräsentiert, Kunden begeistert und Ihre Online-Präsenz nachhaltig stärkt. Mit uns als Partner profitieren Sie von innovativem Design, neuester Technologie und einem Service, der keine Wünsche offenlässt.

      `,
      items: [
        {
          title: "→ Smarteres Webdesign",
          content:
            "Unser Webdesign konzentriert sich auf intelligentes Design weit über die Oberfläche hinaus. Im Vordergrund steht strategisches und zielgerichtetes Design. ",
        },
        {
          title: "→ Begeisterung fürs Web",
          content:
            "Das Webdesign bedeutet uns nicht einfach, unsere Arbeit, sondern unsere Begeisterung. Man kann Enthusiasmus für innovative Designs, neueste Technologien und kreative Lösungen spüren – in jedem Projekt von uns. ",
        },
        {
          title: "→ Persönliche Betreuung",
          content:
            "Persönliche Betreuung steht bei uns an erster Stelle. Wir interessieren uns leidenschaftlich dafür, Ihre Vision und Ziele zu verstehen und Sie auf dem gesamten Weg zu unterstützen. ",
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
        {/* Prevent this clone from being indexed or followed */}
        <meta name="robots" content="noindex, nofollow" />

        <link rel="icon" href="../assets/images/svgweb.svg" />
        <title>Website erstellen lassen in Wien | Web Austria</title>

        {/* Canonical still points at the original page */}
        <link
          rel="canonical"
          href="https://www.web-austria.at/website-erstellen-lassen-wien/"
        />

        <meta
          name="description"
          content="Lassen Sie Ihre Website in Wien erstellen. Professionelle Webdesign-Dienstleistungen für beeindruckende und funktionale Websites."
        />

        {/* Microformats */}
        <link rel="profile" href="https://microformats.org/profile/h-card" />

        {/* Schema.org JSON-LD */}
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

        {/* Open Graph */}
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
        <meta
          property="og:url"
          content="https://www.web-austria.at/website-erstellen-lassen-wien/"
        />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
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

      <div>
        {/* Header */}
        <header className="bg-white "></header>

        <div className="lg:container lg:px-0 lg:gap-x-20 items-center flex flex-col lg:flex-row justify-between">
          <div className="lg:w-6/12">
            <Image src={websiteErstellen} alt="Website Erstellen " />
          </div>
          <div className="lg:w-6/12 px-4 lg:px-0 py-10 lg:py-0">
            <h1 className="md:text-5xl text-2xl md:mt-20 mt-0">
              Website erstellen lassen
            </h1>
            <div className="flex mt-4">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500">
                Digitaler Partner für Ihren Erfolg – Zertifizierter KMU Digital
                Consultant begleitet Sie in die Zukunft
              </p>
            </div>
            <div className="flex mt-4">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500">
                Individuelle Lösungen – Websites, die genau auf Ihre Ziele und
                Kunden abgestimmt sind
              </p>
            </div>
            <div className="flex mt-4">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500">
                Erfahrung, die zählt – Über 10 Jahre Expertise in Webdesign
                Online-Marketing
              </p>
            </div>
            <div className="flex mt-4">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500">
                Bewährte Qualität – Mehr als 99 % zufriedene Kunden empfehlen
                uns weiter
              </p>
            </div>

            <a href="/kontakt/" target="_blank" rel="noopener noreferrer">
              <button className="bg-[#2E2E2E] flex text-white my-10 py-3 px-6 lg:text-base text-sm rounded-sm transition duration-300">
                Reden wir miteinander{" "}
                <FaArrowRight className="text-white ml-4 mt-1" />
              </button>
            </a>
            <div className="flex md:gap-8 gap-4 ">
              <div>
                <Image src={Cert1} alt="Review 1" className="rounded-t-lg" />
              </div>
              <div>
                <Image src={Cert2} alt="Review 1" className="rounded-t-lg" />
              </div>
              <div>
                <Link target="blank" href="http://www.kmudigital.at/">
                  <Image src={Cert3} alt="Review 1" />
                </Link>
              </div>
              <div>
                <Image src={Cert4} alt="Review 1" />
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto  ">
          {/* Offer Section */}
          <div className=" mx-auto  py-10  md:py-28">
            {/* <Image src={logo3} alt="Web Austria Logo" className="mx-auto" /> */}
            <div className="md:flex justify-between items-start space-y-6 md:space-y-0 lg:gap-x-20">
              <div className="lg:w-6/12">
                <p className="text-sm text-blue-600 uppercase mb-2">
                  Unser Angebot
                </p>
                <h2 className="text-2xl md:text-4xl ">
                  {" "}
                  Webdesign in Wien – Mehr als nur eine Website
                </h2>
              </div>
              <p className="text-gray-700 lg:w-6/12 md:mt-10 mt-0 md:text-base text-sm">
                Seit 2016 gestalten wir bei Web Austria das Internet ein Stück
                besser, schneller und klarer – maßgeschneidertes Webdesign in
                Wien, für Wien. Unser Ziel ist es, ansprechende und funktionale
                Websites zu schaffen, die Unternehmen in Wien optimal
                präsentieren, ihre digitale Präsenz stärken und Besucher in
                treue Kunden verwandeln. Vertrauen Sie auf unser Know-how für
                modernes Webdesign, das Ihrem Business den nötigen Online-Erfolg
                bringt.
              </p>
            </div>
          </div>

          {/* Separator */}
          <div className="border-b border-gray-200 mb-10 container mx-auto hidden md:block"></div>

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

        <section className="bg-black lg:py-28 py-16 h-[400px] lg:h-[600px]">
          <div className="container flex lg:flex-row flex-col lg:items-end text-white">
            <div>
              <h2 className="text-2xl md:text-3xl">
                Ihr unverbindliches Beratungsgespräch
              </h2>
              <p className="pt-6 md:text-base md:w-10/12 text-sm">
                In nur 30 Minuten klären wir, wie Ihre Website sichtbarer wird
                und mehr Kunden anzieht. Klicken Sie rechts, um Ihren Termin zu
                vereinbaren.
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
        <div className="">
          <div className="bg-gray-100 md:py-28 py-16  lg:mt-28 mt-16">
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
                  Jede digitale Lösung beginnt mit den richtigen Werkzeugen. Wir
                  setzen auf bewährte und moderne Technologien, um Websites zu
                  entwickeln, die schnell, sicher und skalierbar sind. Egal wie
                  komplex Ihre Herausforderung ist – mit diesen Tools finden wir
                  die passende Lösung.
                </p>

                {/* Button */}
                <div className="text-center mt-2">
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
                      index < 6 ? "md:w-44 lg:w-40" : "md:w-36"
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

          <section className="bg-white md:py-20  md:pt-0 pt-0">
            <div className="max-w-7xl mx-auto px-4 mt-[40px] lg:mt-[120px]">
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
                  <div className="pt-6 space-y-6 md:text-xl order-1 md:order-2">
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
                            ? "Website erstellen lassen in Wien"
                            : service === "Design & Branding"
                            ? "Webdesigner in Wien"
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
                  <h2 className="md:text-4xl text-2xl md:pb-10 pb-0">
                    {serviceDetails[selectedService].title}
                  </h2>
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
                        <h2>
                          {details.title} - {serviceName}
                        </h2>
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

export default WebsiteErstellen;
