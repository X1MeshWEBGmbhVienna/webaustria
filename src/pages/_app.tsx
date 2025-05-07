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
const poppins = Poppins({ subsets: ["latin"], weight: "400" });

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

    if (consent.preferences) {
      loadPreferences();
    }
    if (consent.statistics) {
      loadHotjar();
    }
    if (consent.marketing) {
      loadFacebookPixel();
    }

    setShowCookieBanner(false);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const script = document.createElement("script");
      script.innerHTML = `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-5MDD6ZWC');
      `;
      document.head.appendChild(script);
    }
  }, []);

  const loadPreferences = () => {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Poppins&display=swap";
    document.head.appendChild(fontLink);
  };

  const loadHotjar = () => {
    if (!hotjarLoaded) {
      const hotjarScript = document.createElement("script");
      hotjarScript.async = true;
      hotjarScript.src = "https://static.hotjar.com/c/hotjar-5086772.js?sv=6"; // Replace with your Site ID
      document.head.appendChild(hotjarScript);

      setHotjarLoaded(true);
    }
  };

  const loadFacebookPixel = () => {
    const fbPixelScript = document.createElement("script");
    fbPixelScript.src = "https://connect.facebook.net/en_US/fbevents.js";
    fbPixelScript.async = true;
    document.head.appendChild(fbPixelScript);
  };

  return (
    <div className={poppins.className}>
      {/* Google Analytics */}
      <Script
        src="https://www.google-analytics.com/analytics.js"
        strategy="lazyOnload"
      />

      {/* Hotjar */}
      <Script id="hotjar-init" strategy="lazyOnload">
        {`
          (function(h,o,t,j,a,r){
              h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
              h._hjSettings={hjid:5086772,hjsv:6}; 
              a=o.getElementsByTagName('head')[0];
              r=o.createElement('script');r.async=1;
              r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
              a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        `}
      </Script>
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
      {/* Facebook Pixel */}
      <Script id="facebook-pixel" strategy="lazyOnload">
        {`
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', 'YOUR_PIXEL_ID'); // Replace YOUR_PIXEL_ID with your actual Pixel ID
    fbq('track', 'PageView');
  `}
      </Script>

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
