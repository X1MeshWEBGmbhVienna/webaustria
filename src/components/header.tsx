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
  const [scrolled, setScrolled] = useState(false);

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

  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsDropdownOpen((v) => !v);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIsDropdownOpen(true);
    } else if (e.key === "Escape") {
      setIsDropdownOpen(false);
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    // Sticky header visual state
    const onScroll = () => setScrolled(window.scrollY > 8);
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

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
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", onScroll as any);
      }
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled || isOpen
          ? "bg-white/90 backdrop-blur border-b border-gray-200"
          : "bg-white/70 backdrop-blur"
      }`}
      role="banner"
    >
      <div className="max-w-7xl md:px-0 px-4 mx-auto flex items-center justify-between py-3">
        {/* Logo (hidden on mobile) */}
        <div className="text-2xl font-bold relative z-50 hidden lg:block">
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
            className="text-gray-700 hover:text-blue-700 focus:outline-none z-50 relative"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
          >
            {isOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>

        {/* Navigation */}
        <nav
          id="primary-navigation"
          aria-label="Hauptnavigation"
          className={`lg:flex lg:items-center ${
            isOpen
              ? "fixed top-0 left-0 w-full h-screen bg-white z-40 flex-col items-center justify-center space-y-4 lg:static lg:flex-row lg:space-x-8 lg:bg-transparent lg:h-auto overflow-y-auto max-h-screen"
              : "hidden"
          }`}
          role="navigation"
        >
          {isOpen && (
            <div className="absolute top-4 right-4 lg:hidden">
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-blue-700"
                aria-label="Menü schließen"
              >
                <HiX size={24} />
              </button>
            </div>
          )}
          {/* No logo in mobile menu */}
          <ul
            className={`flex flex-col ${
              isOpen ? "items-center" : "lg:flex-row"
            } lg:space-x-8 lg:space-y-0 space-y-4 md:pt-0 pt-24 items-center`}
          >
            <li>
              <Link href="/" onClick={() => setIsOpen(false)} prefetch={true}>
                <span className="inline-flex items-center h-10 px-1 font-medium transition-colors duration-200 text-gray-800 hover:text-blue-700 text-[16px]">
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
                <span className="inline-flex items-center h-10 px-1 font-medium transition-colors duration-200 text-gray-800 hover:text-blue-700 text-[16px] whitespace-nowrap">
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
              <span
                className="inline-flex items-center h-10 px-1 font-medium transition-colors duration-200 text-gray-800 hover:text-blue-700 cursor-pointer text-[16px]"
                tabIndex={0}
                role="button"
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
                onKeyDown={handleDropdownKeyDown}
              >
                Dienstleistungen <FaChevronDown className="ml-2 h-4 w-4" aria-hidden="true" />
              </span>

              {isDropdownOpen && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 lg:w-[980px] w-[320px] rounded-2xl bg-white shadow-[0_20px_40px_rgba(2,6,23,0.08)] p-6 border border-gray-200 z-10">
                  <div className="absolute top-0 left-1/2 w-4 h-4 bg-white border-l border-t border-gray-200 rotate-45 transform -translate-y-2" />

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-[15px]">
                    {/* Webentwicklung Section */}
                    <div>
                      <h4 className="text-gray-500 mb-2 text-[12px] tracking-wide uppercase">Webentwicklung</h4>
                      <ul>
                        <li className="mb-2">
                          <Link
                            href="/website-erstellen-lassen-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-gray-800">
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
                            <span className="block py-2 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-gray-800">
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
                            <span className="block py-2 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-gray-800">
                              Online Shop Erstellung
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                    {/* Design & Branding Section */}
                    <div>
                      <h4 className="text-gray-500 mb-2 text-[12px] tracking-wide uppercase">Design & Branding</h4>
                      <ul>
                        <li className="mb-2">
                          <Link
                            href="/grafik-design/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-gray-800">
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
                            <span className="block py-2 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-gray-800">
                              UI/UX Design
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                    {/* Digital Marketing Section */}
                    <div>
                      <h4 className="text-gray-500 mb-2 text-[12px] tracking-wide uppercase">Digital Marketing</h4>
                      <ul>
                        <li className="mb-2">
                          <Link
                            href="/social-media-agentur-wien/"
                            onClick={handleLinkClick}
                            prefetch={true}
                          >
                            <span className="block py-2 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-gray-800">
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
                            <span className="block py-2 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors font-medium text-gray-800">
                              SEO
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="border-t border-gray-100 my-4 lg:block hidden"></div>
                  {/* Link to Service Page */}
                  <div className="mt-4 text-center lg:block hidden">
                    <Link
                      href="/webdesign-und-entwicklungsdienste/"
                      prefetch={true}
                    >
                      <span className="inline-flex items-center justify-center h-10 px-4 rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-500 shadow hover:opacity-95 transition font-medium">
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
                className="transition-colors duration-200 text-gray-800 hover:text-blue-700 cursor-pointer pl-10 flex items-center text-[18px]"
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
                        className="block py-2 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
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
                        className="block py-2 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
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
                        className="block py-2 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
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
                        className="block py-2 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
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
                        className="block py-2 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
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
                        className="block py-2 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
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
                        className="block py-2 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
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
                <span className="inline-flex items-center h-10 px-1 font-medium transition-colors duration-200 text-gray-800 hover:text-blue-700 text-[16px]">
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
                <span className="inline-flex items-center h-10 px-1 font-medium transition-colors duration-200 text-gray-800 hover:text-blue-700 text-[16px]">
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
                <span className="inline-flex items-center h-10 px-1 font-medium transition-colors duration-200 text-gray-800 hover:text-blue-700 text-[16px]">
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
                <span className="inline-flex items-center justify-center h-10 px-5 text-[16px] text-white font-medium bg-gradient-to-r from-blue-600 to-indigo-500 rounded-xl shadow-[0_8px_24px_rgba(37,99,235,0.35)] hover:opacity-95 transition">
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
