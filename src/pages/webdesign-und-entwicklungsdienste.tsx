import Image from "next/image";
import Link from "next/link";
import Review1 from "../../public/assets/images/reviews.png";
import Review2 from "../../public/assets/images/reviews2.png";
import Review3 from "../../public/assets/images/reviews3.png";
import logo3 from "../../public/assets/images/zuk.webp";
import { FaArrowRight } from "react-icons/fa";
import { useState } from "react";
import arnela from "../../public/assets/images/meriton1.png";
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
import webImage from "../../public/assets/images/home13.png";
import designImage from "../../public/assets/images/design.png";
import marketingImage from "../../public/assets/images/marketing.png";
import { FaStar } from "react-icons/fa";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Ekena1 from "../../public/assets/images/Ekena-Logo.png";
import Project1 from "../../public/assets/images/mark-ref.png";
import Project2 from "../../public/assets/images/osteopathie-home.png";
import Project3 from "../../public/assets/images/physio-home1.png";
import Project4 from "../../public/assets/images/alushaj-home.png";
import Project5 from "../../public/assets/images/notrufe-home.png";
import Project10 from "../../public/assets/images/ventum-home.png";
import { useRouter } from "next/router";
import Head from "next/head";

const ZurService = () => {
  const [showFinalForm, setShowFinalForm] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  type ServiceKey =
    | "Webentwicklung"
    | "Design & Branding"
    | "Digital Marketing";

  const [selectedService, setSelectedService] =
    useState<ServiceKey>("Webentwicklung");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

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
      title: [<span className="text-blue-600">Webdesigner</span>, " in Wien"],
      description: `
      Unsere Webdesigner in Wien sind Experten in kreativen Konzepten. Sie sprechen Ihre Zielgruppe an und kennen Designprinzipien sowie Trends gut. Ihre Websites sind ansprechend und funktional.\n\n
       Uns ist ein responsives Design wichtig. Dadurch sieht Ihre Website auf allen Geräten gut aus, egal ob Desktop, Tablet oder Smartphone. Ihre Website sieht immer professionell aus. Unsere Designer sorgen auch für barrierefreies Design, sodass Ihre Website für jeden zugänglich ist.
      `,
      items: [
        {
          title: "→ Kreative Gestaltung *",
          content:
            "Unsere Webdesigner in Wien sind Experten. Sie entwickeln kreative Konzepte, die Ihre Zielgruppe ansprechen. Sie haben ein tiefes Verständnis für Designprinzipien und kennen aktuelle Trends. Wir erstellen ansprechende und funktionale Websites.",
        },
        {
          title: "→ Responsive Design *",
          content:
            "Im Zeitalter mobiler Geräte ist ein responsives Design sehr wichtig. Unsere Webdesigner sorgen dafür, dass Ihre Website auf allen Geräten gut aussieht. Egal ob Desktop, Tablet oder Smartphone – Ihre Website wird überall gut funktionieren.",
        },
        {
          title: "→ Barrierefreie Zugänglichkeit *",
          content:
            "Wir achten darauf, dass Ihre Website für jeden zugänglich ist. Unsere Webdesigner verwenden barrierefreie Designs. So können Menschen mit verschiedenen Bedürfnissen Ihre Website leicht nutzen.",
        },
      ],
    },
    "Digital Marketing": {
      image: marketingImage,
      title: [<span className="text-blue-600">Agentur</span>, " für Webdesign"],
      description: `
        Unsere Webdesign-Agentur bietet einen umfassenden Service für Ihre Online-Präsenz an. Wir kümmern uns um Konzeption, Design und Entwicklung. In Wien sind wir Ihre Partner für erfolgreiches Webdesign. Unsere Agentur verfügt über viel technisches Know-how.\n\n
        Wir verwenden aktuelle Tools und Frameworks. Damit erstellen wir starke und anpassbare Websites, die zu Ihrem Unternehmen passen. Die Betreuung ist individuell und auf den Kunden ausgerichtet. Wir arbeiten eng mit Ihnen zusammen. So setzen wir Ihre Vision um und helfen Ihnen, Ihre Ziele zu erreichen.
      `,
      items: [
        {
          title: "→ Ganzheitlicher Ansatz *",
          content:
            "Unsere Webdesign-Agentur bietet einen umfassenden Service. Wir kümmern uns um jeden Teil Ihrer Online-Präsenz. Dies umfasst Planung, Design und Entwicklung. In Wien sind wir Ihr zuverlässiger Partner für erfolgreiches Webdesign",
        },
        {
          title: "→ Technologische Expertise *",
          content:
            "Unsere Webdesign-Agentur befindet sich in Wien. Wir haben viel technisches Know-how. Wir verwenden aktuelle Tools und Frameworks. So entwickeln wir starke und erweiterbare Websites. Diese Websites erfüllen die Bedürfnisse Ihres Unternehmens.",
        },
        {
          title: "→ Kundenorientierte Betreuung *",
          content:
            "Jede Webseite ist besonders und hat spezifische Bedürfnisse. Deswegen bieten wir maßgeschneiderten und kundenfokussierten Service. Unsere Agentur kooperiert eng mit Ihnen. Wir möchten Ihre Vision umsetzen und Ihnen helfen, Ihre Ziele zu erreichen.",
        },
      ],
    },
  };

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
  ];

  const [selectedCategory, setSelectedCategory] = useState("Alles");

  const filteredProjects =
    selectedCategory === "Alles"
      ? projects
      : projects.filter((project) =>
          project.category.split(", ").includes(selectedCategory)
        );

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
      service_id: "123",
      template_id: "123",
      user_id: "123",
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
          setShowAlert(true);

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

  return (
    <div>
      <Head>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link
          rel="canonical"
          href="https://www.web-austria.at/webdesign-und-entwicklungsdienste/"
        />
        <title>Webdesign & Entwicklung – Ihre digitale Lösung in Wien</title>
        <meta
          name="description"
          content="Erfahren Sie mehr über Website erstellen lassen in Wien – Webagentur in Wien für professionelle Lösungen."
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
          content="https://www.web-austria.at/webdesign-und-entwicklungsdienste/"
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
      <header className="bg-white "></header>
      <div className="w-full">
        <main className="w-full max-w-7xl mx-auto py-10">
          <div className="container md:pt-20">
            <h1 className="md:text-5xl text-3xl md:mt-10 text-center">
              Mit uns in die <span className="text-blue-800">digitale</span>{" "}
              <br></br>Zukunft
            </h1>
            <p className="text-gray-500 md:mt-8 text-center md:text-lg">
              Ihre Komplettlösung für digitale Transformation und Wachstum
            </p>

            {/* Call to Action Section */}
            <section className="mt-8 flex items-center md:text-base text-sm justify-center gap-2 md:gap-6 md:px-4">
              <a
                href="https://calendly.com/meshweb/telefonat-webaustria"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-black text-white py-3 px-6 rounded-sm whitespace-nowrap transition duration-300">
                  Kostenlose Beratung
                </button>
              </a>
              <Link href="tel:+436766559798">
                <button className="bg-gray-100 whitespace-nowrap text-black py-4 px-4 md:px-12 rounded-sm transition duration-300">
                  Jetzt anrufen
                </button>
              </Link>
            </section>
          </div>
        </main>
        <div className="w-full max-w-7xl mx-auto py-10 md:px-0 px-4">
          <div className="container">
            <Image src={logo3} alt="Web Austria Logo" />
          </div>
          <section className="text-center">
            {/* Review Images */}
            <div className="flex gap-4 justify-center mt-10">
              <Image
                src={Review1}
                alt="Review 1"
                width={118}
                height={80}
                className="object-cover rounded-t-lg"
              />
              <Image
                src={Review2}
                alt="Review 2"
                width={118}
                height={80}
                className="object-cover rounded-t-lg"
              />
              <Image
                src={Review3}
                alt="Review 3"
                width={118}
                height={80}
                className="object-cover rounded-t-lg"
              />
            </div>
            <div className="flex justify-center items-center gap-2 mt-6">
              <span className="text-gray-500 font-medium md:text-sm">4.8</span>
              <div className="flex items-center text-orange-700">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
            </div>
            <p className="text-gray-500 font-medium mt-2 text-sm">
              37 <span className="font-normal uppercase">reviews</span>
            </p>
          </section>
          <a
            href="https://calendly.com/meshweb/telefonat-webaustria"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex justify-center md:mt-10 mt-6">
              <button className="bg-[#F1F3FF] text-black text-sm md:text-base px-6 py-3 rounded-full font-normal  flex items-center gap-2 transition duration-300 whitespace-nowrap ">
                Lassen Sie sich kostenlos beraten
                <FaArrowRight className="text-black" />
              </button>
            </div>
          </a>
        </div>
        <div className="">
          <div className="relative overflow-hidden pb-20">
            <div className="absolute top-0 left-0 w-full h-full flex items-center">
              <div className="whitespace-nowrap animate-text-move flex">
                <span className="md:text-6xl text-2xl font-normal text-black  whitespace-nowrap">
                  Marketing <span className="text-yellow-500">-</span> Design{" "}
                  <span className="text-blue-800">-</span> Development
                </span>
                <span className="md:text-6xl text-2xl font-normal text-black  whitespace-nowrap ml-10">
                  <span className="text-green-500">-</span> Marketing{" "}
                  <span className="text-yellow-500">-</span> Design{" "}
                  <span className="text-blue-800">-</span> Development
                </span>

                <span className="md:text-6xl text-2xl font-normal text-black  whitespace-nowrap ml-10">
                  <span className="text-green-500">-</span> Marketing{" "}
                  <span className="text-yellow-500">-</span> Design{" "}
                  <span className="text-blue-800">-</span> Development
                </span>
                <span className="md:text-6xl text-2xl font-normal text-black  whitespace-nowrap ml-10">
                  <span className="text-green-500">-</span> marketing{" "}
                  <span className="text-yellow-500">-</span> Design{" "}
                  <span className="text-blue-800">-</span> Development{" "}
                </span>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .animate-text-move {
            display: flex;
            animation: text-move 30s linear infinite;
          }

          @keyframes text-move {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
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

        <section className="max-w-7xl mx-auto flex flex-col md:px-0 px-4 lg:flex-row items-center justify-between md:py-10 py-10 bg-gray-50">
          {/* Text Section */}
          <div className="">
            <p className="text-base md:text-3xl mb-4">
              <span className="text-sm uppercase text-blue-600 pr-4">
                Unsere Mission
              </span>
              Unsere Mission ist es, Unternehmen<br></br> eine vollumfängliche
              digitale Lösung aus einer<br></br> Hand zu bieten. Wir kümmern uns
              um alle<br></br> Aspekte der digitalen Transformation – von der
              <br></br>
              Erneuerung der Online-Präsenz bis zur<br></br> Digitalisierung und
              Automatisierung interner<br></br> Prozesse.
            </p>
          </div>

          {/* Image Section */}
          <div className="relative  mt-4 lg:mt-0">
            <Image src={arnela} alt="Arnela" className=" shadow-lg" />

            <div className="absolute bottom-0 w-full h-1/5 bg-black/50 backdrop-blur-sm rounded-b-lg flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-lg font-semibold">Meriton Shurdhani</p>
                <p className="text-sm">CEO & Founder / Web Austria</p>
              </div>
            </div>
          </div>
        </section>

        <section className="md:py-10 max-w-7xl mx-auto ">
          <div className="border border-b border-gray-200 mb-10 md:mx-10"></div>
          <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-[#F8F9FF]">
              <img
                src="/assets/images/messages-2.svg"
                alt="Globe Icon"
                className="w-6 h-6 text-[#7C3DFF]"
              />
              <h4 className="md:text-lg text-base font-normal mt-4">
                Erstgespräch
              </h4>
              <p className="text-gray-500 mt-2">
                Identifizieren Sie gemeinsam mit uns Ihre digitalen
                Herausforderungen und skizzieren Sie Lösungswege.
              </p>
            </div>
            <div className="p-6 bg-[#F8F9FF]">
              <img
                src="/assets/images/calendar-tick.svg"
                alt="Globe Icon"
                className="w-6 h-6 text-[#7C3DFF]"
              />
              <h4 className="md:text-lg text-base font-normal mt-4">
                Budgetbesprechung
              </h4>
              <p className="text-gray-500 mt-2">
                Wir besprechen und planen effiziente Wege zur Realisierung Ihres
                Projekts, abgestimmt auf Ihr Budget.
              </p>
            </div>
            <div className="p-6 bg-[#F8F9FF]">
              <img
                src="/assets/images/clipboard-tick.svg"
                alt="Globe Icon"
                className="w-6 h-6 text-[#7C3DFF]"
              />
              <h4 className="md:text-lg text-base font-normal mt-4">
                Projektumsetzung
              </h4>
              <p className="text-gray-500 mt-2">
                Wir setzen Ihr Projekt wie vereinbart um und bleiben im
                ständigen Austausch, für eine reibungslose Realisierung.
              </p>
            </div>
            <div className="p-6 bg-[#F8F9FF]">
              <img
                src="/assets/images/like-shapes.svg"
                alt="Globe Icon"
                className="w-6 h-6 text-[#7C3DFF]"
              />
              <h4 className="md:text-lg text-base font-normal mt-4">
                Zusammenarbeit
              </h4>
              <p className="text-gray-500 mt-2">
                Wir als Ihr digitaler Partner sichern wir durch kontinuierliche
                Betreuung Ihren langfristigen Erfolg..
              </p>
            </div>
          </div>
        </section>

        <section className=" md:py-20 py-16  px-4 max-w-7xl mx-auto ">
          <p className=" uppercase text-sm">Unsere Projekte</p>
          <h2 className="text-4xl  mb-8">
            Erkunden Sie unsere{" "}
            <span className="text-green-400">Projekte.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <Link href={project.url} key={project.id}>
                <div className="bg-white  transition-transform transform hover:scale-105 rounded-lg cursor-pointer">
                  <div className="flex items-center">
                    <Image
                      src={project.image}
                      alt={project.title}
                      className="w-full h-96  object-cover rounded-lg"
                    />
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600 mb-2">
                        {project.category}
                      </p>
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section>
          <div className="max-w-7xl mx-auto py-10  md:py-10 md:px-0">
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
                  Vertrauen und Persönlichkeit. Ein großes Danke an das Team von
                  Web Austria für die kreative und unermüdliche Begleitung auf
                  diesem Weg. Wir freuen uns auf alles, was noch kommt –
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
                  unserer Marke passt. Die Zusammenarbeit war unkompliziert und
                  professionell – alles lief reibungslos. Besonders stark war
                  die SEO-Strategie: Unsere Sichtbarkeit bei Google ist seit dem
                  Relaunch deutlich gestiegen. Danke für die tolle Arbeit!“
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
                  "Unsere Investition in eine Website durch Web-Austria hat sich
                  mehr als ausgezahlt. Zwar liegen die Kosten etwas über dem
                  Durchschnitt, aber der WOW-Effekt unserer neuen Online-Präsenz
                  ist unübertroffen. Unsere Website sticht nun deutlich aus der
                  Masse heraus, ein echter Gewinn für unser Unternehmen."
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
                  unsere Website nicht wider, was unser Unternehmen einzigartig
                  macht. Erst durch ihre Expertise erkannten wir, wie wichtig
                  eine repräsentative Online-Präsenz ist. Jetzt ist unsere
                  Website sowohl optisch als auch inhaltlich auf einem
                  Top-Niveau und repräsentiert perfekt unsere Werte und unser
                  Angebot."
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
                  "Als neugegründetes Unternehmen waren wir uns unsicher, welche
                  Schritte für eine erfolgreiche Markenpräsenz notwendig sind.
                  Die Beratung und Umsetzung durch Meriton von Web-Austria war
                  erstklassig. Von unserem Logo bis zur Website wurde alles
                  perfekt realisiert, sodass wir uns optimal am Markt
                  positionieren können."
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
                  "Trotz meiner langjährigen Erfahrung in der Branche fehlte es
                  mir an einem erkennbaren Namen, einem Logo und einer
                  Online-Präsenz. Dank Web-Austria habe ich jetzt nicht nur ein
                  einprägsames Branding, sondern auch eine beeindruckende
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
                Nutzen Sie unseren groben Preisrechner, um eine erste Schätzung
                der Kosten <br></br> für Ihr digitales Projekt zu erhalten.
              </p>
              <p className="text-sm md:text-lg mb-2 text-gray-600">
                Wählen Sie einfach die Art des Projekts, den gewünschten
                Funktionsumfang<br></br> und eventuelle zusätzliche
                Dienstleistungen aus und passen Sie den<br></br> Zeitrahmen für
                die Umsetzung an. Bitte beachten Sie, dass dies eine<br></br>{" "}
                vorläufige Kostenschätzung ist, die Ihnen einen ersten Überblick
                verschaffen<br></br> soll. Für ein detailliertes Angebot
                kontaktieren Sie uns bitte direkt.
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
                      <option value="other">Digitale Marketingkampagne</option>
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
      </div>
    </div>
  );
};

export default ZurService;
