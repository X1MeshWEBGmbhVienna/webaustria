import Image from "next/image";
import Link from "next/link";
import img1 from "../../public/assets/images/image1.jpg";
import img2 from "../../public/assets/images/image2.jpg";
import img3 from "../../public/assets/images/image3.jpg";
import img4 from "../../public/assets/images/image4.jpg";
import img5 from "../../public/assets/images/image5.jpg";
import img6 from "../../public/assets/images/image6.jpg";
import besarSeo from "../../public/assets/images/besar-seo.webp";
import click from "../../public/assets/images/check-circle.png";
import Cert1 from "../../public/assets/images/cert-1.png";
import Cert2 from "../../public/assets/images/cert-3.png";
import Cert3 from "../../public/assets/images/cert-2.png";
import Cert4 from "../../public/assets/images/cert-4.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Ekena1 from "../../public/assets/images/Ekena-Logo.png";
import img7 from "../../public/assets/images/image7.jpg";
import { useState } from "react";
import arnela from "../../public/assets/images/seo12.png";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";
import Claudia1 from "../../public/assets/images/claudia1.svg";
import Michael1 from "../../public/assets/images/michael1.svg";
import Wolf1 from "../../public/assets/images/wolf1.svg";
import Stars from "../../public/assets/images/stars.svg";
import Jay1 from "../../public/assets/images/jay1.svg";
import webImage from "../../public/assets/images/home13.png";
import Mark from "../../public/assets/images/marku1.png";
import Mark1 from "../../public/assets/images/mark-logo.svg";
import webImage2 from "../../public/assets/images/sheribane-besar.webp";
import designImage from "../../public/assets/images/design.png";
import marketingImage from "../../public/assets/images/marketing.png";
import Head from "next/head";
import { GetServerSideProps } from "next";
import CalendlyPopup from "@/components/CalendlyPopup";
import { useRouter } from "next/router";
import { FaArrowRight } from "react-icons/fa";

const Seo = ({ latestPosts }: { latestPosts: any[] }) => {
  const industries = [
    { title: "SEMrush", image: "/assets/images/semrush.png" },
    { title: "Google Console", image: "/assets/images/google-console.png" },
    { title: "Ahrefs", image: "/assets/images/ahrefs.png" },
    { title: "Screaming Frog", image: "/assets/images/screaming-frog.png" },
    { title: "Moz Pro", image: "/assets/images/moz-pro.png" },
  ];

  const steps = [
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">01</span> Professionelle
          SEO-Optimierung für E-Shops
        </>
      ),
      description:
        "E-Commerce-Shops profitieren erheblich von einer starken Sichtbarkeit in den Suchmaschinenergebnissen. Als unverzichtbarer Vertriebskanal – neben Social-Media-Plattformen – trägt SEO entscheidend zum Umsatzwachstum bei. Für Unternehmen, die nicht in bezahlte Anzeigen investieren möchten oder sich einen Vorsprung vor der Konkurrenz sichern wollen, ist professionelle Suchmaschinenoptimierung essenziell.",
      image: "/assets/images/illustration-25.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">02</span>Lokale SEO-Lösungen
          für regionale Unternehmen
        </>
      ),
      description:
        "Sie führen ein stationäres Geschäft oder bieten Dienstleistungen in einer bestimmten Region an? Verlassen Sie sich nicht allein auf Mundpropaganda – mit lokaler SEO erweitern Sie gezielt Ihren Kundenkreis und erhöhen Ihre Reichweite. Mesh WEB versteht die Feinheiten des deutschen Local SEO und hilft Ihnen dabei, Ihr Geschäft in den lokalen Suchergebnissen optimal zu präsentieren.",
      image: "/assets/images/illustration-26.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">03</span> SEO für
          Großunternehmen
        </>
      ),
      description:
        "Ein herausragendes Suchmaschinenranking im B2B-Bereich kann neue Umsatzpotenziale erschließen und die Markenbekanntheit nachhaltig steigern. Mit unserer langjährigen Expertise steht Mesh WEB Großunternehmen zur Seite, um Wachstum und Sichtbarkeit in diesem kompetitiven Umfeld zu fördern.",
      image: "/assets/images/illustration-27.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">04</span> Effektive SEO für
          Dienstleistungen
        </>
      ),
      description:
        "Bieten Sie Ihre Dienstleistungen online an? Eine optimierte Positionierung in den Suchmaschinenergebnissen ist unerlässlich, um die Sichtbarkeit Ihrer Angebote zu maximieren. Ganz gleich, ob es sich um Schädlingsbekämpfung, Beratung oder andere Dienstleistungen handelt – ein starkes Ranking führt direkt zu mehr Traffic.",
      image: "/assets/images/illustration-28.webp",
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
        "Warum ",
        <span className="text-blue-600">SEO</span>,
        " unerlässlich für dein Unternehmen ist",
      ],
      description: `
     In der digitalen Welt von heute ist eine Website allein nicht genug. Es ist wichtig, dass sie auch gefunden wird. SEO, oder Suchmaschinenoptimierung, macht deine Website sichtbar. Es hilft dir, deine Konkurrenz in den Suchergebnissen zu überholen. Unsere SEO-Agentur in Wien zeigt dir, wie du dein Ranking verbessern kannst. So generierst du mehr qualifizierten Traffic..`,

      items: [
        {
          title: "→ Mehr Traffic, mehr Chancen",
          content:
            "Durch höhere Rankings in den Suchmaschinen ziehst du mehr Besucher an. Doch es geht nicht nur um Quantität – es geht um Qualität. Wir helfen dir, Traffic zu generieren, der wirklich zu deinem Geschäft passt und die Konversionsraten steigert",
        },
        {
          title: "→ Bessere Benutzererfahrung",
          content:
            "SEO ist nicht nur für Suchmaschinen wichtig. Es verbessert auch die Benutzererfahrung auf deiner Website. Eine gut strukturierte, schnelle und benutzerfreundliche Website fördert die Zufriedenheit deiner Besucher. Sie erhöht auch ihre Bereitschaft, zu konvertieren.",
        },
        {
          title: "→ Langfristiger Erfolg",
          content:
            "Gutes Design entwickelt sich ständig weiter. Unsere Grafikdesign-Agentur in Wien bietet dir dauerhafte Unterstützung. Wir sorgen mi Bezahlte Werbekampagnen enden, wenn das Budget erschöpft ist. Im Gegensatz dazu bietet SEO nachhaltige Ergebnisse. Diese Ergebnisse bringen deinem Unternehmen langfristige Vorteile. Investiere in eine kontinuierliche SEO-Strategie. So profitierst du dauerhaft von den Vorteilen.",
        },
      ],
    },
    "Design & Branding": {
      image: designImage,
      title: [
        "Unser ", // Normal text
        <span className="text-blue-600">Prozess – Transparent</span>, // Blue text
        " und ergebnisorientiert", // Normal text
      ],
      description: `
Erfahre, wie wir bei unserer SEO-Agentur in Wien arbeiten, um die besten Ergebnisse für unsere Kunden zu erzielen. Unser Prozess ist transparent, messbar und immer auf die spezifischen Ziele deines Unternehmens ausgerichtet.
      `,
      items: [
        {
          title: "→ Initial Audit ",
          content:
            "Jede SEO-Strategie beginnt mit einem umfassenden Audit deiner Website. Wir identifizieren technische Probleme, Content-Lücken und Optimierungsmöglichkeiten, um einen klaren Plan für die Verbesserung deiner Website zu erstellen",
        },
        {
          title: "→ Strategie und Implementierung ",
          content:
            "Basierend auf dem Audit entwickeln wir eine maßgeschneiderte SEO-Strategie. Wir setzen gezielte Maßnahmen um, von On-Page-Optimierungen bis hin zu Linkbuilding, um deine Sichtbarkeit und Rankings zu verbessern.",
        },
        {
          title: "→ Monitoring und Anpassung",
          content:
            "SEO ist ein kontinuierlicher Prozess. Wir überwachen ständig die Performance deiner Website. Unsere Strategien passen wir an, um auf Änderungen in den Algorithmen der Suchmaschinen zu reagieren. Außerdem reagieren wir auf Veränderungen im Marktverhalten.",
        },
      ],
    },
    "Digital Marketing": {
      image: marketingImage,
      title: [
        <span className="text-blue-600">Erfolgsgeschichten</span>, // Blue text
        " unserer Kunden", // Normal text
      ],
      description: `
    
Unsere Ergebnisse sprechen für sich. Schau dir an, wie wir geholfen haben. Wir haben anderen Unternehmen in Wien geholfen, ihre SEO-Ziele zu erreichen. Sie konnten ihre Online-Präsenz signifikant verbessern.
      `,
      items: [
        {
          title: "→ Fallstudien",
          content:
            "In unseren detaillierten Fallstudien erfährst du, wie spezifische Herausforderungen gemeistert und beeindruckende Ergebnisse erzielt wurden. Diese Geschichten veranschaulichen, wie wir maßgeschneiderte Lösungen für jedes Geschäft bieten.",
        },
        {
          title: "→ Testimonials",
          content:
            "Höre direkt von unseren Kunden, wie unsere SEO-Dienstleistungen ihr Geschäft transformiert haben. Ihre Erfahrungen unterstreichen unser Engagement für Exzellenz und Kundenzufriedenheit.",
        },
        {
          title: "→ Messbare Erfolgeg",
          content:
            "Wir sind stolz darauf, messbare Ergebnisse zu liefern, die den Erfolg unserer SEO-Strategien bestätigen. Von verbesserten Rankings bis hin zu gesteigertem Traffic und höheren Konversionsraten – wir zeigen dir, was SEO bewirken kann.",
        },
      ],
    },
  };

  return (
    <>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/seo-wien/" />
        <title>SEO-Agentur Wien | Web Austria</title>
        <meta
          name="description"
          content="Steigere die Sichtbarkeit deiner Marke mit unserer SEO-Agentur in Wien. Individuelle Lösungen für mehr Leads."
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
          content="https://www.web-austria.at/seo-wien/"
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
            <Image src={besarSeo} alt="Homepage erstellen lassen" />
          </div>
          <div className="lg:w-6/12 px-4 lg:px-0 py-10 lg:py-0">
            <h1 className="md:text-5xl text-2xl md:mt-20 mt-0">
              SEO Agentur Wien
            </h1>
            <div className="flex mt-4 ">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 ">
                Zertifizierter KMU Digital Consultant – Ihr Partner für die
                digitale Transformation
              </p>
            </div>
            <div className="flex mt-4 ">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 ">
                Maßgeschneiderte SEO-Lösungen – Strategien, die genau auf Ihr
                Unternehmen und Ihre Zielgruppe abgestimmt sind
              </p>
            </div>
            <div className="flex mt-4 ">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 ">
                Langjährige Branchenerfahrung – Mehr als 10 Jahre Erfolg in
                Webdesign und Online - Marketing
              </p>
            </div>
            <div className="flex mt-4 ">
              <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
              <p className="text-gray-500 pt-1 ">
                Zufriedene Kunden – Über 99% unserer Kunden empfehlen uns weiter{" "}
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
                <Image src={Cert1} alt="Review 1" />
              </div>
              <div>
                <Image src={Cert2} alt="Review 1" />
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

        <div className="w-full">
          <div className="container mx-auto  md:px-8 py-10 md:py-20">
            <div className="md:flex justify-between items-start mt-10 space-y-6 md:space-y-0 lg:gap-x-4">
              <div>
                <p className="text-sm text-blue-600 uppercase">
                  Unsere SEO-Dienstleistungen
                </p>
                <h3 className="md:text-4xl text-2xl mt-2">
                  Suchmaschinenoptimierung in Wien
                </h3>
              </div>
              <p className="text-gray-700 mt-10 md:ml-4 md:text-base text-sm">
                Als erfahrene SEO-Agentur in Wien sorgen wir dafür, dass Ihre
                Produkte, Dienstleistungen und Botschaften genau dort sichtbar
                werden, wo sie überzeugen und begeistern. Mit maßgeschneiderten
                Marketingstrategien, persönlicher Beratung, datengetriebenem
                Feingefühl und einer professionellen Omnichannel-Umsetzung
                bieten wir Lösungen, die perfekt auf Ihre individuellen
                Anforderungen zugeschnitten sind.
              </p>
            </div>
          </div>
          <div className="border-b border-gray-200 mb-10 max-w-7xl mx-auto hidden md:block"></div>

          {/* Services Section */}
          <section className="container mx-auto  md:py-10 md:pb-20 pb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/pen-tool.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4">
                  Keyword-Analysen{" "}
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Durch gezielte Keyword-Analysen identifizieren wir relevante
                  Suchbegriffe und bewerten deren Potenziale im SEO-Wettbewerb.
                  Auf dieser Basis entwickeln wir präzise Strategien zur
                  Erstellung und Optimierung von Content, der genau Ihre
                  Zielgruppe anspricht.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/color-swatch.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4 whitespace-nowrap">
                  Content-Optimierung
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Bei der Optimierung von Content legen wir den Fokus auf zwei
                  zentrale Aspekte: die Suchmaschine und die Nutzer. Wir
                  schaffen Content mit maximalem Mehrwert – von fundierter
                  inhaltlicher Expertise bis hin zum semantischen Feinschliff.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/ruler&pen.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4">
                  User Experience
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Unsere Strategien kombinieren Conversion-orientierte Elemente
                  mit einer hervorragenden Usability. Ziel ist eine intuitive
                  User Experience, die relevante Nutzersignale generiert und
                  dadurch positiv auf das Suchmaschinenranking einwirkt.
                </p>
              </div>
              <div className="p-6 bg-[#F8F9FF]">
                <img
                  src="/assets/images/paintbucket.svg"
                  alt="Globe Icon"
                  className="w-6 h-6 text-[#7C3DFF]"
                />
                <h3 className="md:text-lg text-base font-normal mt-4">
                  Technisches SEO
                </h3>
                <p className="text-gray-500 mt-2 text-sm">
                  Im Rahmen einer SEO-Analyse crawlen wir Ihre Domain und prüfen
                  technische Faktoren: Suchmaschinenfreundlichen URLs,
                  Ladezeiten, Optimierung des Quellcodes etc. Darauf aufbauend
                  erstellen wir einen Maßnahmenplan für Ihre Website.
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
            <Image src={webImage2} alt="test" />
          </div>
        </section>

        <div className=" ">
          <div className="bg-gray-100 lg:py-28 py-10 ">
            <div className="container mx-auto lg:px-16 px-2">
              {/* Header */}
              <div className="text-center mb-16">
                <p className="text-sm text-blue-800 uppercase">
                  Tools die wir täglich nutzen
                </p>
                <p className="md:text-4xl text-2xl mb-4">
                  SEO-Tools, die wir verwenden
                </p>
                <p className="md:text-base  lg:w-7/12 text-sm mx-auto text-[#353546] mt-4">
                  Erlebe mit uns die Vielfalt der Programmiersprachen und Tools,
                  die wir nutzen, um innovative Lösungen zu entwickeln und
                  komplexe Herausforderungen zu meistern.
                </p>
                {/* Button */}
                <div className="text-center mt-4">
                  <div className="">
                    <CalendlyPopup />
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-4 lg:px-20">
                {industries.map((industry) => (
                  <div
                    key={industry.title}
                    className="bg-white rounded-lg p-2 gap-4 md:w-[180px] whitespace-nowrap flex flex-row items-center justify-center space-y-2 hover:bg-gray-50 transition duration-300"
                  >
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      width={23}
                      height={23}
                      className="rounded-sm"
                    />
                    <p className="text-base text-center mt-0">
                      {industry.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <section className="bg-white md:py-28 py-10">
            <div className="max-w-7xl mx-auto px-4">
              <p className="text-sm mb-2 font-normal uppercase">
                Ihre SEO-Agentur in Wien
              </p>
              <p className="md:-4xl text-2xl md:mb-12 mb-6">
                SEO-Lösungen, perfekt abgestimmt auf Ihre Bedürfnisse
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
                        className={`cursor-pointer p-4 transition-all duration-300 ${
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
                  ist es, in unserer SEO-Agentur in Wien zu verstehen, dass
                  Suchmaschinenoptimierung mehr ist als nur Rankings. Es geht
                  darum, echte Geschäftsergebnisse zu erzielen und dein
                  Unternehmen zum Wachsen zu bringen. Wir setzen auf
                  langfristige Partnerschaften und sind stolz darauf, unsere
                  Kunden auf ihrem Weg zum Erfolg zu begleiten.
                </p>
              </div>

              {/* Image Section */}
              <div className="relative md:mr-10 mt-4 lg:mt-0">
                <Image src={arnela} alt="Arnela" className=" shadow-lg" />

                <div className="absolute bottom-0 w-full h-1/5 bg-black/50 backdrop-blur-sm rounded-b-lg flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-lg font-semibold">Endrit Loshi</p>
                    <p className="text-sm">Projektmanager / Web Austria</p>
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
                  <div className="pt-6 space-y-6 md:text-xl order-1 md:order-2">
                    <p
                      className={`cursor-pointer text-white md:whitespace-nowrap ${
                        selectedService === "Webentwicklung" ? "font-bold" : ""
                      }`}
                      onClick={() => setSelectedService("Webentwicklung")}
                    >
                      Warum SEO unerlässlich für dein Unternehmen ist
                    </p>
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Design & Branding"
                          ? "font-bold"
                          : ""
                      }`}
                      onClick={() => setSelectedService("Design & Branding")}
                    >
                      Unser Prozess – Transparent und ergebnisorientiert
                    </p>
                    <p
                      className={`cursor-pointer text-white ${
                        selectedService === "Digital Marketing"
                          ? "font-bold"
                          : ""
                      }`}
                      onClick={() => setSelectedService("Digital Marketing")}
                    >
                      Erfolgsgeschichten unserer Kunden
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

export default Seo;
