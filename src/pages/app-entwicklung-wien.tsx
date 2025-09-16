import Head from "next/head";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import Section from "../components/Section";
import CalendlyBooking2 from "../components/CalendlyBooking2";
import ProjectsSlider from "../components/ProjectsSlider";

// Avatars for compact testimonials
import Mark from "../../public/assets/images/marku1.png";
import Ekena from "../../public/assets/images/ekena-fis.jpg";

const AppEntwicklungWien = () => {
  const StickyEmailButton = dynamic(() => import("../components/StickyEmailButton"), { ssr: false });
  const kpis = [
    { k: "30+", l1: "Mobile Apps", l2: "konzipiert & gebaut" },
    { k: "98%", l1: "Zufriedenheit", l2: "laut Kundenfeedback" },
    { k: "<2s", l1: "Startzeit", l2: "Core Web Vitals" },
    { k: "Wien", l1: "nah & schnell", l2: "Support aus AT" },
  ];

  const services = [
    { title: "iOS & Android (Native)", bullets: ["Swift/SwiftUI","Kotlin","Hardware & Sensors","App Store/Play Console"], tint: "bg-indigo-50", color: "text-indigo-600" },
    { title: "Cross‑Platform", bullets: ["React Native","Flutter","One Codebase","Fast Iteration"], tint: "bg-sky-50", color: "text-sky-600" },
    { title: "Web‑ & PWAs", bullets: ["Next.js","Offline‑Fähigkeit","Installierbar","SEO‑Vorteile"], tint: "bg-emerald-50", color: "text-emerald-600" },
    { title: "Backend & APIs", bullets: ["Node.js/Nest","Firebase/AWS","Auth & Payments","Scalable DB"], tint: "bg-rose-50", color: "text-rose-600" },
    { title: "UX/UI für Apps", bullets: ["User Flows","Design System","Prototypen","Tests"], tint: "bg-amber-50", color: "text-amber-600" },
    { title: "Launch & ASO", bullets: ["Store‑Listing","Screenshots","Tracking/Consent","Review‑Flow"], tint: "bg-fuchsia-50", color: "text-fuchsia-600" },
    { title: "QA & Testing", bullets: ["E2E & Unit","Crashlytics","Beta via TestFlight","Device‑Matrix"], tint: "bg-blue-50", color: "text-blue-600" },
    { title: "Wartung & Updates", bullets: ["Security/OS Updates","Monitoring","SLA","Roadmap"], tint: "bg-teal-50", color: "text-teal-700" },
    { title: "Analytics & Growth", bullets: ["Events/Funnels","Push‑Kampagnen","A/B‑Tests","CRO"], tint: "bg-gray-50", color: "text-gray-700" },
  ];

  const process = [
    { t: "Discovery", d: "Ziele, Use‑Cases, Markt & Risiken klar definieren.", ico: "🔍" },
    { t: "Prototyp", d: "Klickbarer Prototyp, frühes Nutzer‑Feedback.", ico: "🧪" },
    { t: "Build", d: "Agile Sprints, saubere Architektur & QA.", ico: "🧱" },
    { t: "Launch+", d: "Rollout, ASO, Monitoring & iteratives Wachstum.", ico: "🚀" },
  ];

  const stack = [
    "React Native","Flutter","Swift","Kotlin","Next.js","Node.js","Firebase","AWS"
  ];

  return (
    <>
      <Head>
        <title>App Entwicklung Wien – Native, Hybrid & Webapps | Web Austria</title>
        <meta name="description" content="App Entwicklung aus Wien: iOS, Android, React Native, Flutter und Webapps. End‑to‑end – von Discovery über UX/UI bis Launch, ASO und Wartung." />
        <link rel="canonical" href="https://www.web-austria.at/app-entwicklung-wien/" />
        <meta property="og:title" content="App Entwicklung Wien – Native, Hybrid & Webapps" />
        <meta property="og:description" content="Strategie, Design, Entwicklung und Wachstum aus einer Hand. Jetzt kostenlos beraten lassen." />
        <meta property="og:url" content="https://www.web-austria.at/app-entwicklung-wien/" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Was kostet App Entwicklung in Wien?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Die Kosten hängen von Funktionsumfang, Plattformen (iOS/Android/Web), Integrationen und Zeitplan ab. MVPs starten häufig ab ca. 18.000 €; komplexere Apps liegen darüber. Wir erstellen nach einem kurzen Gespräch eine klare, verbindliche Schätzung."
                }
              },
              {
                "@type": "Question",
                name: "Native App oder Cross‑Platform?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Für maximale Performance und Hardware‑Nutzung empfehlen wir native Entwicklung (Swift/Kotlin). Für schnellere Time‑to‑Market und einheitlichen Code empfehlen wir React Native oder Flutter. Wir beraten abhängig von Use‑Case, Budget und Roadmap."
                }
              },
              {
                "@type": "Question",
                name: "Wie lange dauert die Entwicklung?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Discovery und Prototyp dauern oft 2–4 Wochen, die Umsetzung eines MVPs 6–12 Wochen. Abhängig vom Umfang und Verfügbarkeit der Inhalte kann die Time‑to‑Market variieren."
                }
              },
              {
                "@type": "Question",
                name: "Übernehmt ihr Wartung und Updates?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ja. Wir bieten SLAs, Monitoring, Crashlytics, OS‑ & Security‑Updates sowie Weiterentwicklung auf Basis von Analytics und Nutzerfeedback."
                }
              }
            ]
          })
        }} />
      </Head>

      {/* Hero – Sandbox‑Style */}
      <Section id="hero" bg="bg-gradient-to-b from-white to-blue-50" padding="py-10 md:py-16" innerClassName="relative z-10">
        {/* Hidden anchor for StickyEmailButton viewport logic */}
        <div id="hero1" className="sr-only" aria-hidden="true" />
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 text-[12px] tracking-wide bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full mb-4">Apps, die genutzt werden – und wirken.</span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.2] md:leading-[1.35]">
            App Entwicklung in Wien
            <span className="block bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent">für iOS, Android und Web</span>
          </h1>
          <p className="mt-4 text-gray-600 md:text-lg">Von der Idee zum produktiven Release: Discovery, Prototyping, Entwicklung, ASO und kontinuierliche Weiterentwicklung – klar, schnell, messbar.</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <a href="#calendly" className="inline-flex w-full sm:w-auto items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">Kostenloses Erstgespräch</a>
            <Link href="tel:+436766559798" className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm">
              Jetzt anrufen
            </Link>
          </div>
          <p className="mt-3 text-xs text-gray-500">Dauer: ca. 30 Minuten · Online oder persönlich in Wien</p>
          {/* Quick Links */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {[
              { href: "/website-erstellen-lassen-wien/", label: "Website" },
              { href: "/onlineshop-agentur-in-wien/", label: "Shop" },
              { href: "/seo-wien/", label: "SEO" },
              { href: "/ux-agentur-wien/", label: "UI/UX" },
            ].map((c, i) => (
              <Link key={i} href={c.href} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-white border border-gray-200 text-gray-800 hover:border-blue-300 hover:text-blue-700 transition">{c.label}</Link>
            ))}
          </div>
        </div>

        {/* KPIs */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {kpis.map((s, i) => (
            <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
              <p className="text-3xl font-bold text-gray-900">{s.k}</p>
              <p className="text-gray-600">{s.l1}</p>
              <p className="text-gray-500 text-sm">{s.l2}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Sticky In‑Page Navigation */}
      <Section id="nav" bg="bg-white" padding="py-0">
        <div className="sticky top-14 z-40 bg-white/90 backdrop-blur border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
              {[
                { href: "#leistungen", label: "Leistungen" },
                { href: "#vergleich", label: "Vergleich" },
                { href: "#prozess", label: "Prozess" },
                { href: "#mvp", label: "MVP‑Sprint" },
                { href: "#usecases", label: "Use‑Cases" },
                { href: "#faq1", label: "FAQ" },
                { href: "#calendly", label: "Beratung" },
              ].map((c, i) => (
                <a key={i} href={c.href} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-white border border-gray-200 text-gray-800 hover:border-blue-300 hover:text-blue-700 transition whitespace-nowrap">
                  {c.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Trust strip – Branchen in Wien */}
      <Section id="trust" bg="bg-white" padding="py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {["Steuerberatung","Bau & Handwerk","Gesundheit","Beratung","Tourismus","E‑Commerce"].map((t, i) => (
              <span key={i} className="inline-flex items-center px-3 py-1.5 rounded-full text-[13px] bg-white border border-gray-200 text-gray-700">Vertrauen aus {t}</span>
            ))}
          </div>
        </div>
      </Section>

      {/* Vorteile – Sandbox‑Style */}
      <Section id="vorteile" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Warum mit uns entwickeln?</h2>
          <p className="mt-3 text-gray-600 md:text-lg">App‑Projekte mit Fokus auf Nutzer, Performance und klare Business‑Ziele.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "User‑zentriert", desc: "UX, Microcopy und Journeys, die Hürden senken und Conversions heben.", tint: "bg-sky-50", icon: "👤" },
            { title: "Schnell & solide", desc: "Sauberer Code, CI/CD, QA und Monitoring sichern Tempo und Qualität.", tint: "bg-emerald-50", icon: "⚡" },
            { title: "Planbar", desc: "Transparente Roadmap, feste Meilensteine und realistische Timings.", tint: "bg-indigo-50", icon: "📅" },
            { title: "Data‑driven", desc: "Events, Funnels und A/B‑Tests für messbares Wachstum.", tint: "bg-amber-50", icon: "📈" },
            { title: "Sicherheit", desc: "Auth, Rollen, DSGVO, OWASP‑Basics und regelmäßige Updates.", tint: "bg-rose-50", icon: "🔐" },
            { title: "End‑to‑end", desc: "Discovery bis Betrieb – ein Team, ein Prozess.", tint: "bg-purple-50", icon: "🧩" },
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
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Leistungen</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Alles, was es für einen erfolgreichen App‑Launch braucht.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <div className={`h-10 w-10 ${s.tint} rounded-lg flex items-center justify-center`}>
                <span className={`text-lg ${s.color}`}>📱</span>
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
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">So läuft’s ab</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Strukturiert, transparent und zügig – mit klaren Meilensteinen.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {process.map((c, i) => (
            <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center text-lg">{c.ico}</div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{c.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Vergleich – Native vs Cross‑Platform vs PWA */}
      <Section id="vergleich" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Welche Technologie passt zu Ihrem Ziel?</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Kurzvergleich für eine fundierte Entscheidung – Performance, Time‑to‑Market und Wartung.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[{
            title: 'Native (iOS/Android)', color: 'text-indigo-600', tint: 'bg-indigo-50', bullets: ['Max. Performance','Beste Hardware‑Integration','Höchste UX‑Qualität','Getrennte Codebases']
          },{
            title: 'Cross‑Platform', color: 'text-sky-600', tint: 'bg-sky-50', bullets: ['Ein Code für iOS/Android','Schnellere Entwicklung','Nahezu native UX','Plugins für Hardware']
          },{
            title: 'PWA (Web‑App)', color: 'text-emerald-600', tint: 'bg-emerald-50', bullets: ['Installierbar + Offline','SEO‑Vorteile','Geringere Store‑Hürden','Ideal für Portale']
          }].map((c, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <div className={`h-10 w-10 ${c.tint} rounded-lg flex items-center justify-center`}>
                <span className={`text-lg ${c.color}`}>⚙️</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{c.title}</h3>
              <ul className="mt-3 space-y-1 text-gray-700 text-sm">
                {c.bullets.map((b, bi) => (
                  <li key={bi} className="flex items-start gap-2"><span className="text-blue-600">•</span><span>{b}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Tech‑Stack badges */}
      <Section id="stack" bg="bg-white" padding="pb-0 pt-0 md:pt-0">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {stack.map((t, i) => (
              <span key={i} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm bg-gray-50 border border-gray-200 text-gray-800">{t}</span>
            ))}
          </div>
        </div>
      </Section>

      {/* Projekte – Referenzen */}
      <ProjectsSlider />

      {/* MVP Sprint – Risikoarm starten */}
      <Section id="mvp" bg="bg-white" padding="py-14 md:py-20">
        <div className="rounded-2xl bg-[#0B1220] text-white overflow-hidden">
          <div className="relative p-6 md:p-10">
            <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-indigo-100/90">Pilot</span>
                <h2 className="mt-3 text-3xl md:text-4xl font-semibold leading-tight">MVP‑Sprint in 4 Wochen</h2>
                <p className="mt-3 text-indigo-100/90">Discovery, klickbarer Prototyp, priorisierte Roadmap und belastbare Kostenschätzung. Danach entscheiden Sie: weiterbauen oder stoppen.</p>
                <ul className="mt-4 space-y-2 text-indigo-100/90 text-sm">
                  {['Zielbild & Use‑Cases','Interaktive High‑Fidelity‑Screens','Technischer Lösungsentwurf','Budget + Timeline mit Meilensteinen'].map((b,i)=>(
                    <li key={i} className="flex gap-2 items-start"><span className="text-blue-300 mt-1">•</span><span>{b}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm text-indigo-100/80">Ideal für Startups & Mittelstand in Wien</p>
                  <p className="mt-2 text-3xl font-bold">Fixpreis‑Pilot</p>
                  <p className="mt-1 text-indigo-100/80 text-sm">Unverbindliches Angebot im Erstgespräch</p>
                  <div className="mt-5 flex gap-3">
                    <a href="#calendly" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Kostenloses Erstgespräch</a>
                    <Link href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20">Infos anfordern</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
            quote: 'Klare Roadmap, starke Umsetzung und eine App, die wirklich genutzt wird – genau das, was wir gebraucht haben.',
            name: 'Mark Marku', role: 'Geschäftsführung', avatar: Mark
          },{
            quote: 'Prozess von A–Z durchdacht. Qualität, Tempo und Kommunikation top – sehr empfehlenswert.',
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
            <p className="text-lg md:text-2xl text-gray-900">Lassen Sie uns Ihre App gemeinsam auf den Markt bringen – effizient und messbar.</p>
            <div className="mt-4 md:mt-0 flex gap-3">
              <a href="#calendly" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">Kostenlose Beratung</a>
              <Link href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 hover:bg-gray-50 transition">Kontakt</Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Use Cases – lokalisiert Wien */}
      <Section id="usecases" bg="bg-white" padding="py-14 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Typische Use‑Cases in Wien</h2>
          <p className="mt-3 text-gray-600 md:text-lg">Vom Startup‑MVP bis zur Unternehmensapp – wir bringen Ideen schnell in die Hände Ihrer Nutzer.</p>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { t: "Startup MVP", d: "Schnelle Marktreife mit kleinem, messbarem Funktionsumfang.", icon: "🚀" },
            { t: "Unternehmens‑App", d: "Interne Prozesse digitalisieren: Offline, Rollen, SSO.", icon: "🏢" },
            { t: "E‑Commerce App", d: "Produktkatalog, Warenkorb, Payment & Push‑Kampagnen.", icon: "🛒" },
            { t: "Gesundheitswesen", d: "Terminbuchung, Dokumentation, DSGVO & Sicherheitskonzept.", icon: "🏥" },
            { t: "Immobilien", d: "Objektsuche, Exposés, Besichtigungen & Lead‑Flows.", icon: "🏠" },
            { t: "Bildung & Kurse", d: "Lernen mobil: Inhalte, Tests, Zertifikate, Gamification.", icon: "🎓" },
          ].map((c, i) => (
            <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-gray-50 flex items-center justify-center text-lg">{c.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{c.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ – Light Variant inspiriert aus Sandbox */}
      <section id="faq1" className="bg-[#F6F7FB]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block text-[11px] tracking-wide bg-black text-white/90 px-3 py-1 rounded-full mb-3">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900">Häufige Fragen zur App Entwicklung in Wien</h2>
            <p className="mt-3 text-gray-600 md:text-lg">Kurz & klar – damit Sie schnell entscheiden können.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { q: "Was kostet eine App?", a: "MVPs starten oft ab ~18.000 €. Nach einem kurzen Call erhalten Sie eine präzise Schätzung inkl. Roadmap." },
              { q: "Welche Technologien nutzt ihr?", a: "React Native/Flutter für Cross‑Platform, Swift/Kotlin für Native; Next.js/Node für PWAs & Backends." },
              { q: "Wie kommt die App in die Stores?", a: "Wir übernehmen Store‑Listing, Screenshots, Text, Versionierung und optimieren via ASO für bessere Sichtbarkeit." },
              { q: "Wie trackt ihr Erfolg?", a: "Events, Funnels, Crashlytics und optional A/B‑Tests – Entscheidungen auf Basis von Daten statt Bauchgefühl." },
              { q: "Bietet ihr Wartung?", a: "Ja. SLA, Monitoring, Security‑Updates und iterative Weiterentwicklung – langfristig betreut aus Wien." },
              { q: "Kann ich klein starten?", a: "Ja. Gemeinsam definieren wir den kleinst sinnvollen Umfang (MVP) – schnell am Markt, rasch Feedback." },
            ].map((f, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">{f.q}</h3>
                <p className="mt-2 text-sm text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600">Lassen Sie uns in einem kostenlosen Beratungsgespräch über Ihr Projekt sprechen.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href="#calendly" className="px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700">Kostenlose Beratung buchen</a>
              <Link href="/kontakt" className="px-5 py-3 rounded-xl bg-white border border-gray-300 hover:bg-gray-50">Angebot anfordern</Link>
            </div>
          </div>
        </div>
      </section>
      {/* Page‑level sticky email CTA */}
      <StickyEmailButton email="hallo@web-austria.at" />
    </>
  );
};

export default AppEntwicklungWien;
