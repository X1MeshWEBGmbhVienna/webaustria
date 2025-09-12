import React, { useEffect, useMemo, useState } from "react";

type ProjectType = "website" | "shop" | "app" | "sonstiges";

type Scope = "klein" | "mittel" | "gross";

type Zusatzleistung =
  | "branding"
  | "seo"
  | "content"
  | "mehrsprachig"
  | "wartung"
  | "hosting"
  | "schulung"
  | "performance";

type Timeline = "flexibel" | "2-3-monate" | "4-6-wochen" | "2-3-wochen" | "asap";

type Step = 1 | 2;

const Stepper: React.FC<{ step: Step }> = ({ step }) => {
  const items = [1, 2] as const;
  return (
    <div aria-label="Schritte" className="relative w-full flex items-center justify-center gap-6">
      {items.map((id, idx) => {
        const active = step === id;
        const done = id < step;
        return (
          <div key={id} className="relative flex items-center">
            <div
              className={[
                "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold",
                active
                  ? "bg-blue-600 text-white border-transparent shadow"
                  : done
                  ? "bg-green-100 text-green-800 border-green-200"
                  : "bg-white border-gray-300 text-gray-600",
              ].join(" ")}
            >
              {id}
            </div>
            {idx < items.length - 1 && (
              <div className="mx-3 h-[2px] w-12 rounded bg-gray-200">
                <div
                  className={`h-full rounded ${done ? "w-full" : step === 2 ? "w-1/2" : "w-0"} bg-blue-600 transition-all`}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// Simple price model based on Vienna market ballparks.
function calculateBase(project: ProjectType, scope: Scope): number {
  const baseByType: Record<ProjectType, number> = {
    website: 3500,
    shop: 7000,
    app: 18000,
    sonstiges: 2000,
  };
  const scopeMult: Record<Scope, number> = {
    klein: 1,
    mittel: 1.6,
    gross: 2.4,
  };
  return Math.round(baseByType[project] * scopeMult[scope]);
}

function addonsTotal(addons: Zusatzleistung[]): number {
  const prices: Record<Zusatzleistung, number> = {
    branding: 1200,
    seo: 900,
    content: 800,
    mehrsprachig: 600,
    wartung: 500, // Setup/1. Jahr
    hosting: 300,
    schulung: 350,
    performance: 600,
  };
  return addons.reduce((sum, k) => sum + (prices[k] || 0), 0);
}

function rushMultiplier(t: Timeline): number {
  switch (t) {
    case "asap":
      return 1.5;
    case "2-3-wochen":
      return 1.3;
    case "4-6-wochen":
      return 1.15;
    case "2-3-monate":
      return 1.0;
    case "flexibel":
    default:
      return 1.0;
  }
}

const ObfuscatedPrice: React.FC<{ amount: number; obfuscated: boolean; pulse: boolean }> = ({ amount, obfuscated, pulse }) => {
  const formatted = new Intl.NumberFormat("de-AT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
  return (
    <div className="relative overflow-hidden">
      <div
        className={`text-3xl md:text-4xl font-extrabold tracking-tight select-none ${
          obfuscated ? "text-gray-800" : "text-gray-900"
        } ${obfuscated ? "blur-sm" : ""}`}
      >
        {formatted}
      </div>
      {obfuscated && (
        <>
          {/* Stripes overlay */}
          <div
            className={`pointer-events-none absolute inset-0 rounded-md opacity-60 ${
              pulse ? "animate-pulse" : ""
            } bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.65)_0px,rgba(255,255,255,0.65)_6px,rgba(240,244,255,0.8)_6px,rgba(240,244,255,0.8)_12px)]`}
          />
          {/* Label */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1 flex items-center justify-center">
            <span className="text-[10px] md:text-xs text-gray-600 bg-white/80 px-2 py-0.5 rounded">
              Vorschau – nach Kontaktangabe klar
            </span>
          </div>
        </>
      )}
    </div>
  );
};

const CostCalculator: React.FC = () => {
  const [step, setStep] = useState<Step>(1);
  const [projectType, setProjectType] = useState<ProjectType>("website");
  const [scope, setScope] = useState<Scope>("klein");
  const [addons, setAddons] = useState<Zusatzleistung[]>([]);
  const [timeline, setTimeline] = useState<Timeline>("2-3-monate");
  const [notes, setNotes] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmLink, setConfirmLink] = useState<string | null>(null);

  const toggleAddon = (k: Zusatzleistung) => {
    setAddons((prev) =>
      prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]
    );
  };

  const rawPrice = useMemo(() => {
    const base = calculateBase(projectType, scope);
    const extra = addonsTotal(addons);
    const mult = rushMultiplier(timeline);
    return Math.round((base + extra) * mult);
  }, [projectType, scope, addons, timeline]);

  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 350);
    return () => clearTimeout(t);
  }, [rawPrice]);

  // Read confirmation token from URL and compare with last stored token
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const token = params.get("kalk-confirm");
    const stored = window.localStorage.getItem("kalkConfirmToken");
    if (token && stored && token === stored) {
      setConfirmed(true);
    }
  }, []);

  const canContinueStep1 = true; // always can continue, kept simple
  const canReveal = name.trim() !== "" && /.+@.+\..+/.test(email) && privacy;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canReveal) return;
    setSubmitted(true);
    // Generate a confirmation link (simulates email confirmation)
    if (typeof window !== "undefined") {
      const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
      window.localStorage.setItem("kalkConfirmToken", token);
      const url = new URL(window.location.href);
      url.searchParams.set("kalk-confirm", token);
      setConfirmLink(url.toString());
    }
    // TODO: Integrate real email sending via API (SMTP/Resend) using confirmLink
  };

  return (
    <section id="kalkulator1" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Left: Kurzinfo + Preis */}
          <div className="md:col-span-5 order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900">
              Website‑Kosten in 2 Schritten
            </h2>
            {/* intentionally minimal left copy */}
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Typ & Umfang",
                "Extras",
                "Zeitplan",
              ].map((t, i) => (
                <span
                  key={i}
                  className="text-[11px] tracking-wide bg-black text-white/90 px-2.5 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Left-side price preview with gradient frame */}
            <div className="mt-6">
              <div className="relative rounded-2xl p-[1px] bg-gradient-to-tr from-sky-200 to-indigo-200">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                      Live‑Schätzung
                    </div>
                <ObfuscatedPrice amount={rawPrice} obfuscated={!confirmed} pulse={pulse} />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Unverbindlich, abhängig von Auswahl & Zeitplan.
              </p>
            </div>
              </div>
            </div>
          </div>

          {/* Right: Kalkulator Card */}
          <div className="md:col-span-7 order-1 md:order-2 w-full">
            <div className="md:sticky md:top-8">
              <div className="rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] bg-white p-5">
                <div className="flex items-center justify-between mb-3">
                  <Stepper step={step} />
                </div>
                <div className="h-1 rounded bg-gray-100 overflow-hidden mb-4">
                  <div
                    className={`h-full transition-all ${step === 1 ? "w-1/2" : "w-full"} bg-blue-600`}
                  />
                </div>

                {step === 1 && (
                  <div className="space-y-6">
                    {/* Projekt-Typ */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Projekt-Typ
                      </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(
                      [
                        { key: "website", label: "Website" },
                        { key: "shop", label: "Onlineshop" },
                        { key: "app", label: "Mobile App" },
                        { key: "sonstiges", label: "Sonstiges" },
                      ] as { key: ProjectType; label: string }[]
                    ).map((opt) => (
                      <button
                        type="button"
                        key={opt.key}
                        onClick={() => setProjectType(opt.key)}
                        className={[
                          "px-4 h-11 rounded-xl border text-sm w-full text-center transition-colors",
                          projectType === opt.key
                            ? "border-transparent text-white bg-blue-600 shadow"
                            : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30",
                        ].join(" ")}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Umfang */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Umfang
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { key: "klein", label: "Klein" },
                        { key: "mittel", label: "Mittel" },
                        { key: "gross", label: "Groß" },
                      ] as { key: Scope; label: string }[]
                    ).map((opt) => (
                      <button
                        type="button"
                        key={opt.key}
                        onClick={() => setScope(opt.key)}
                        className={[
                          "px-4 h-11 rounded-xl border text-sm transition-colors",
                          scope === opt.key
                            ? "border-transparent text-white bg-blue-600 shadow"
                            : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30",
                        ].join(" ")}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Zusätzliche Leistungen */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Zusätzliche Leistungen (Mehrfachauswahl)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {(
                      [
                        { key: "branding", label: "Branding / Logo" },
                        { key: "seo", label: "SEO On‑Page" },
                        { key: "content", label: "Content Erstellung" },
                        { key: "mehrsprachig", label: "Mehrsprachigkeit" },
                        { key: "wartung", label: "Wartung & Support" },
                        { key: "hosting", label: "Hosting/Domain Setup" },
                        { key: "schulung", label: "Schulung" },
                        { key: "performance", label: "Performance & Analytics" },
                      ] as { key: Zusatzleistung; label: string }[]
                    ).map((opt) => {
                      const active = addons.includes(opt.key);
                      return (
                        <button
                          type="button"
                          key={opt.key}
                          onClick={() => toggleAddon(opt.key)}
                          className={[
                            "px-4 h-11 rounded-xl border text-sm text-left transition-colors",
                            active
                              ? "border-transparent text-white bg-blue-600 shadow"
                              : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30",
                          ].join(" ")}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Zeitplan */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gewünschte Fertigstellung
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { key: "flexibel", label: "Flexibel" },
                        { key: "2-3-monate", label: "2–3 Monate" },
                        { key: "4-6-wochen", label: "4–6 Wochen" },
                        { key: "2-3-wochen", label: "2–3 Wochen" },
                        { key: "asap", label: "ASAP (< 2 Wochen)" },
                      ] as { key: Timeline; label: string }[]
                    ).map((opt) => (
                      <button
                        type="button"
                        key={opt.key}
                        onClick={() => setTimeline(opt.key)}
                        className={[
                          "px-4 h-11 rounded-xl border text-sm transition-colors",
                          timeline === opt.key
                            ? "border-transparent text-white bg-blue-600 shadow"
                            : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30",
                        ].join(" ")}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notizen */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notizen (optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm p-3"
                    placeholder="Kurz: besondere Wünsche, Seitenzahl, Integrationen …"
                  />
                </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">Unverbindliche Schätzung</div>
                      <button
                        type="button"
                        disabled={!canContinueStep1}
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-5 h-11 rounded-xl text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 shadow"
                      >
                        Weiter
                        <span aria-hidden>→</span>
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <form className="space-y-5" onSubmit={onSubmit}>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                          type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm p-2.5"
                      placeholder="Max Mustermann"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">E‑Mail</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm p-2.5"
                      placeholder="max@firma.at"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefon (optional)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm p-2.5"
                      placeholder="+43 …"
                    />
                  </div>
                  </div>
                  <div className="flex items-start gap-3">
                  <input
                    id="privacy"
                    type="checkbox"
                    checked={privacy}
                    onChange={(e) => setPrivacy(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="privacy" className="text-sm text-gray-700">
                    Ich stimme der Verarbeitung meiner Daten laut Datenschutz zu.
                  </label>
                  </div>

                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-4 h-11 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50"
                      >
                        Zurück
                      </button>
                      <button
                        type="submit"
                        disabled={!canReveal}
                        className="inline-flex items-center gap-2 px-5 h-11 rounded-xl text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 shadow"
                      >
                        Bestätigungslink senden
                      </button>
                    </div>

                    {submitted && (
                      <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 text-sm p-3">
                        <div className="font-medium">Bitte E‑Mail bestätigen</div>
                        <p className="mt-1">
                          Wir haben Ihnen einen Bestätigungslink gesendet. Nach dem Klick wird
                          die Schätzung freigeschaltet.
                        </p>
                        {confirmLink && (
                          <div className="mt-2 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!confirmLink) return;
                                window.location.href = confirmLink;
                              }}
                              className="px-3 h-9 rounded-lg bg-white text-blue-700 border border-blue-200 hover:bg-blue-100"
                            >
                              Jetzt bestätigen (Test)
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await navigator.clipboard.writeText(confirmLink!);
                                } catch {}
                              }}
                              className="px-3 h-9 rounded-lg bg-white text-blue-700 border border-blue-200 hover:bg-blue-100"
                            >
                              Link kopieren
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CostCalculator;
