import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import Script from "next/script";
import "../style/globals.css";
import { Poppins } from "next/font/google";
import { AppProps } from "next/app";
import { BlogProvider } from "@/lib/contexts/BlogContext";

// Dynamically import components
const Header = dynamic(() => import("../components/header"), { ssr: true });
const Footer = dynamic(() => import("./footer"), { ssr: true });
const CookieBanner = dynamic(() => import("./CokieBanner"), { ssr: false });

// Optimized font import
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"] });

function MyApp({ Component, pageProps }: AppProps) {
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [hotjarLoaded, setHotjarLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setShowCookieBanner(true);
    } else {
      const parsedConsent = JSON.parse(consent);
      handleConsent(parsedConsent);
    }
  }, []);

  useEffect(() => {
    const handleRouteChange = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router]);

  const handleConsent = (consent: {
    necessary: boolean;
    preferences?: boolean;
    statistics?: boolean;
    marketing?: boolean;
  }) => {
    localStorage.setItem("cookieConsent", JSON.stringify(consent));

    if (consent.statistics) {
      loadHotjar();
      loadGtm();
    }

    setShowCookieBanner(false);
  };

  const loadGtm = () => {
    if (typeof window === "undefined") return;
    if ((window as any).gtmLoaded) return;
    const script = document.createElement("script");
    script.innerHTML = `
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-5MDD6ZWC');
    `;
    document.head.appendChild(script);
    (window as any).gtmLoaded = true;
  };

  // preferences placeholder (e.g., theme, UI choices) – no network by default
  const loadPreferences = () => {};

  const loadHotjar = () => {
    if (!hotjarLoaded) {
      const hotjarScript = document.createElement("script");
      hotjarScript.async = true;
      hotjarScript.src = "https://static.hotjar.com/c/hotjar-5086772.js?sv=6"; // Replace with your Site ID
      document.head.appendChild(hotjarScript);

      setHotjarLoaded(true);
    }
  };

  // GA & FB Pixel are deployed via GTM after consent

  return (
    <div className={poppins.className}>
      {/* Tracking-Skripte werden über Consent nachgeladen */}
      {/* <script
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "q1dgx3kq30");
            `,
        }}
      /> */}
      {/* Tracking managed via GTM after consent */}

      <Header />
      <BlogProvider>
        <Component {...pageProps} />
      </BlogProvider>
      {showCookieBanner && <CookieBanner onConsentChange={handleConsent} />}
      <Footer reopenCookieBanner={() => setShowCookieBanner(true)} />
    </div>
  );
}

export default MyApp;
