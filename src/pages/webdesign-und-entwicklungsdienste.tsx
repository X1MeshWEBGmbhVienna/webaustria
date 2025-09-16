import Head from "next/head";
import Seo from "../components/Seo";
import Link from "next/link";
import Image from "next/image";
import Section from "../components/Section";
import CalendlyBooking2 from "../components/CalendlyBooking2";
import StickyBottomCTA from "../components/StickyBottomCTA";

// Assets (Referenzen / Testimonials)
import Mark from "../../public/assets/images/marku1.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";
import Project1 from "../../public/assets/images/mark-ref.png";
import Project2 from "../../public/assets/images/osteopathie-home.png";
import Project3 from "../../public/assets/images/physio-home1.png";
import Project4 from "../../public/assets/images/alushaj-home.png";
import Project5 from "../../public/assets/images/notrufe-home.png";
import Project10 from "../../public/assets/images/ventum-home.png";

const WebdesignUndEntwicklungsdienste = () => {
  const projects = [
    { id: 1, image: Project1, category: "UI/UX Design, Webentwicklung, Branding", title: "MARKU Steuerberatung", url: "/referenzen/marku/" },
    { id: 2, image: Project10, category: "UI/UX Design, Webentwicklung", title: "Ventum Consulting", url: "/referenzen/ventum/" },
    { id: 3, image: Project2, category: "UI/UX Design", title: "Osteopathie Wien", url: "/referenzen/osteopathie/" },
    { id: 4, image: Project3, category: "UI/UX Design", title: "Physio in Motion", url: "/referenzen/physio/" },
    { id: 5, image: Project4, category: "UI/UX Design, Webentwicklung", title: "Alushaj Sanierungen & Installationen", url: "/referenzen/alushaj/" },
    { id: 6, image: Project5, category: "UI/UX Design", title: "Notruf Niederösterreich", url: "/referenzen/notrufe/" },
  ];

  return (
    <>
      <Seo
        title="Webdesign & Entwicklungsdienste – Web Austria"
        description="Webdesign, Webentwicklung, E‑Commerce, Branding, SEO und Marketing – Full‑Service aus Wien. Jetzt kostenlos beraten lassen."
        canonical="https://www.web-austria.at/webdesign-und-entwicklungsdienste/"
      />

      {/* Hero – Sandbox‑Style */}
      <Section id="hero" bg="bg-gradient-to-b from-white to-blue-50" padding="py-10 md:py-16" innerClassName="relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full mb-4">Digital stark. Sichtbar wachsen.</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.2] md:leading-[1.35]">
            Webdesign & Entwicklungsdienste
            <span className="block bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">aus Wien – für messbare Ergebnisse</span>
          </h1>
          <p className="mt-4 text-gray-600 md:text-lg">Strategie, Design, Entwicklung und Vermarktung – alles aus einer Hand. Planbar, transparent und auf Conversion optimiert.</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <a href="#calendly" className="inline-flex w-full sm:w-auto items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">Kostenloses Erstgespräch</a>
            <Link href="tel:+436766559798" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm">
              Jetzt anrufen
            </Link>
          </div>
          <p className="mt-3 text-xs text-gray-500">Dauer: ca. 30 Minuten · Online oder persönlich in Wien</p>
          {/* Quick Links (Chips) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {[
              { href: "/website-erstellen-lassen-wien/", label: "Website erstellen" },
              { href: "/onlineshop-agentur-in-wien/", label: "Online Shop" },
              { href: "/seo-wien/", label: "SEO" },
              { href: "/ux-agentur-wien/", label: "UI/UX" },
              { href: "/grafik-design/", label: "Branding" },
              { href: "/app-entwicklung-wien/", label: "App" },
            ].map((c, i) => (
              <Link
                key={i}
                href={c.href}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-white border border-gray-200 text-gray-800 hover:border-blue-300 hover:text-blue-700 transition"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
        {/* KPIs */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {[
            { k: "150+", l1: "Projekte", l2: "erfolgreich umgesetzt" },
            { k: "98%", l1: "Zufriedenheit", l2: "laut Kundenfeedback" },
            { k: "5+", l1: "Jahre", l2: "Erfahrung im Web" },
            { k: "Support", l1: "aus Wien", l2: "persönlich & schnell" },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-6 text-center">
              <div className={`text-3xl font-extrabold ${i===3? 'text-violet-600':'text-blue-600'}`}>{s.k}</div>
              <div className="mt-1 text-gray-700 text-sm">{s.l1} · {s.l2}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Alle Leistungen – Verlinkungen zu allen Service-Seiten */}
      <Section id="alle-leistungen" bg="bg-white" padding="py-10 md:py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Alle Leistungen</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Direkt zur passenden Seite – kompakt und übersichtlich.</p>
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { href: "/website-erstellen-lassen-wien/", label: "Website erstellen lassen", icon: "🧭" },
            { href: "/webdesign-und-entwicklungsdienste/", label: "Webdesign & Entwicklung", icon: "🎨" },
            { href: "/onlineshop-agentur-in-wien/", label: "Online Shop Erstellung", icon: "🛒" },
            { href: "/app-entwicklung-wien/", label: "App Entwicklung", icon: "📱" },
            { href: "/grafik-design/", label: "Grafikdesign", icon: "🖌️" },
            { href: "/ux-agentur-wien/", label: "UI/UX Design", icon: "🧩" },
            { href: "/seo-wien/", label: "SEO", icon: "🔍" },
            { href: "/social-media-agentur-wien/", label: "Social Media Marketing", icon: "📣" },
            { href: "/wordpress-agentur-wien/", label: "WordPress Agentur", icon: "🧱" },
            { href: "/webdesign-graz/", label: "Webdesign Graz", icon: "📍" },
            { href: "/homepage-erstellen-lassen/", label: "Homepage erstellen lassen", icon: "🏠" },
            { href: "/services/", label: "Alle Services", icon: "✨" },
          ].map((s, i) => (
            <Link
              key={i}
              href={s.href}
              className="group rounded-2xl bg-white border border-gray-200 p-6 shadow-sm hover:border-blue-300 hover:shadow-[0_10px_28px_rgba(37,99,235,0.15)] transition"
            >
              <div className="h-10 w-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center text-lg">{s.icon}</div>
              <h3 className="mt-3 text-lg font-semibold text-gray-900 group-hover:text-blue-700">{s.label}</h3>
              <span className="mt-1 inline-flex items-center gap-1 text-sm text-blue-600">Mehr erfahren →</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Vorteile – Sandbox‑Style */}
      <Section id="vorteile" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Warum mit Web Austria?</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Fokus auf Wirkung: schnelle Ladezeiten, starke UX und SEO‑Fundament für mehr Leads.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { title: 'Messbar erfolgreich', desc: 'Tracking ab Tag 1 – wir messen, was zählt: Anfragen, Anrufe, Umsatz.', tint: 'bg-sky-50', icon: '📈' },
            { title: 'Schnell & stabil', desc: 'Core Web Vitals im Blick: performante, saubere Implementierung ohne Ballast.', tint: 'bg-emerald-50', icon: '⚡' },
            { title: 'SEO‑ready', desc: 'Onpage‑Basics, strukturierte Inhalte und interne Verlinkung für Sichtbarkeit.', tint: 'bg-indigo-50', icon: '🔍' },
            { title: 'Conversion‑stark', desc: 'Klarer Aufbau, überzeugende Microcopy und CTAs, die geklickt werden.', tint: 'bg-amber-50', icon: '🎯' },
            { title: 'End‑to‑end', desc: 'Von Strategie über Design bis Betrieb – ein Team, ein Prozess.', tint: 'bg-purple-50', icon: '🧩' },
            { title: 'Wartung inklusive', desc: 'Updates, Security, Monitoring und Weiterentwicklung nach Launch.', tint: 'bg-rose-50', icon: '🛠️' },
          ].map((b, i) => (
            <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
              <div className={`h-10 w-10 ${b.tint} rounded-lg flex items-center justify-center`}>
                <span className="text-lg">{b.icon}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{b.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{b.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Leistungen – Sandbox‑Style Cards */}
      <Section id="leistungen" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Unsere Leistungen</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Von Website bis E‑Commerce, von Branding bis SEO – modular kombinierbar.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { title: 'Webdesign & Entwicklung', bullets: ['Landingpages & Websites','Headless/Next.js','Webapps & Portale','Relaunch & Migration'], tint: 'bg-indigo-50', color: 'text-indigo-600' },
            { title: 'E‑Commerce', bullets: ['Shopify & WooCommerce','Checkout & Payment','Versand & Tax','CRO'], tint: 'bg-emerald-50', color: 'text-emerald-600' },
            { title: 'Branding & Design', bullets: ['Logo & CI','Brand Assets','Print & Werbemittel','Storytelling'], tint: 'bg-rose-50', color: 'text-rose-600' },
            { title: 'UX/UI Design', bullets: ['User Flows','High‑Fi Screens','Design System','Prototyping/Tests'], tint: 'bg-sky-50', color: 'text-sky-600' },
            { title: 'SEO & Content', bullets: ['Technisches SEO','Local SEO (Wien)','Keyword/Content','Schema/Links'], tint: 'bg-amber-50', color: 'text-amber-700' },
            { title: 'Online Marketing', bullets: ['Google/Meta Ads','Retargeting','Funnels','E‑Mail/Automationen'], tint: 'bg-fuchsia-50', color: 'text-fuchsia-600' },
            { title: 'Wartung & Support', bullets: ['Updates/Security','Monitoring/Backups','SLA/Ticketing','Roadmap'], tint: 'bg-blue-50', color: 'text-blue-600' },
            { title: 'Automatisierung', bullets: ['CRM/ERP','APIs/Webhooks','Zapier/Make','Workflows'], tint: 'bg-teal-50', color: 'text-teal-700' },
            { title: 'Performance & Analytics', bullets: ['Core Web Vitals','GA4/GSC','Dashboards','A/B‑Tests'], tint: 'bg-gray-50', color: 'text-gray-700' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <div className={`h-10 w-10 ${s.tint} rounded-lg flex items-center justify-center`}>
                <span className={`text-lg ${s.color}`}>⚙️</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{s.title}</h3>
              <ul className="mt-3 space-y-1 text-gray-700 text-sm">
                {s.bullets.map((b: string, bi: number) => (
                  <li key={bi} className="flex items-start gap-2"><span className="text-blue-600">•</span><span>{b}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Prozess – Sandbox‑Style */}
      <Section id="prozess" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">So arbeiten wir</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Transparent, strukturiert und zügig – mit klaren Meilensteinen.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { t:'Erstgespräch', d:'Ziele, Zielgruppen, Wettbewerb – wir stecken den Rahmen ab.', ico:'💬' },
            { t:'Angebot & Plan', d:'Roadmap, Timings und Fixpreis – klar und nachvollziehbar.', ico:'🗓️' },
            { t:'Umsetzung', d:'Design, Content, Entwicklung & SEO – eng abgestimmt.', ico:'🧱' },
            { t:'Launch & Betreuung', d:'Monitoring, Updates und Weiterentwicklung nach Bedarf.', ico:'🚀' },
          ].map((c, i) => (
            <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center text-lg">{c.ico}</div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{c.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Projekte – Referenzen */}
      <Section id="projekte" bg="bg-white" padding="py-14 md:py-20">
        <p className="uppercase text-sm text-gray-500">Unsere Projekte</p>
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Ausgewählte Referenzen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Link href={project.url} key={project.id} className="group">
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-transform group-hover:translate-y-[-2px]">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="w-full h-80 object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="p-5">
                  <p className="text-sm text-gray-600 mb-1">{project.category}</p>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Testimonials – kompakt */}
      <Section id="testimonials" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <p className="uppercase text-sm text-gray-500">Testimonials</p>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Was unsere Kund:innen sagen</h2>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[{
            quote: 'Das Logo, Branding und Webdesign spiegeln genau das wider, was wir vermitteln möchten – Klarheit, Vertrauen und Persönlichkeit.',
            name: 'Mark Marku', role: 'Geschäftsführung', avatar: Mark
          },{
            quote: 'Moderner Onlineshop, reibungsloser Prozess und starke SEO‑Basis – unsere Sichtbarkeit ist deutlich gestiegen.',
            name: 'Fisnik Gjikokaj', role: 'Geschäftsführung', avatar: Ekena
          }].map((t, i) => (
            <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
              <p className="text-gray-800">“{t.quote}”</p>
              <div className="flex items-center gap-3 mt-4">
                <Image src={t.avatar} alt={t.name} width={48} height={48} className="rounded-sm" />
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-gray-600">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Calendly Booking – Sandbox Widget */}
  <CalendlyBooking2 id="calendly" />

      {/* Abschluss‑CTA */}
  <Section id="cta" bg="bg-white" padding="py-16">
        <div className="rounded-2xl bg-gray-50 border border-gray-200 p-6 md:p-8">
          <div className="md:flex items-center justify-between gap-6">
            <p className="text-lg md:text-2xl text-gray-900">Bereit, gemeinsam zu wachsen? Sichern Sie sich Ihr unverbindliches Erstgespräch.</p>
            <div className="mt-4 md:mt-0 flex gap-3">
              <a href="#calendly" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">Kostenlose Beratung</a>
              <Link href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 transition">Kontakt</Link>
            </div>
          </div>
        </div>
  </Section>

      {/* Sticky CTA (mobile) */}
      <StickyBottomCTA href="#calendly" label="Kostenloses Erstgespräch" />
    </>
  );
};

export default WebdesignUndEntwicklungsdienste;
