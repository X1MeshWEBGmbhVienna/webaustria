import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../../public/assets/images/Web-austria-logo.webp";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaChevronDown } from "react-icons/fa";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState<NodeJS.Timeout | null>(
    null
  );

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleDropdownToggle = (isEntering: any) => {
    if (isEntering) {
      setIsDropdownOpen(true);
      if (dropdownTimeout) {
        clearTimeout(dropdownTimeout);
      }
    } else {
      const timeout = setTimeout(() => {
        setIsDropdownOpen(false);
      }, 200);
      setDropdownTimeout(timeout);
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    // Hotjar Script
    const hotjarScript = document.createElement("script");
    hotjarScript.async = true;
    hotjarScript.src = "https://static.hotjar.com/c/hotjar-5086772.js?sv=6";
    document.head.appendChild(hotjarScript);

    const hotjarInit = document.createElement("script");
    hotjarInit.innerHTML = `
        (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:5086772,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
      `;
    document.head.appendChild(hotjarInit);

    // Google Tag (gtag.js)
    // const gtagScript = document.createElement("script");
    // gtagScript.async = true;
    // gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=AW-807863887";
    // document.head.appendChild(gtagScript);

    // const gtagInit = document.createElement("script");
    // gtagInit.innerHTML = `
    //   window.dataLayer = window.dataLayer || [];
    //   function gtag(){dataLayer.push(arguments);}
    //   gtag('js', new Date());
    //   gtag('config', 'AW-807863887');
    // `;
    // document.head.appendChild(gtagInit);
  }, []);

  return (
    <header className="w-full relative z-50">
      <div className=" max-w-7xl md:px-0 px-4  mx-auto flex items-center justify-between py-4 ">
        {/* Logo */}
        <div className="text-2xl font-bold">
          <Link href="/">
            <Image
              src={logo}
              alt="Web Austria Logo"
              width={130}
              height={40}
              className="cursor-pointer"
            />
          </Link>
        </div>

        {/* Burger Menu Button */}
        <div className="block lg:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-600 hover:text-gray-900 focus:outline-none z-10"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>

        {/* Navigation */}
        <nav
          className={`lg:flex ${
            isOpen
              ? "fixed top-0 left-0 w-full h-screen bg-white z-50 flex-col items-center justify-center space-y-4 lg:static lg:flex-row lg:space-x-8 lg:bg-transparent lg:h-auto overflow-y-scroll max-h-screen"
              : "hidden"
          }`}
        >
          {isOpen && (
            <div className="absolute top-4 right-4 lg:hidden">
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-600"
              >
                <HiX size={24} />
              </button>
            </div>
          )}
          {isOpen && (
            <div className="lg:hidden mb-4 ml-4">
              <Link href="/" onClick={handleLinkClick}>
                <Image
                  src={logo}
                  alt="Web Austria Logo"
                  width={100}
                  height={30}
                />
              </Link>
            </div>
          )}
          <ul
            className={`flex flex-col ${
              isOpen ? "items-center" : "lg:flex-row"
            } lg:space-x-8 lg:space-y-0 space-y-4 md:pt-0 pt-24`}
          >
            <li>
              <Link href="/" onClick={() => setIsOpen(false)} prefetch={true}>
                <span className="transition duration-300 hover:text-gray-900 text-xl md:text-base">
                  Home
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/uber-uns/"
                onClick={() => setIsOpen(false)}
                prefetch={true}
              >
                <span className="transition duration-300 hover:text-gray-900  text-xl md:text-base whitespace-nowrap">
                  Über uns
                </span>
              </Link>
            </li>

            {/* Dropdown for larger screens */}
            <li
              className="relative group hidden lg:block"
              onMouseEnter={() => handleDropdownToggle(true)}
              onMouseLeave={() => handleDropdownToggle(false)}
            >
              <span className="transition duration-300 hover:text-gray-900 cursor-pointer flex items-center text-base">
                Dienstleistungen <FaChevronDown className="ml-2 h-4 w-4" />
              </span>

              {isDropdownOpen && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 lg:w-[950px] w-[300px] rounded-xl bg-white shadow-lg p-6 border border-gray-200 z-10">
                  <div className="absolute top-0 left-1/2 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45 transform -translate-y-2"></div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-base">
                    {/* Webentwicklung Section */}
                    <div>
                      <h4 className="text-gray-500 mb-4">Webentwicklung</h4>
                      <ul>
                        <li className="mb-2">
                          <Link
                            href="/website-erstellen-lassen-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 hover:bg-gray-100">
                              Webdesign
                            </span>
                          </Link>
                        </li>
                        <li className="mb-2">
                          <Link
                            href="/app-entwicklung-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 hover:bg-gray-100">
                              App Entwicklung
                            </span>
                          </Link>
                        </li>
                        <li className="mb-2">
                          <Link
                            href="/onlineshop-agentur-in-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 hover:bg-gray-100">
                              Online Shop Erstellung
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                    {/* Design & Branding Section */}
                    <div>
                      <h4 className="text-gray-500 mb-4">Design & Branding</h4>
                      <ul>
                        <li className="mb-2">
                          <Link
                            href="/grafik-design/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 hover:bg-gray-100">
                              Grafikdesign
                            </span>
                          </Link>
                        </li>
                        <li className="mb-2">
                          <Link
                            href="/ux-agentur-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 hover:bg-gray-100">
                              UI/UX Design
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                    {/* Digital Marketing Section */}
                    <div>
                      <h4 className="text-gray-500 mb-4">Digital Marketing</h4>
                      <ul>
                        <li className="mb-2">
                          <Link
                            href="/social-media-agentur-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 hover:bg-gray-100">
                              Social Media Marketing
                            </span>
                          </Link>
                        </li>
                        <li className="mb-2">
                          <Link
                            href="/seo-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 hover:bg-gray-100">
                              SEO
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 my-4 lg:block hidden"></div>
                  {/* Link to Service Page */}
                  <div className="mt-4 text-center bg-gray-100 lg:block hidden">
                    <Link
                      href="/webdesign-und-entwicklungsdienste/"
                      prefetch={true}
                    >
                      <span className="block py-2 text-[#4E5B68] hover:underline">
                        Zur Service-Seite
                      </span>
                    </Link>
                  </div>
                </div>
              )}
            </li>

            {/* Dropdown for mobile */}
            <li className="relative group lg:hidden ">
              <span
                onClick={() => handleDropdownToggle(!isDropdownOpen)}
                className="transition text-xl duration-300 hover:text-gray-900 cursor-pointer pl-10 flex items-center md:text-base"
              >
                Dienstleistungen <FaChevronDown className="ml-2 h-4 w-4" />
              </span>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isDropdownOpen ? "max-h-96" : "max-h-0"
                }`}
              >
                <ul className="p-4 space-y-2 text-center  text-lg font-light">
                  <li>
                    <Link
                      href="/website-erstellen-lassen-wien/"
                      prefetch={true}
                    >
                      <span
                        className="block py-2 hover:bg-gray-100"
                        onClick={() => {
                          handleDropdownToggle(false); // Close the dropdown
                          setIsOpen(false); // Close the burger menu
                        }}
                      >
                        Webdesign
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/app-entwicklung-wien/" prefetch={true}>
                      <span
                        className="block py-2 hover:bg-gray-100"
                        onClick={() => {
                          handleDropdownToggle(false); // Close the dropdown
                          setIsOpen(false); // Close the burger menu
                        }}
                      >
                        App Entwicklung
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/onlineshop-agentur-in-wien/" prefetch={true}>
                      <span
                        className="block py-2 hover:bg-gray-100"
                        onClick={() => {
                          handleDropdownToggle(false); // Close the dropdown
                          setIsOpen(false); // Close the burger menu
                        }}
                      >
                        Online Shop Erstellung
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/grafik-design/" prefetch={true}>
                      <span
                        className="block py-2 hover:bg-gray-100"
                        onClick={() => {
                          handleDropdownToggle(false); // Close the dropdown
                          setIsOpen(false); // Close the burger menu
                        }}
                      >
                        Grafikdesign
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/ux-agentur-wien/" prefetch={true}>
                      <span
                        className="block py-2 hover:bg-gray-100"
                        onClick={() => {
                          handleDropdownToggle(false); // Close the dropdown
                          setIsOpen(false); // Close the burger menu
                        }}
                      >
                        UI/UX Design
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/social-media-agentur-wien/" prefetch={true}>
                      <span
                        className="block py-2 hover:bg-gray-100"
                        onClick={() => {
                          handleDropdownToggle(false); // Close the dropdown
                          setIsOpen(false); // Close the burger menu
                        }}
                      >
                        Social Media Marketing
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/seo-wien/" prefetch={true}>
                      <span
                        className="block py-2 hover:bg-gray-100"
                        onClick={() => {
                          handleDropdownToggle(false);
                          setIsOpen(false);
                        }}
                      >
                        SEO
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>

            <li>
              <Link
                href="/projects/"
                onClick={() => setIsOpen(false)}
                prefetch={true}
              >
                <span className="transition duration-300 hover:text-gray-900 text-xl md:text-base">
                  Referenzen
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/blog/"
                onClick={() => setIsOpen(false)}
                prefetch={true}
              >
                <span className="transition duration-300 hover:text-gray-900 text-xl md:text-base">
                  Blog
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/karriere/"
                onClick={() => setIsOpen(false)}
                prefetch={true}
              >
                <span className="transition duration-300 hover:text-gray-900 text-xl md:text-base">
                  Karriere
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/kontakt/"
                onClick={() => setIsOpen(false)}
                prefetch={true}
              >
                <span className="text-black text-xl md:text-base md:text-white md:bg-black md:px-10 md:py-3 md:rounded-sm transition duration-300">
                  Kontakt
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
