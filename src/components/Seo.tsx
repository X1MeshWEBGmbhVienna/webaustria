import Head from "next/head";
import { useRouter } from "next/router";

type SeoProps = {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  type?: "website" | "article";
};

const BASE_URL = "https://www.web-austria.at";

export default function Seo({ title, description, canonical, ogImage, type = "website" }: SeoProps) {
  const router = useRouter();
  const path = router?.asPath || "/";
  const url = canonical || `${BASE_URL}${path.endsWith("/") ? path : `${path}/`}`;

  const image = ogImage || `${BASE_URL}/assets/images/Home-image.png`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Hreflang self-reference (AT German) and x-default */}
      <link rel="alternate" hrefLang="de-AT" href={url} />
      <link rel="alternate" hrefLang="x-default" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Web Austria" />
      <meta property="og:locale" content="de_AT" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}
