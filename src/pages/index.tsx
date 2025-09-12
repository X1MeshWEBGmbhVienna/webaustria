import type { NextPage } from "next";
import Head from "next/head";
import Image from "next/image";
import Review1 from "../../public/assets/images/reviews.png";
import Review2 from "../../public/assets/images/reviews2.png";
import Review3 from "../../public/assets/images/reviews3.png";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import img1 from "../../public/assets/images/image1.jpg";
import img2 from "../../public/assets/images/image2.jpg";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Ekena1 from "../../public/assets/images/Ekena-Logo.png";
import img3 from "../../public/assets/images/image3.jpg";
import img4 from "../../public/assets/images/image4.jpg";
import img5 from "../../public/assets/images/image5.jpg";
import img6 from "../../public/assets/images/image6.jpg";
import img7 from "../../public/assets/images/image7.jpg";
import webImage from "../../public/assets/images/homeservice.png";
import designImage from "../../public/assets/images/design.png";
import marketingImage from "../../public/assets/images/marketing.png";
import { useEffect, useState } from "react";
import { getYouTubeId, getYouTubeThumb } from "../../utils/youtube";
import Jay from "../../public/assets/images/jay.png";
import Claudia from "../../public/assets/images/claudia.png";
import Micheal from "../../public/assets/images/micheal.png";
import Wolf from "../../public/assets/images/wolf.png";
import Claudia1 from "../../public/assets/images/claudia1.svg";
import Michael1 from "../../public/assets/images/michael1.svg";
import Wolf1 from "../../public/assets/images/wolf1.svg";
import { GetServerSideProps } from "next";
import Stars from "../../public/assets/images/stars.svg";
import Jay1 from "../../public/assets/images/jay1.svg";
import "react-datepicker/dist/react-datepicker.css";
import click from "../../public/assets/images/check-circle.png";
import logo from "../../public/assets/images/home-new11.png";
import home1 from "../../public/assets/images/home-12.png";
import { useRouter } from "next/router";
import Cert1 from "../../public/assets/images/cert11.svg";
import Cert2 from "../../public/assets/images/cert22.svg";
import Cert3 from "../../public/assets/images/new-kmu.svg";
import Cert4 from "../../public/assets/images/cert44.svg";
import Mark from "../../public/assets/images/marku1.png";
import Mark1 from "../../public/assets/images/mark-logo.svg";

const Home: NextPage<{ latestPosts: any[] }> = ({ latestPosts }) => {
  type ServiceKey =
    | "Webentwicklung"
    | "Design & Branding"
    | "Digital Marketing";

  const [selectedService, setSelectedService] =
    useState<ServiceKey>("Webentwicklung");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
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

  const videoUrl = "https://youtu.be/8cmEpzDO2QY";
  const videoId = getYouTubeId(videoUrl);

  const industries = [
    { title: "Gastronomie", image: "/assets/images/gastronomie.png" },
    { title: "Finanzen", image: "/assets/images/finanzen.png" },

    { title: "Gesundheit", image: "/assets/images/gesundheit.png" },
    { title: "Bau", image: "/assets/images/bau.png" },
    { title: "E-Commerce", image: "/assets/images/e-commerce.png" },
    { title: "Immobilien", image: "/assets/images/immobilien.png" },
  ];

  const staticPost = {
    id: 0,
    title: "Webdesign Österreich",
    slug: "webdesign-oesterreich",
    date: "2025-07-14",
    category: "Entwicklung",
    image: "/assets/images/blog11.png", // Local asset path!
    excerpt: "Warum gutes Design für Unternehmen unverzichtbar ist...",
  };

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
      title: [
        <span className="text-blue-600">Agentur</span>, // Blue text
        " für Webdesign",
      ],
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
        "In der Produktgestaltung hauchen wir Ihren Visionen Leben ein. Mit unserer kreativen und technischen Expertise entsteht ein attraktives digitales Produkt. Unsere funktionale und ästhetische Ausrichtung hat das Potenzial, potenzielle Nutzer in treue Kunden zu verwandeln.",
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
        "Hier setzen wir das visualisierte Produktkonzept in die Realität um. Wir wählen die passende Technologie sorgfältig aus und legen Wert darauf, dass sie zukunftsfähig ist und Raum für künftige Verbesserungen Ihres Produkts bietet.",
      image: "/assets/images/illustration-4.webp",
    },
    {
      title: (
        <>
          <span className="text-sm pr-2 underline">04</span> Optimierung
        </>
      ),
      description:
        "Die Arbeit an Ihrem digitalen Produkt endet nicht mit der Veröffentlichung. Wir beobachten, wie reale Nutzer mit Ihrem Produkt interagieren und identifizieren Möglichkeiten zur Optimierung. Anschließend arbeiten wir kontinuierlich an Updates, um Sicherheit zu gewährleisten und die Erwartungen der Nutzer zu erfüllen.",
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

  return (
    <>
      <Head>
        <title>Web Agentur in Österreich - Webdesign Wien</title>
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <link rel="canonical" href="https://www.web-austria.at/" />
        <meta
          name="description"
          content="Ihre professionelle Web Agentur in Österreich. Wir bieten maßgeschneiderte Webdesign- und Entwicklungsdienstleistungen für beeindruckende, funktionale Websites."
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
        <meta property="og:url" content="https://www.web-austria.at/" />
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

      <div className=" max-w-7xl mx-auto ">
        <div className="  ml-0   md:pt-20 relative ">
          {/* Main Content */}
          <main className="py-6  container flex lg:flex-row flex-col-reverse justify-between">
            <div className="text-sm">
              <h1 className="font-medium md:text-5xl md:leading-[72px] leading-[48px] text-3xl mt-6">
                Web Agentur & <br className="hidden md:block"></br> Webdesign in
                Wien
              </h1>

              <div className="flex mt-4 justify-between items-center">
                <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
                <p className="text-[#2E2E2E] ">
                   Inhalte für #unseredienstleistungenblack1

Main-Tab 1 — Label

Website erstellen lassen in Wien

Intro unter Titel (2 Absätze, kurz):
Unsere Webdesign-Agentur in Wien entwickelt Websites mit klarem Fokus auf Sichtbarkeit und Leads. Wir analysieren Ziele, Zielgruppen und Wettbewerb und leiten daraus eine Sitemap ab, die Suchintentionen trifft.
Die Umsetzung ist technisch sauber, schnell und SEO-stark. So entsteht eine Website, die zu Ihrer Marke passt, professionell wirkt und nachweislich Anfragen generiert.

Sub-Tabs (je 1–2 Sätze):
	•	Planung & Strategie: Briefing, Zieldefinition und Wettbewerbsanalyse führen zu einer Informationsarchitektur, die Nutzer:innen schnell zum Kontakt führt.
	•	Technische Umsetzung: Modularer, suchmaschinenfreundlicher Code mit Fokus auf Core Web Vitals – stabil, schnell und CMS-fähig.
	•	SEO-Basis & Tracking: Onpage-SEO ab Tag 1 (Titles/Meta, interne Links, Schema) plus Event-Tracking für Leads, Anrufe und Formulare.

⸻

Main-Tab 2 — Label

Webdesigner in Wien

Intro unter Titel (2 Absätze, kurz):
Unsere Webdesigner verbinden starke UX/UI mit klaren Botschaften und CTAs – für spürbar bessere Interaktionsraten.
Responsive und barrierearme Gestaltung sorgt dafür, dass Ihre Inhalte auf allen Geräten überzeugen und professionell wirken.

Sub-Tabs (je 1–2 Sätze):
	•	UX/UI & Conversion: Klare Hierarchien, präzise Microcopy und visuelle Führung nehmen Hürden und leiten zum nächsten Schritt.
	•	Responsive & Barrierefreiheit: Mobile-First, solide Accessibility-Basics und performante Komponenten reduzieren Absprünge und erhöhen die Verweildauer.
	•	Markenauftritt & Visuals: Konsistentes Branding und visuelles Storytelling machen Ihre Marke wiedererkennbar – besonders für Zielgruppen in Wien.

⸻

Main-Tab 3 — Label

Agentur für Webdesign

Intro unter Titel (2 Absätze, kurz):
Full-Service aus einer Hand: Strategie, Content, Design, Entwicklung und Onpage-SEO – mit Fixpreis, Meilensteinen und wöchentlichen Updates.
Nach dem Launch begleiten wir Sie mit Wartung, Security und datengetriebener Weiterentwicklung, damit die Website dauerhaft performt.

Sub-Tabs (je 1–2 Sätze):
	•	Full-Service & Projektsteuerung: Ein Team, ein Fahrplan, ein Ansprechpartner – transparent gesteuert bis zum Go-Live.
	•	Wartung & Weiterentwicklung: Updates, Backups und Monitoring plus Iterationen auf Basis von Analytics und Tests – statt Einmal-Projekt.
	•	Content & Local-SEO (Wien): Suchintention-Texte, lokale Signale und interne Verlinkung erhöhen die Sichtbarkeit in Wien und bringen qualifizierte Anfragen.
                </p>
              </div>
              <div className="flex mt-4 items-start ">
                <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
                <p className="text-[#2E2E2E]">
                  Maßgeschneiderte Lösungen – Websites, die genau auf Ihre
                  Bedürfnisse und<br></br> die Ihrer Kunden zugeschnitten sind
                </p>
              </div>
              <div className="flex mt-4 items-start ">
                <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
                <p className="text-[#2E2E2E]">
                  Langjährige Branchenerfahrung – Mehr als 10 Jahre Erfolg in
                  Webdesign und <br></br>Online - Marketing
                </p>
              </div>
              <div className="flex mt-4 items-center ">
                <Image src={click} className="w-6 h-6" alt="Web Austria Logo" />
                <p className="text-[#2E2E2E]">
                  Zufriedene Kunden – Über 99% unserer Kunden empfehlen uns
                  weiter
                </p>
              </div>

              <section className="my-10 md:flex md:space-y-0  gap-4">
                <a
                  href="https://calendly.com/meshweb/telefonat-webaustria"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="bg-[#2E2E2E] flex text-white py-3 px-6 text-sm lg:text-base rounded-sm transition duration-300">
                    Reden wir miteinander{" "}
                    <FaArrowRight className="text-white ml-4 mt-1" />
                  </button>
                </a>
                {/* <button className="bg-white border border-black w-full md:w-48 text-black py-3 px-6 rounded-sm transition duration-300">
                  Video Ansehen
                </button> */}
              </section>
              <div className="flex gap-8 pb-8">
                <div>
                  <Image
                    src={Cert1}
                    alt="Review 1"
                    // width={74}
                    // height={32}
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <div>
                  <Image
                    src={Cert2}
                    alt="Review 1"
                    // width={70}
                    // height={32}
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <div>
                  <Link target="blank" href="http://www.kmudigital.at/">
                    <Image
                      src={Cert3}
                      alt="Review 1"
                      // width={123}
                      // height={32}
                      className="object-cover"
                    />
                  </Link>
                </div>
                <div>
                  <Image
                    src={Cert4}
                    alt="Review 1"
                    // width={60}
                    // height={32}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div>
              <Image
                src={logo}
                width={560}
                height={580}
                alt="Web Austria Logo"
                priority
                sizes="(max-width: 600px) 100vw, 560px"
              />
            </div>
          </main>

          {/*Youtube video*/}
          <div className="container lg:pt-28 pt-0 lg:px-0">
            <div
              className="relative w-full overflow-hidden rounded-sm"
              style={{ paddingTop: "56.25%" }}
            >
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}?rel=0&showinfo=1&modestbranding=1`}
                title="5 Fragen, die Sie jeder Webdesign-Agentur in Wien stellen sollten"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* Introductory Text */}
          <section className="md:py-52 pt-12 md:flex container justify-between">
            <div className="lg:w-6/12">
              <p className="lg:text-2xl text-xl lg:w-10/12 pb-5 md:pb-0  md:text-[2.25rem] md:leading-[60.8px] md:font-light">
                Jede Marke hat eine einzigartige Geschichte zu erzählen.
              </p>
            </div>
            <div className="lg:w-6/12">
              <p className="md:text-base lg:leading-7 text-sm font-normal text-[#353546] mb-6">
                Jede Marke hat eine einzigartige Geschichte zu erzählen. Wir
                verwirklichen diese mit innovativem Webdesign. Wir arbeiten eng
                mit Kunden zusammen, um überzeugende Online- Präsenzen zu
                gestalten, die sich von der Konkurrenz abheben.
              </p>

              {/* Review Images */}
              <div className="flex lg:gap-x-7 gap-x-2.5 my-10">
                <Image
                  src={Review1}
                  alt="Review 1"
                  width={110}
                  height={60}
                  className="rounded-t-lg lg:w-[110px] lg:h-[80px] w-[80px] h-[60px]"
                />
                <Image
                  src={Review2}
                  alt="Review 2"
                  width={110}
                  height={60}
                  className="rounded-t-lg lg:w-[110px] lg:h-[80px] w-[80px] h-[60px]"
                />
                <Image
                  src={Review3}
                  alt="Review 3"
                  width={110}
                  height={60}
                  className="rounded-t-lg lg:w-[110px] lg:h-[80px] w-[80px] h-[60px]"
                />
              </div>

              <a
                href="https://calendly.com/meshweb/telefonat-webaustria"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="flex  md:mt-10 mt-6">
                  <button className="bg-[#2E2E2E] text-white text-sm px-6 py-3 rounded-sm font-medium  flex items-center gap-2 transition duration-300 whitespace-nowrap ">
                    Lassen Sie sich kostenlos beraten
                    <FaArrowRight className="text-white" />
                  </button>
                </div>
              </a>
            </div>
          </section>
        </div>
      </div>

      <div className="pt-20 md:pt-0">
        <div className="relative overflow-hidden pb-20">
          <div className="absolute top-0 left-0 w-full h-full flex pb-5 items-center">
            <div className="whitespace-nowrap animate-text-move flex">
              <span className="md:text-4xl text-2xl font-light text-black  whitespace-nowrap">
                marketing <span className="text-yellow-500">-</span> design{" "}
                <span className="text-blue-800">-</span> development
              </span>
              <span className="md:text-4xl text-2xl font-light text-black  whitespace-nowrap ml-10">
                <span className="text-green-500">-</span> marketing{" "}
                <span className="text-yellow-500">-</span> design{" "}
                <span className="text-blue-800">-</span> development
              </span>

              <span className="md:text-4xl text-2xl font-light text-black  whitespace-nowrap ml-10">
                <span className="text-green-500">-</span> marketing{" "}
                <span className="text-yellow-500">-</span> design{" "}
                <span className="text-blue-800">-</span> development
              </span>
              <span className="md:text-4xl text-2xl font-light text-black  whitespace-nowrap ml-10">
                <span className="text-green-500">-</span> marketing{" "}
                <span className="text-yellow-500">-</span> design{" "}
                <span className="text-blue-800">-</span> development{" "}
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
        .Z3zhp7CS7tNsCSX6_KJW.__JJrET9Zts62zw0MIPL {
          min-height: initial;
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

      <div className="relative h-[500px] overflow-hidden">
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
          <Link href="/projects">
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

      <div className=" ">
        <div className="bg-black flex items-center justify-center">
          <div className="max-w-7xl mx-auto md:px-0 px-4 md:py-32 py-10">
            <div className="relative md:grid md:grid-cols-2 overflow-hidden bg-black gap-8">
              {/* Main content */}
              <div className="flex flex-col md:items-start">
                <div className="relative order-2 md:order-1 ">
                  <div className="md:hidden flex justify-center mt-2">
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
                      className=" object-cover rounded-sm shadow-lg"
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
                <h2 className="md:text-4xl text-2xl  pb-0">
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

        <div className="bg-[#F8F9FF] md:py-28 py-14">
          <div className="container mx-auto px-4 lg:px-16">
            {/* Header */}
            <div className="text-center mb-14">
              <p className="text-sm text-[#536BF9] uppercase">Industrien</p>
              <p className="md:text-4xl text-2xl font-medium mb-2">
                Unsere Projekte:
              </p>
              <p className="md:text-3xl font-light text-2xl">
                Branchenübergreifende Expertise
              </p>
              <p className="md:text-base  lg:w-7/12 text-sm mx-auto text-[#353546] mt-4">
                Entdecken Sie vielfältige Projekte aus diversen Branchen,
                realisiert mit Expertise und Leidenschaft. Wählen Sie eine
                Kategorie für spezifische Fallstudien und Erfolgsgeschichten.
              </p>

              {/* Button */}
              <div className="text-center mt-4">
                <Link href="/projects">
                  <button className="bg-blue-700 text-white text-sm px-10 py-2 rounded-full font-medium flex items-center justify-center mx-auto hover:bg-blue-800 transition duration-300">
                    <p className="pr-2">Projekte</p>{" "}
                    <FaArrowRight className="text-xs" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-row flex-wrap gap-4 lg:w-8/12 justify-center  mx-auto">
              {industries.map((industry, index) => (
                <div
                  key={industry.title}
                  className={`bg-white rounded-md py-4 px-6 whitespace-nowrap flex items-center justify-center md:space-x-2 hover:bg-gray-50 transition duration-300 ${
                    index < 3
                      ? "lg:w-52 md:w-48 w-[140px]"
                      : "lg:w-48 md:w-44 w-[140px]"
                  }`}
                >
                  <div className="flex-shrink-0  rounded-full">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      width={20}
                      height={20}
                      className="rounded-md"
                    />
                  </div>
                  <div>
                    <p className="md:text-lg text-sm">{industry.title}</p>
                  </div>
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
            style={{ minWidth: "320px", height: "951px" }}
          />
        </div>

        <section className="mt-96">
          <div className="max-w-7xl mx-auto  md:py-28 md:mb-20 pt-80  md:px-0">
            <p className="uppercase text-sm md:px-0 px-4">Testimonials</p>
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

        <section className="bg-white md:py-28 py-10">
          <div className="max-w-7xl mx-auto md:px-0 px-4">
            <p className="text-sm mb-2 font-normal uppercase">Unser Prozess</p>
            <p className="md:text-4xl text-2xl md:mb-12 mb-6 leading-tight md:leading-snug">
              <span className="text-blue-800">Entwickeln</span> oder verbessern
              <br />
              Sie Ihr digitales Produkt.
            </p>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto  px-4 flex flex-col md:flex-row">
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
        <section className="bg-[#F8F9FF]">
          <div className="md:py-28 py-10 max-w-7xl mx-auto flex flex-col md:flex-row">
            {/* Left Side: Information */}
            <div className=" md:px-0 px-4 md:mt-28 md:mb-0">
              <p className="text-sm uppercase text-blue-800">
                Kosten-Kalkulator
              </p>
              <h3 className="md:text-4xl text-2xl mb-6 leading-tight md:leading-snug">
                Website Kosten
              </h3>

              <p className="text-sm md:text-base mb-2 text-gray-600">
                Nutzen Sie unseren groben Preisrechner, um eine erste Schätzung
                der Kosten <br></br> für Ihr digitales Projekt zu erhalten.
              </p>
              <p className="text-sm md:text-base mb-2 text-gray-600">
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
                <form className="bg-white md:p-8 p-4 rounded-lg nd:shadow-lg text-gray-800 mx-4 md:mx-0 mt-8 lg:mt-0">
                  <p className="text-2xl lg:text-3xl font-light md:mb-6 md:mt-0 mt-6 mb-4">
                    Starten Sie Ihre Kostenkalkulation jetzt
                  </p>

                  {/* Project Type */}
                  <div className="mb-6">
                    <label
                      className="block text-gray-700 text-sm lg:text-base font-light mb-2"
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
                {latestPosts.map((post: any) => {
                  // normalize one image field for rendering
                  const imageSrc: string =
                    post.image || (post.images && post.images[0]) || "";

                  // robust href: prefer explicit slug; fallback to generated slug
                  const href = post.slug
                    ? `/blog/${post.slug}`
                    : post.id === 0
                    ? "/blog/webdesign-salzburg-agentur"
                    : `/blog/${generateSlug(post.title)}`;

                  // build final src (backend vs local)
                  const src =
                    imageSrc.startsWith("http") || imageSrc.startsWith("/")
                      ? imageSrc
                      : `https://backend.web-austria.at${imageSrc}`;

                  return (
                    <Link
                      key={`${post.id}-${post.slug || post.title}`}
                      href={href}
                      passHref
                    >
                      <div className="bg-white md:py-0 py-4 transition-shadow duration-300 ease-in-out cursor-pointer">
                        <Image
                          src={src}
                          alt={post.title}
                          className="mb-5 h-[300px] object-cover w-full rounded-md"
                          width={600}
                          height={500}
                        />

                        <div className="text-sm text-gray-500 mb-2 space-y-2 md:space-y-0 space-x-2">
                          <button className="border border-gray-500 rounded-full px-5 py-3 md:px-4 md:py-2">
                            {post.id === 0
                              ? "18. August 2025"
                              : new Date(post.date).toLocaleDateString(
                                  "de-DE",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  }
                                )}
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
                  );
                })}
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
  const staticPost = {
    id: 0,
    title: "Webdesign Salzburg",
    slug: "webdesign-salzburg-agentur",
    date: "2025-08-18T00:00:00.000Z",
    category: "Allgemein",
    images: ["/assets/images/blog-22.png"],
    excerpt:
      "Was genau bedeutet Webdesign und warum ist es für moderne Unternehmen so entscheidend? In diesem Beitrag klären wir die Grundlagen.",
  };
  const staticPost2 = {
    id: -1,
    title: "Was ist Webdesign?",
    slug: "was-ist-webdesign",
    date: "2025-07-25",
    category: "Allgemein",
    image: "/assets/images/blogwas.png",
    excerpt:
      "Was genau bedeutet Webdesign und warum ist es für moderne Unternehmen so entscheidend? In diesem Beitrag klären wir die Grundlagen.",
  };

  try {
    const response = await fetch(`https://backend.web-austria.at/api/blogs`);
    if (!response.ok) {
      throw new Error(`Failed to fetch blogs: ${response.status}`);
    }
    const latestPostsData: BlogPost[] = await response.json();

    // Sort backend posts and pick only the newest one
    const latestBackendPost = latestPostsData.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )[0];

    const latestPosts = latestBackendPost
      ? [staticPost, staticPost2]
      : [staticPost];

    return {
      props: {
        latestPosts,
      },
    };
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return {
      props: {
        latestPosts: [staticPost],
      },
    };
  }
};

export default Home;
