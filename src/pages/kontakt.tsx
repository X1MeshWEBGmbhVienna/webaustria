import { NextPage } from "next";
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import Section from "../components/Section";
import { FiPhone, FiMail, FiMapPin, FiCheckCircle } from "react-icons/fi";

const Contact: NextPage = () => {
  const router = useRouter();
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    privacy: false,
  });

  const handleServiceClick = (service: string) => {
    setSelectedServices((prevSelected) =>
      prevSelected.includes(service)
        ? prevSelected.filter((item) => item !== service)
        : [...prevSelected, service]
    );
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? target.checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.message || !formData.privacy) {
      alert("Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }

    const data = {
      service_id: "service_ijo2j4j",
      template_id: "template_5mncsgb",
      user_id: "ZBs4LfDBr_8HF2bjR",
      template_params: {
        full_name: formData.name,
        tel: formData.phone,
        email: formData.email,
        project_description: formData.message,
        selected_services: selectedServices.join(", "),
        privacy_agreed: formData.privacy ? "Yes" : "No",
      },
    };

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.status === 200) {
        router.push("/thank-you");
      } else {
        alert("Failed to send email. Please try again later.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again later.");
    }
  };

  const services = [
    "UI/UX Design",
    "Webdesign",
    "SEO",
    "E-Commerce",
    "Grafikdesign",
    "Marketing",
    "Branding",
    "Sozial Medien",
  ];

  return (
    <>
      <Head>
        <link rel="canonical" href="https://www.web-austria.at/kontakt/" />
        <link rel="icon" href="../assets/images/svgweb.svg" />
        <title>Kontakt | Web Austria – Sprechen Sie mit uns</title>
        <meta
          name="description"
          content="Nehmen Sie Kontakt mit uns auf. Wir sind für Sie da und beantworten gerne Ihre Fragen zu unseren Dienstleistungen und Angeboten."
        />
        <meta property="og:title" content="Kontakt – Web Austria" />
        <meta
          property="og:description"
          content="Schnell und unkompliziert Kontakt aufnehmen – per Telefon, E‑Mail oder Formular."
        />
        <meta property="og:url" content="https://www.web-austria.at/kontakt/" />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      {/* HERO */}
      <Section id="kontakt-hero" bg="bg-gradient-to-b from-white to-blue-50" padding="py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full mb-4">
            Direkt & persönlich
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.2] md:leading-[1.2]">
            Sprechen wir über Ihr Projekt
          </h1>
          <p className="mt-3 md:mt-4 text-gray-600 md:text-lg">
            Wir melden uns innerhalb von 24 Stunden. Unverbindlich, klar und auf Augenhöhe.
          </p>
        </div>

        {/* Quick contact cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          <a href="tel:+436766559798" className="group bg-white rounded-2xl border border-gray-200 hover:border-blue-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-6">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                <FiPhone />
              </span>
              <div>
                <p className="font-semibold">Telefon</p>
                <p className="text-gray-600 text-sm group-hover:text-gray-700">+43 676 655 9798</p>
              </div>
            </div>
          </a>
          <a href="mailto:hallo@web-austria.at" className="group bg-white rounded-2xl border border-gray-200 hover:border-blue-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-6">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                <FiMail />
              </span>
              <div>
                <p className="font-semibold">E‑Mail</p>
                <p className="text-gray-600 text-sm group-hover:text-gray-700">hallo@web-austria.at</p>
              </div>
            </div>
          </a>
          <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-6">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                <FiMapPin />
              </span>
              <div>
                <p className="font-semibold">Adresse</p>
                <p className="text-gray-600 text-sm">Zimmermanngasse 8, 1090 Wien</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* MAIN FORM SECTION – dark/glass look matching index2 */}
      <section className="relative overflow-hidden bg-[#070C17]">
        {/* Ambient gradients */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="absolute bottom-[-120px] right-[-60px] h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-blue-400/10 blur-2xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left content */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 text-white">
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  Kurz, klar, unverbindlich.
                </h2>
                <p className="mt-3 text-blue-100/90">
                  Erzählen Sie uns in 2–3 Sätzen, worum es geht. Wir melden uns fix mit den nächsten Schritten.
                </p>
                <div className="mt-6 grid gap-3">
                  {[
                    "Antwort innerhalb von 24 Stunden",
                    "Vertraulich & DSGVO‑konform",
                    "Fixpreis-Angebot nach Erstgespräch",
                  ].map((t, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="mt-1 text-emerald-300"><FiCheckCircle /></span>
                      <p className="text-blue-100/85 text-sm">{t}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-2xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
                <form onSubmit={handleSubmit} className="p-6 md:p-8">
                  <h3 className="text-2xl font-semibold text-gray-900">Kontaktformular</h3>
                  <p className="text-gray-600 text-sm mt-1">Wählen Sie Leistungen aus und beschreiben Sie kurz Ihr Anliegen.</p>

                  {/* Services chips */}
                  <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {services.map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => handleServiceClick(service)}
                        className={`px-3 py-2 rounded-full text-sm border transition ${
                          selectedServices.includes(service)
                            ? "bg-blue-600 text-white border-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.35)]"
                            : "bg-white hover:bg-gray-50 text-gray-700 border-gray-200"
                        }`}
                        aria-pressed={selectedServices.includes(service)}
                      >
                        {service}
                      </button>
                    ))}
                  </div>

                  {/* Inputs */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Vollständiger Name *"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
                    />
                    <input
                      type="text"
                      name="phone"
                      placeholder="Telefonnummer *"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
                    />
                  </div>
                  <div className="mt-4">
                    <input
                      type="email"
                      name="email"
                      placeholder="E‑Mail Adresse *"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
                    />
                  </div>
                  <div className="mt-4">
                    <textarea
                      name="message"
                      placeholder="Erzählen Sie uns kurz von Ihrem Projekt *"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/30"
                    ></textarea>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="privacy"
                      checked={formData.privacy}
                      onChange={handleInputChange}
                      id="privacy"
                      className="mt-1 h-4 w-4 border-gray-300 rounded text-blue-600 focus:ring-blue-600"
                    />
                    <label htmlFor="privacy" className="text-gray-600 text-sm">
                      Ich habe die <Link href="/datenschutzerklarung" className="underline decoration-2 underline-offset-4 text-blue-700 hover:text-blue-900">Datenschutzerklärung</Link> gelesen und akzeptiere diese hiermit.
                    </label>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition"
                    >
                      Senden
                    </button>
                    <p className="text-xs text-gray-500">Dauer: 1–2 Minuten</p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;

