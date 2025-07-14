import React, { useEffect } from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaBehance,
} from "react-icons/fa";

type FooterProps = {
  reopenCookieBanner: () => void;
};

const Footer: React.FC<FooterProps> = ({ reopenCookieBanner }) => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="container mx-auto ">
        {/* Top Section */}
        <div className=" mb-10">
          {/* Main Contact Text */}
          <div className="mb-8 md:mb-0 md:flex justify-between">
            <div>
              <h3 className="text-3xl font-light mb-4 lg:w-9/12">
                Genug von uns – lassen Sie uns über Sie sprechen.
              </h3>
            </div>
            <div>
              <p className="text-lg text-[#AEAEAE] mb-2">
                Gerne können Sie uns auch schreiben.
              </p>

              <a
                href="mailto:hallo@web-austria.at"
                id="track-email"
                className="lg:text-2xl text-lg font-normal hover:underline"
              >
                hallo@web-austria.at
              </a>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="flex flex-col md:flex-row md:justify-between mb-10 space-y-4 md:space-y-0 border-t border-[#333] pt-10">
          {/* Company Links */}
          <div className="text-lg font-light">
            <h4 className="text-base text-[#AEAEAE] mb-2">Unternehmen</h4>
            <ul className="space-y-2">
              <li>
                <Link className="text-base lg:text-lg" href="/projects/">
                  Projekte
                </Link>
              </li>

              <li className="">
                <Link className="text-base lg:text-lg" href="/uber-uns/">
                  Über uns{" "}
                </Link>
              </li>

              <li className="">
                <Link className="text-base lg:text-lg" href="/karriere/">
                  Karriere{" "}
                  <span className="text-[#AEAEAE]">(Jetzt einsteigen!)</span>
                </Link>
              </li>

              <li>
                <Link className="text-base lg:text-lg" href="/projects/">
                  Projekte
                </Link>
              </li>
            </ul>
          </div>

          {/* <div className="text-lg font-light">
            <h4 className="text-xl text-[#AEAEAE] mb-4">Unternehmen</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/projects/">Projekte</Link>
              </li>
              <li className="">
                <Link href="/uber-uns/">Über uns </Link>
              </li>
              <li className="pb-2">
                <Link href="/karriere/">
                  Karriere{" "}
                  <span className="text-[#AEAEAE]">(Jetzt einsteigen!)</span>
                </Link>
              </li>
            </ul>
          </div> */}

          {/* Services Links */}
          <div className="text-lg font-light py-10 lg:py-0">
            <h4 className="text-base text-[#AEAEAE] mb-2">Leistungen</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  className="text-base lg:text-lg"
                  href="/website-erstellen-lassen-wien/"
                >
                  Webseite Erstellen
                </Link>
              </li>
              <li>
                <Link
                  className="text-base lg:text-lg"
                  href="/app-entwicklung-wien/"
                >
                  App Entwicklung
                </Link>
              </li>
              <li>
                <Link
                  className="text-base lg:text-lg"
                  href="/onlineshop-agentur-in-wien/"
                >
                  Online Shop
                </Link>
              </li>
              <li>
                <Link className="text-base lg:text-lg" href="/ux-agentur-wien/">
                  UI UX
                </Link>
              </li>
              <li>
                <Link className="text-base lg:text-lg" href="/seo-wien/">
                  SEO
                </Link>
              </li>
              <li>
                <Link
                  className="text-base lg:text-lg"
                  href="/social-media-agentur-wien/"
                >
                  Social Media
                </Link>
              </li>
              <li>
                <Link className="text-base lg:text-lg" href="/webdesign-graz/">
                  Webdesign Graz
                </Link>
              </li>
              <li>
                <Link
                  className="text-base lg:text-lg"
                  href="/homepage-erstellen-lassen/"
                >
                  Homepage Erstellen
                </Link>
              </li>
              {/* <li>
                <Link
                  className="text-base lg:text-lg"
                  href="/wordpress-agentur-wien/"
                >
                  Wordpress Agentur
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Social Links */}
          <div className="text-lg font-light">
            <h4 className="text-base text-[#AEAEAE] mb-2">Folgen Sie uns:</h4>
            <div className="flex space-x-4">
              <Link
                target="_blank"
                href="https://www.linkedin.com/company/meshweb/posts/?feedView=all"
              >
                <p
                  aria-label="LinkedIn"
                  className="text-white hover:text-white"
                >
                  <FaLinkedinIn size={20} />
                </p>
              </Link>
              <Link
                target="_blank"
                href="https://www.instagram.com/x1meshweb/?igsh=bW43NGppMzlnYWFy"
              >
                <p
                  aria-label="Instagram"
                  className="text-white hover:text-white"
                >
                  <FaInstagram size={20} />
                </p>
              </Link>
              <Link target="_blank" href="https://www.facebook.com/x1meshweb/">
                <p
                  aria-label="Facebook"
                  className="text-white hover:text-white"
                >
                  <FaFacebookF size={20} />
                </p>
              </Link>
              <Link target="_blank" href="https://www.behance.net/meshweb">
                <p aria-label="Behance" className="text-white hover:text-white">
                  <FaBehance size={20} />
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row lg:items-center justify-between text-sm text-[#AEAEAE] border-t border-[#333] pt-6">
          <p>&copy; 2025 Web Austria GmbH. Alle Rechte vorbehalten</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={reopenCookieBanner} className="underline">
              Cookies
            </button>
            <Link href="/impressum/">
              <p className="hover:underline">Impressum</p>
            </Link>
            <Link href="/datenschutzerklarung/">
              <p className="hover:underline">Datenschutz</p>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
