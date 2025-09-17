import type { NextPage } from "next";
import Link from "next/link";
import Seo from "../components/Seo";
import CalendlyBooking2 from "../components/CalendlyBooking2";

const CrmSystemPage: NextPage = () => {
  return (
    <>
      <Seo
        title="CRM System für Unternehmen – Mesh APP"
        description="Alle Kunden, Deals und Projekte in einer Plattform. Von Vertrieb über Aktivitäten bis zur Abrechnung – klar, effizient und DSGVO‑konform."
        type="website"
      />

      <main className="bg-white">
        {/* Hero (Sandbox Hero adapted) */}
        <section id="hero-crm" className="relative overflow-hidden bg-gradient-to-b from-white to-blue-50">
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute -left-10 top-24 h-24 w-24 rounded-full bg-blue-50" />
            <div className="absolute right-10 top-10 h-40 w-40 rounded-full bg-sky-50" />
            <div className="absolute left-1/3 bottom-10 h-16 w-16 rounded-full bg-indigo-50" />
            <div className="absolute right-1/3 bottom-24 h-20 w-20 rounded-full bg-violet-50" />
          </div>

          <div className="relative z-10 w-full px-4 md:px-8 py-16 md:py-24">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.25] md:leading-[1.35]">
                CRM System für Unternehmen –
                <span className="block bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 bg-clip-text text-transparent mt-2 md:mt-3">Mesh APP</span>
              </h1>
              <p className="mt-6 md:mt-8 text-gray-600 md:text-lg">
                Alle Kunden, Deals und Projekte in einer Plattform. Von Vertrieb über Aktivitäten bis zur Abrechnung – klar, effizient und DSGVO‑konform.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3 md:gap-4">
                <a href="#calendlysektion1" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">
                  Kostenloses Erstgespräch sichern
                </a>
                <Link href="/kontakt/" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/90 backdrop-blur border border-gray-200 text-gray-900 hover:bg-white transition shadow-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-white">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  </span>
                  Demo anfordern
                </Link>
              </div>
            </div>

            {/* Small stats strip (optional visual polish) */}
            <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
              {[{k:"1", l1:"Plattform", l2:"statt 5 Tools"}, {k:"100%", l1:"DSGVO", l2:"konform"}, {k:"20%", l1:"schnellere", l2:"Prozesse"}, {k:"∞", l1:"flexibel", l2:"erweiterbar"}].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] px-6 py-6 text-center">
                  <div className={`text-3xl font-extrabold ${i===3? 'text-violet-600':'text-blue-600'}`}>{s.k}</div>
                  <div className="mt-1 text-gray-700 text-sm">{s.l1}{s.l2? ' ' + s.l2 : ''}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Value Proposition – Zahlen & Fakten Grid (4 tiles) */}
        <section id="value-prop" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Weniger Tools. Mehr Überblick.</h2>
              <p className="mt-3 text-gray-600 md:text-lg">Die wichtigsten Gründe, warum Teams Mesh APP lieben.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  title: "1 Plattform statt 5 Tools",
                  desc: "CRM, Projekte & Abrechnung nahtlos integriert – zentrale Daten statt Inseln.",
                  tint: "bg-blue-50",
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-blue-600"><path fill="currentColor" d="M3 3h8v8H3V3Zm10 0h8v8h-8V3ZM3 13h8v8H3v-8Zm10 0h8v8h-8v-8Z"/></svg>
                  ),
                },
                {
                  title: "100% DSGVO-konform",
                  desc: "Hosting & Datenverarbeitung in der EU – rechtssicher und transparent.",
                  tint: "bg-green-50",
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-green-600"><path fill="currentColor" d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4Zm-1 16-4-4 1.41-1.41L11 13.17l5.59-5.59L18 9l-7 8Z"/></svg>
                  ),
                },
                {
                  title: "20% schnellere Prozesse",
                  desc: "Nachweislich bei Kunden: schnellere Abläufe dank klarer Workflows.",
                  tint: "bg-sky-50",
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-600"><path fill="currentColor" d="M13 3a9 9 0 1 0 9 9h-2a7 7 0 1 1-7-7V3Zm7 0h-8v8h8V3Z"/></svg>
                  ),
                },
                {
                  title: "Flexibel erweiterbar",
                  desc: "Start klein und wachse mit Bedarf – Module & Rollen nach Maß.",
                  tint: "bg-violet-50",
                  ico: (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-violet-600"><path fill="currentColor" d="M11 11V3h2v8h8v2h-8v8h-2v-8H3v-2h8Z"/></svg>
                  ),
                },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                  <div className={`h-10 w-10 ${item.tint} rounded-lg flex items-center justify-center`}>{item.ico}</div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Warum unser CRM? – Icon Grid 6 */}
        <section id="warum" className="bg-[#0B1220] text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold">Warum unser CRM?</h2>
              <p className="mt-3 text-indigo-200 md:text-lg">Sechs Gründe, die in der Praxis zählen.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  title: "Kunden im Blick",
                  desc:
                    "CRM‑Software mit 360°‑Kundenakte: Kontakte, Deals, Aktivitäten, E‑Mails und Notizen zentral verwalten – nachvollziehbar entlang der Sales‑Pipeline.",
                  bullets: [
                    "360°‑Kundenakte mit Historie",
                    "Deal‑Pipelines & Forecast",
                    "E‑Mail‑ & Kalender‑Integration",
                  ],
                },
                {
                  title: "Projekte & Aufgaben",
                  desc:
                    "Integriertes Projektmanagement direkt im CRM: Aufgaben, Meilensteine und Verantwortlichkeiten mit klaren Workflows – kein Tool‑Wechsel nötig.",
                  bullets: [
                    "Kanban‑ & Listenansicht",
                    "Zeiterfassung & Auslastung",
                    "Vorlagen und Automatisierungen",
                  ],
                },
                {
                  title: "Abrechnung integriert",
                  desc:
                    "Von Angebot bis Rechnung in einem System: professionelle Dokumente, Zahlungsstatus, Mahnungen und Export – direkt aus dem CRM System.",
                  bullets: [
                    "Angebote → Rechnungen in 1 Klick",
                    "Wiederkehrende Rechnungen/Abos",
                    "USt., Rabatte & Export",
                  ],
                },
                {
                  title: "Mobile & Web",
                  desc:
                    "Mobil‑optimiertes CRM für iPhone, Android und Desktop: schneller Zugriff unterwegs, Aufgaben im Blick, Benachrichtigungen für wichtige Aktivitäten.",
                  bullets: [
                    "Mobil optimiertes UI",
                    "Sicherer Login",
                    "Benachrichtigungen für Deals & Aufgaben",
                  ],
                },
                {
                  title: "Sicherheit",
                  desc:
                    "EU‑Hosting und DSGVO‑konform: sichere Übertragung (TLS), Rollen‑ & Rechteverwaltung, regelmäßige Updates und automatische Backups.",
                  bullets: [
                    "EU‑Hosting & DSGVO",
                    "Rollen & Rechte",
                    "Backups & Updates",
                  ],
                },
                {
                  title: "Einfach starten",
                  desc:
                    "Schnelles Onboarding inklusive Datenmigration: intuitive Oberfläche, vorgefertigte Module und persönlicher Support – ohne lange Schulung.",
                  bullets: [
                    "Import aus CSV/Excel",
                    "Branchenspezifische Vorlagen",
                    "Persönlicher Ansprechpartner",
                  ],
                },
              ].map((item, i) => (
                <div key={i} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                  <div className="h-10 w-10 rounded-lg bg-white/10 text-white flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="h-5 w-5"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10.01 10.01 0 0 0 12 2Zm1 14H7v-2h6Zm4-4H7V8h10Z"/></svg>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-indigo-200 text-sm leading-relaxed">{item.desc}</p>
                  {Array.isArray((item as any).bullets) && (
                    <ul className="mt-4 space-y-2 text-sm text-indigo-100/90">
                      {(item as any).bullets.map((b: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-white">✓</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Prozess – 4 Schritte (Sandbox Timeline / Prozess) */}
        <section id="prozess" className="bg-[#F5F7FB]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">Ihr Weg zum CRM‑Erfolg</h2>
              <p className="mt-3 text-gray-600">Gemeinsam in vier klaren Schritten.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
              {[
                { n: 1, title: "Analyse", desc: "Anforderungen und Workflows verstehen", color: "bg-blue-700" },
                { n: 2, title: "Einrichtung", desc: "Module und Rollen anpassen", color: "bg-sky-500" },
                { n: 3, title: "Onboarding", desc: "Datenmigration & Team‑Schulung", color: "bg-green-500" },
                { n: 4, title: "Support", desc: "Updates, Erweiterungen & Ansprechpartner", color: "bg-purple-500" },
              ].map((s, idx) => (
                <div key={idx} className="text-center">
                  <div className="hidden lg:block h-0.5 bg-gray-200 relative mx-6 mb-8">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className={`h-12 w-12 rounded-full ${s.color} text-white flex items-center justify-center text-lg font-semibold shadow`}>
                        {s.n}
                      </div>
                    </div>
                  </div>
                  <div className="lg:hidden flex justify-center mb-4">
                    <div className={`h-10 w-10 rounded-full ${s.color} text-white flex items-center justify-center text-base font-semibold shadow`}>{s.n}</div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preise – 3 Spalten Pricing Table */}
        <section id="preise" className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">CRM Preise – Transparent & Fair</h2>
              <p className="mt-3 text-gray-600">Wählen Sie den passenden Plan – jederzeit skalierbar.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {/* Starter */}
              <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900">Starter</h3>
                <div className="mt-2 text-3xl font-extrabold text-blue-600">49 €<span className="text-base font-medium text-gray-600">/Monat</span></div>
                <p className="mt-2 text-sm text-gray-600">1 User, Kontakte, Deals, Aktivitäten, Basis‑Reports</p>
                <ul className="mt-5 space-y-2 text-sm text-gray-700">
                  {[
                    "5 Benutzer inklusive",
                    "Kontakt‑ & Deal‑Management",
                    "Aktivitäten & Notizen",
                    "Basis‑Berichte",
                  ].map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-700">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a href="#calendlysektion1" className="inline-flex w-full items-center justify-center px-4 py-2.5 rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition">Demo anfordern</a>
                </div>
              </div>

              {/* Business */}
              <div className="rounded-2xl border-2 border-blue-600 bg-white shadow-[0_16px_40px_rgba(37,99,235,0.12)] p-6 relative">
                <span className="absolute -top-3 right-4 inline-flex items-center rounded-full bg-blue-600 text-white text-xs font-semibold px-2 py-1 shadow">Empfohlen</span>
                <h3 className="text-xl font-semibold text-gray-900">Business</h3>
                <div className="mt-2 text-3xl font-extrabold text-blue-600">99 €<span className="text-base font-medium text-gray-600">/Monat</span></div>
                <p className="mt-2 text-sm text-gray-600">10 User, Projekte, Abrechnung, Automatisierungen</p>
                <ul className="mt-5 space-y-2 text-sm text-gray-700">
                  {[
                    "20 Benutzer inklusive",
                    "Projekte & Aufgaben",
                    "Angebote & Rechnungen",
                    "Automatisierungen & Workflows",
                  ].map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-700">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a href="#calendlysektion1" className="inline-flex w-full items-center justify-center px-4 py-2.5 rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition">Demo anfordern</a>
                </div>
              </div>

              {/* Enterprise */}
              <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
                <h3 className="text-xl font-semibold text-gray-900">Enterprise</h3>
                <div className="mt-2 text-3xl font-extrabold text-blue-600">auf Anfrage</div>
                <p className="mt-2 text-sm text-gray-600">Unbegrenzte User, API‑Integrationen, Custom‑Module, Prioritäts‑Support</p>
                <ul className="mt-5 space-y-2 text-sm text-gray-700">
                  {[
                    "Unbegrenzte Benutzer",
                    "API & Integrationen",
                    "Eigene Module & Felder",
                    "Prioritäts‑Support",
                  ].map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-700">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link href="/kontakt/" className="inline-flex w-full items-center justify-center px-4 py-2.5 rounded-xl text-gray-900 bg-white border border-gray-300 hover:bg-gray-50 transition">Angebot anfragen</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ – Accordion (Sandbox style) */}
        <section id="faq" className="bg-[#F6F7FB]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-14 md:py-20">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Kurz & klar</h2>
              <p className="mt-3 text-gray-600 md:text-lg">Häufige Fragen zu Mesh APP.</p>
            </div>

            <div className="mt-8 max-w-3xl mx-auto space-y-3">
              {[
                {
                  q: "Was unterscheidet Mesh APP von anderen CRM‑Systemen?",
                  a: "Alles in einer Plattform: Kunden, Projekte, Abrechnung – ohne Tool‑Chaos.",
                },
                {
                  q: "Ist Mesh APP DSGVO‑konform?",
                  a: "Ja, Hosting & Datenverarbeitung erfolgen vollständig in der EU.",
                },
                {
                  q: "Können wir Module anpassen?",
                  a: "Ja, wir passen Rollen, Prozesse und Module an Ihre Bedürfnisse an.",
                },
                {
                  q: "Wie schnell können wir starten?",
                  a: "In 1–2 Wochen können Sie mit Ihrem Team arbeiten.",
                },
                {
                  q: "Gibt es Support?",
                  a: "Ja, persönlicher Ansprechpartner, Updates & kontinuierliche Betreuung.",
                },
              ].map((item, idx) => (
                <details key={idx} className="group rounded-xl bg-white border border-gray-200 p-5 open:shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                    <h3 className="text-base md:text-lg font-medium text-gray-900">{item.q}</h3>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-gray-700 group-open:rotate-90 transition">▸</span>
                  </summary>
                  <div className="pt-3 text-sm text-gray-700">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Finaler Call to Action (CTA Box) */}
        <section id="cta-final" className="relative overflow-hidden bg-[#070C17] text-indigo-100">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="absolute bottom-[-100px] right-[-40px] h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-6 md:p-8 shadow-[0_10px_35px_rgba(0,0,0,0.25)]">
              <div className="grid gap-6 md:grid-cols-3 md:items-center">
                <div className="md:col-span-2">
                  <h3 className="text-2xl md:text-3xl font-semibold text-white">Bereit für ein CRM, das wirklich passt?</h3>
                  <p className="mt-2 text-sm md:text-base text-indigo-200/90">Sichern Sie sich eine kostenlose Demo oder ein Erstgespräch – und testen Sie Mesh APP live.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#calendlysektion1"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition"
                  >
                    Demo buchen
                  </a>
                  <a
                    href="#calendlysektion1"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 backdrop-blur border border-white/15 text-white hover:bg-white/20 transition"
                  >
                    Kostenloses Erstgespräch
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Calendly booking anchor */}
        <CalendlyBooking2 id="calendlysektion1" />
      </main>
    </>
  );
};

export default CrmSystemPage;
