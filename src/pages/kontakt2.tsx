import { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheck } from "react-icons/fi";

const Kontakt2: NextPage = () => {
  const router = useRouter();

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    privacy: false,
  });

  const allServices = [
    "Webdesign",
    "UI/UX Design",
    "SEO",
    "E‑Commerce",
    "Grafikdesign",
    "Marketing",
    "Branding",
    "Social Media",
  ];

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type } = target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? target.checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.message || !formData.privacy) {
      alert("Bitte füllen Sie alle Pflichtfelder aus.");
      return;
    }

    const payload = {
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
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 200) {
        router.push("/thank-you");
      } else {
        alert("Senden fehlgeschlagen. Bitte später erneut versuchen.");
      }
    } catch (err) {
      console.error(err);
      alert("Es ist ein Fehler aufgetreten. Bitte später erneut versuchen.");
    }
  };

  return (
    <>
      <Head>
        <link rel="canonical" href="https://www.web-austria.at/kontakt2/" />
        <title>Kontakt Alternativ | Web Austria</title>
        <meta
          name="description"
          content="Alternative Kontaktseite von Web Austria: Klarer, reduzierter Aufbau mit schnellem Formular und direkten Kontaktoptionen."
        />
        <meta property="og:title" content="Kontakt – Alternative Version" />
        <meta property="og:url" content="https://www.web-austria.at/kontakt2/" />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      {/* Hero */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-gray-100 text-gray-800 border border-gray-200 px-3 py-1 rounded-full mb-4">
              Schnell & unkompliziert
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Ihr direkter Draht zu uns – schnell & unkompliziert
            </h1>
            <p className="mt-4 text-gray-600 md:text-lg">
              Schreiben Sie uns kurz Ihr Anliegen oder rufen Sie direkt an. Wir melden uns innerhalb von 24 Stunden mit klaren nächsten Schritten.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-gray-50 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left: Contact info / highlights */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-gray-200 p-6 md:p-8">
                <h2 className="text-2xl font-semibold text-gray-900">Direkter Kontakt</h2>
                <div className="mt-6 grid gap-4">
                  <a href="tel:+436766559798" className="flex items-center gap-3 group">
                    <span className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                      <FiPhone />
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">Telefon</p>
                      <p className="text-gray-600 text-sm group-hover:text-gray-700">+43 676 655 9798 · Mo–Fr, 9:00–17:00</p>
                    </div>
                  </a>
                  <a href="mailto:hallo@web-austria.at" className="flex items-center gap-3 group">
                    <span className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center">
                      <FiMail />
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">Mail</p>
                      <p className="text-gray-600 text-sm group-hover:text-gray-700">hallo@web-austria.at · Antwort innerhalb von 24h</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-3">
                    <span className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center mt-0.5">
                      <FiMapPin />
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">Adresse</p>
                      <p className="text-gray-600 text-sm">Zimmermanngasse 8, 1090 Wien</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="h-10 w-10 rounded-xl bg-blue-600/10 text-blue-700 flex items-center justify-center mt-0.5">
                      <FiClock />
                    </span>
                    <div>
                      <p className="font-medium text-gray-900">Erstgespräch</p>
                      <p className="text-gray-600 text-sm">Kostenlos & unverbindlich, 15–20 Minuten</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-3">
                  {["DSGVO‑konform", "Transparente Fixpreise", "Individuelle Lösungen"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-gray-700">
                      <span className="text-emerald-600"><FiCheck /></span>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right: Form */}
            <div className="lg:col-span-7">
              {/* Trust element */}
              <div className="mb-4 md:mb-6">
                <p className="text-sm text-gray-700 flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                  Schon über 100 Unternehmen vertrauen auf unsere Lösungen.
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 shadow-sm">
                <form onSubmit={handleSubmit} className="p-6 md:p-8">
                  <h3 className="text-2xl font-semibold text-gray-900">Projekt anfragen</h3>
                  <p className="text-gray-600 text-sm mt-1">Ein paar Angaben genügen – wir melden uns zeitnah.</p>

                  {/* Services as checkboxes (and not chips) for ein anderes Look & UX */}
                  <fieldset className="mt-6">
                    <legend className="text-sm font-medium text-gray-900">Leistungen (optional)</legend>
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                      {allServices.map((service) => (
                        <label key={service} className="flex items-center gap-2 text-sm text-gray-700">
                          <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                            checked={selectedServices.includes(service)}
                            onChange={() => toggleService(service)}
                          />
                          <span>{service}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  {/* Inputs */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-1">Vollständiger Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                        placeholder="Max Mustermann"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-1">Telefon *</label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                        placeholder="+43 …"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-900 mb-1">E‑Mail *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      placeholder="name@beispiel.at"
                    />
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-900 mb-1">Nachricht *</label>
                    <textarea
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      placeholder="Worum geht es? Zeitrahmen, Ziele, Budgetrahmen (falls vorhanden)…"
                    />
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <input
                      id="privacy"
                      type="checkbox"
                      name="privacy"
                      checked={formData.privacy}
                      onChange={handleInputChange}
                      className="mt-1 h-4 w-4 border-gray-300 rounded text-blue-600 focus:ring-blue-600"
                    />
                    <label htmlFor="privacy" className="text-gray-600 text-sm">
                      Ich habe die {" "}
                      <Link href="/datenschutzerklarung" className="underline decoration-2 underline-offset-4 text-blue-700 hover:text-blue-900">
                        Datenschutzerklärung
                      </Link>{" "}
                      gelesen und stimme zu.
                    </label>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition"
                    >
                      Kostenlos anfragen
                    </button>
                    <p className="text-xs text-gray-500">Ø Ausfülldauer: 1–2 Minuten</p>
                  </div>
                </form>
              </div>

              {/* Secondary CTA */}
              <div className="mt-4 text-center text-sm text-gray-600">
                Oder lieber direkt sprechen? {" "}
                <a href="tel:+436766559798" className="text-blue-700 hover:text-blue-900 underline underline-offset-4">Jetzt anrufen</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Kontakt2;
