export type BlogPostMeta = {
  id: number;
  slug: string;
  title: string;
  date: string; // ISO date string
  category: string;
  image: string;
  excerpt: string;
};

const blogPosts: BlogPostMeta[] = [
  {
    id: 10,
    slug: "heben-sie-ihre-online-prsenz-mit-mageschneiderter-wordpress-entwicklung-von-web-austria-hervor",
    title:
      "Heben Sie Ihre Online-Präsenz mit maßgeschneiderter WordPress-Entwicklung hervor",
    date: "2024-10-05",
    category: "WordPress",
    image: "/assets/images/blog-22.png",
    excerpt:
      "Wie individuelle WordPress-Themes, performante Komponenten und WooCommerce-Integrationen Websites schneller, sicherer und redaktionsfreundlicher machen.",
  },
  {
    id: 9,
    slug: "profitieren-sie-von-sterreichs-digitalisierungsfrderungen",
    title: "Profitieren Sie von Österreichs Digitalisierungsförderungen",
    date: "2024-09-18",
    category: "Digitalisierung",
    image: "/assets/images/blog11.png",
    excerpt:
      "Überblick zu aktuellen Digitalisierungsförderungen in Österreich, inklusive Praxisbeispielen und Tipps zur erfolgreichen Antragstellung.",
  },
  {
    id: 8,
    slug: "seo-oesterreich-wie-seo-die-nutzererfahrung-verbessert-und-die-conversion-raten-steigert",
    title:
      "SEO Österreich: Wie SEO die Nutzererfahrung verbessert und Conversion-Raten steigert",
    date: "2024-08-12",
    category: "SEO",
    image: "/assets/images/seo-news.jpg",
    excerpt:
      "Welche Experience-Signale Google misst, wie Core Web Vitals und interne Links zusammenspielen und warum UX direkt auf Conversion-Raten wirkt.",
  },
  {
    id: 7,
    slug: "warum-mobile-optimierung-fr-deinen-onlineshop-unverzichtbar-ist2",
    title: "Warum Mobile-Optimierung für deinen Onlineshop unverzichtbar ist",
    date: "2024-07-30",
    category: "E-Commerce",
    image: "/assets/images/blog11.png",
    excerpt:
      "Mobile UX, Ladezeiten und Payment-Flows entscheiden über Umsatz – so reduzieren Progressive Web Apps und schnelle Checkout-Prozesse Absprünge.",
  },
  {
    id: 6,
    slug: "wie-seo-deinen-onlineshop-voranbringen-kann",
    title: "Wie SEO deinen Onlineshop voranbringen kann",
    date: "2024-07-10",
    category: "SEO",
    image: "/assets/images/blog-22.png",
    excerpt:
      "Von technischen Fundamentals bis zu Content-Clustern: Strategien, mit denen Onlinehändler Sichtbarkeit, Vertrauen und Warenkorbwert steigern.",
  },
  {
    id: 5,
    slug: "was-ist-webdesign",
    title: "Was ist Webdesign? Definition, Prozess & Wirkung",
    date: "2024-06-15",
    category: "Webdesign",
    image: "/assets/images/blogwas.png",
    excerpt:
      "Webdesign verbindet Ästhetik, Informationsarchitektur und Performance. Ein Leitfaden zu Prozessen, Rollen und messbaren Ergebnissen.",
  },
  {
    id: 4,
    slug: "webdesign-oesterreich",
    title: "Webdesign Österreich: Strategie, UX & Performance",
    date: "2024-05-28",
    category: "Webdesign",
    image: "/assets/images/blog11.png",
    excerpt:
      "Welche UX-Muster, CMS-Stacks und Quality-Assurance-Schritte moderne Webauftritte in Österreich erfolgreich machen.",
  },
  {
    id: 3,
    slug: "wie-grafikdesign-die-benutzererfahrung-verbessert",
    title: "Wie Grafikdesign die Benutzererfahrung verbessert",
    date: "2024-05-10",
    category: "Grafikdesign",
    image: "/assets/images/blog11.png",
    excerpt:
      "Warum Layout-Systeme, Typografie und Farbkontraste die Orientierung erleichtern und Conversion-Pfade beschleunigen.",
  },
  {
    id: 2,
    slug: "wie-gutes-uiux-design-die-konversionsraten-steigern-kann",
    title: "Wie gutes UI/UX-Design die Konversionsraten steigern kann",
    date: "2024-04-25",
    category: "UX Design",
    image: "/assets/images/ui-ux-news.png",
    excerpt:
      "Fokussierte Value-Propositions, Micro-Interactions und Barrierefreiheit sorgen für klarere Journeys und höhere Abschlussquoten.",
  },
  {
    id: 1,
    slug: "webdesign-salzburg-agentur",
    title: "Webdesign Salzburg: Digitale Auftritte mit Wirkung",
    date: "2024-04-05",
    category: "Webdesign",
    image: "/assets/images/blog-22.png",
    excerpt:
      "Wie lokale Unternehmen mit responsiven Designs, schnellem Hosting und regionalem SEO mehr Leads aus Salzburg gewinnen.",
  },
];

export const sortedBlogPosts: BlogPostMeta[] = [...blogPosts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

export const getLatestBlogPosts = (count = 3): BlogPostMeta[] =>
  sortedBlogPosts.slice(0, Math.max(0, count));

export const resolveBlogImage = (image?: string): string => {
  if (!image) return "/assets/images/blog11.png";
  if (image.startsWith("http") || image.startsWith("/")) return image;
  return `/${image.replace(/^\//, "")}`;
};

export default blogPosts;
