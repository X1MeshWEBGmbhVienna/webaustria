// _document.tsx
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="de">
      <Head>
        <meta charSet="UTF-8" />
        {/** Removed tracker preconnects (GTM/Hotjar/Facebook) to avoid preloading before consent */}
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="" />
        <link rel="dns-prefetch" href="//assets.calendly.com" />
        <link rel="preconnect" href="https://backend.web-austria.at" crossOrigin="" />
        <link rel="dns-prefetch" href="//backend.web-austria.at" />
        
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
