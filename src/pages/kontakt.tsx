import { NextPage } from "next";
import Image from "next/image";
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import ContactImage from "../../public/assets/images/contact2.png";
import ContactMobile from "../../public/assets/images/mobile-contact.png";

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
  const [showAlert, setShowAlert] = useState(false);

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

    // Validation check
    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.message ||
      !formData.privacy
    ) {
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
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );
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
        <meta property="og:url" content="https://www.web-austria.at/kontakt/" />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="container mx-auto">
        <div className="container mx-auto md:py-28 py-10 px-2 lg:px-20">
          <h1 className="md:text-5xl text-4xl mb-16">Kontaktiere uns</h1>

          <div className="relative lg:flex lg:gap-16">
            {/* Desktop Version */}
            <div className="lg:w-full relative hidden lg:block">
              <Image
                src={ContactImage}
                alt="Contact"
                className="rounded-sm w-full object-cover"
              />
              <div className="absolute left-10 bottom-14">
                <p className="md:text-2xl text-2xl font-medium text-white rounded-md">
                  Web Austria
                </p>
                <p className="md:text-lg text-lg text-[#EDEDED] rounded-md">
                  Zimmermanngasse 8, 1090 Wien
                </p>
                <p className="md:text-lg text-lg text-[#EDEDED] rounded-md">
                  <a href="tel:+436766559798">+43 676 655 9798</a>
                </p>
                <p className="md:text-lg text-lg text-[#EDEDED] rounded-md">
                  <a href="mailto:hallo@web-austria.at">hallo@web-austria.at</a>
                </p>
              </div>
              <div className="bg-white absolute right-3 top-1/2 w-[550px] 2xl:w-[485px] transform -translate-y-1/2 xl:block hidden">
                <form
                  className="space-y-3 text-lg font-light p-6 rounded-md shadow-md"
                  onSubmit={handleSubmit}
                >
                  <h2 className="text-3xl font-medium text-gray-700 mb-6">
                    Fülle das <span className="text-blue-500">Formular</span>{" "}
                    aus
                  </h2>
                  <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                    {services.map((service) => (
                      <button
                        key={service}
                        className={`border border-gray-200 text-gray-400 text-sm font-medium py-2 rounded-full transition duration-300 ${
                          selectedServices.includes(service)
                            ? "bg-gray-500 text-white"
                            : "hover:bg-gray-100"
                        }`}
                        onClick={() => handleServiceClick(service)}
                        type="button"
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Vollständiger Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-2 py-2 border-b border-gray-300 text-base rounded-none focus:outline-none"
                  />
                  <input
                    type="text"
                    name="phone"
                    placeholder="Telefonnummer *"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-2 py-2 border-b border-gray-300 text-base rounded-none focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="E-Mail Adresse *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-2 py-2 border-b border-gray-300 text-base rounded-none focus:outline-none"
                  />
                  <textarea
                    name="message"
                    placeholder="Erzähle uns von deinem Projekt *"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-2 py-2 border-b border-gray-300 text-base rounded-none focus:outline-none"
                  ></textarea>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="privacy"
                      checked={formData.privacy}
                      onChange={handleInputChange}
                      id="privacy"
                      className="h-4 w-4 border-gray-300 rounded-full text-black focus:ring-black"
                    />
                    <label htmlFor="privacy" className="text-gray-500 text-sm">
                      Ich habe die{" "}
                      <Link href="/datenschutzerklarung">
                        <span className="font-medium text-black">
                          Datenschutzerklärung
                        </span>
                      </Link>{" "}
                      gelesen und akzeptiere diese hiermit.
                    </label>
                  </div>
                  <div className="flex justify-start pt-2">
                    <button
                      type="submit"
                      className="py-2 px-6 w-28 bg-black text-white font-medium rounded-sm text-sm hover:bg-gray-900 transition duration-300"
                    >
                      Senden
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Mobile Version */}
            <div className="lg:hidden relative">
              <Image
                src={ContactMobile}
                alt="Mobile Contact"
                className="rounded-sm w-full h-[1180px] object-cover"
              />
              <div className="absolute top-4 px-4 pt-56">
                <p className="md:text-2xl text-3xl font-semibold pb-2 text-white rounded-md">
                  Web Austria
                </p>
                <p className="md:text-lg text-xl text-[#EDEDED] rounded-md">
                  Zimmermanngasse 8, 1090 Wien
                </p>
                <p className="md:text-lg text-xl text-[#EDEDED] rounded-md">
                  <a href="tel:+436766559798">+43 676 655 9798</a>
                </p>
                <p className="md:text-lg text-xl text-[#EDEDED] rounded-md">
                  <a href="mailto:hallo@web-austria.at">hallo@web-austria.at</a>
                </p>
              </div>
              <form
                className="absolute bottom-2 m-4 p-6 bg-white rounded-md shadow-md z-10"
                onSubmit={handleSubmit}
              >
                <p className="md:text-3xl text-2xl font-medium text-gray-700 mb-6">
                  Fülle das <span className="text-blue-500">Formular</span> aus
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {services.map((service) => (
                    <button
                      key={service}
                      className={`border border-gray-400 text-center text-gray-800 text-sm font-medium py-2 px-2 w-36 rounded-full transition duration-300 ${
                        selectedServices.includes(service)
                          ? "bg-gray-500 text-white"
                          : "hover:bg-gray-100"
                      }`}
                      onClick={() => handleServiceClick(service)}
                      type="button"
                    >
                      {service}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  name="name"
                  placeholder="Vollständiger Name *"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-4 border-b border-gray-300 rounded-none focus:outline-none"
                />
                <input
                  type="text"
                  name="phone"
                  placeholder="Telefonnummer *"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-4 border-b border-gray-300 rounded-none focus:outline-none"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="E-Mail Adresse *"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-4 border-b border-gray-300 rounded-none focus:outline-none"
                />
                <textarea
                  name="message"
                  placeholder="Erzähle uns von deinem Projekt *"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-b border-gray-300 rounded-none focus:outline-none"
                ></textarea>
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleInputChange}
                    id="privacy"
                    className="h-6 w-6 border-gray-300 rounded-xl text-black focus:ring-black"
                  />
                  <label htmlFor="privacy" className="text-gray-500 text-sm">
                    Ich habe die{" "}
                    <Link href="/datenschutzerklarung">
                      <span className="font-medium text-black">
                        Datenschutzerklärung
                      </span>
                    </Link>{" "}
                    gelesen und akzeptiere diese hiermit.
                  </label>
                </div>
                <div className="flex justify-start pt-4">
                  <button
                    type="submit"
                    className="py-4 px-6 w-full bg-black text-white font-medium rounded-sm text-sm hover:bg-gray-900 transition duration-300"
                  >
                    Senden
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
