import React, { useMemo, useState } from "react";
import Head from "next/head";
import Seo from "../../components/Seo";
import Image from "next/image";
import Link from "next/link";

import MarkRef from "../../../public/assets/images/mark-ref.png";
import VienHome from "../../../public/assets/images/vien-home.png";
import VentumHome from "../../../public/assets/images/ventum-home.png";
import AlushajHome from "../../../public/assets/images/alushaj-home.png";
import OsteopathieHome from "../../../public/assets/images/osteopathie-home.png";
import PhysioHome from "../../../public/assets/images/physio-home1.png";
import NotrufeHome from "../../../public/assets/images/notrufe-home.png";
import ElektroHome from "../../../public/assets/images/elektro-home.png";
import PizzHome from "../../../public/assets/images/pizz-home.png";
import EkenaHome from "../../../public/assets/images/ekenaa-home.png";
import LickHome from "../../../public/assets/images/lick-home.png";
import MeshHome from "../../../public/assets/images/mesh-home.png";
import SchollHome from "../../../public/assets/images/scholl-home.png";

type RefItem = {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[]; // categories used for filtering
  image: any;
};

// Einheitliche, deutschsprachige Kategorien wie auf der Projekte-Übersicht
const TAGS = [
  "Alle",
  "UI/UX Design",
  "Webentwicklung",
  "Branding",
  "Online‑Shop",
 ] as const;

export default function ReferenzenPage() {
  const items: RefItem[] = useMemo(
    () => [
      {
        slug: "marku",
        title: "MARKU Steuerberatung",
        excerpt: "Corporate‑Webseite mit klarem Leistungsprofil, Case‑Sections und Kontakt‑Flow.",
        tags: ["UI/UX Design", "Webentwicklung", "Branding"],
        image: MarkRef,
      },
      {
        slug: "ventum",
        title: "Ventum Consulting",
        excerpt: "Konzernwebsite mit CMS, Leistungsseiten und Karrieresektion.",
        tags: ["UI/UX Design", "Webentwicklung"],
        image: VentumHome,
      },
      {
        slug: "vienna",
        title: "Vienna Local Guide",
        excerpt: "Tourismus-Website mit schneller Buchungsanfrage und klarer Struktur.",
        tags: ["UI/UX Design", "Webentwicklung", "Branding"],
        image: VienHome,
      },
      {
        slug: "ekena",
        title: "Ekena.de",
        excerpt: "Produktlastige Website mit klarer Struktur und schneller Anfrage.",
        tags: ["UI/UX Design", "Webentwicklung", "Online‑Shop"],
        image: EkenaHome,
      },
      {
        slug: "alushaj",
        title: "Alushaj Sanierungen & Installationen",
        excerpt: "Moderner Webauftritt für Handwerksbetrieb – klar strukturiert und mobil optimiert.",
        tags: ["UI/UX Design", "Webentwicklung"],
        image: AlushajHome,
      },
      {
        slug: "pizzaboy",
        title: "Pizzaboy",
        excerpt: "Kleine Food‑Brand Seite mit Fokus auf Bestellanfrage und schnelle Navigation.",
        tags: ["UI/UX Design", "Webentwicklung"],
        image: PizzHome,
      },
      {
        slug: "osteopathie",
        title: "Osteopathie Wien",
        excerpt: "Praxis‑Website: UI/UX, WordPress mit ACF und SEO‑Setup.",
        tags: ["UI/UX Design"],
        image: OsteopathieHome,
      },
      {
        slug: "physio",
        title: "Physio in Motion",
        excerpt: "Sport‑Physio One‑Pager mit Leistungsmodulen und Kontakt‑Flow.",
        tags: ["UI/UX Design"],
        image: PhysioHome,
      },
      {
        slug: "notrufe",
        title: "Notruf Niederösterreich",
        excerpt: "Informationsseite mit Fokus auf schnelle Orientierung und Kontakt.",
        tags: ["UI/UX Design"],
        image: NotrufeHome,
      },
      {
        slug: "elektro",
        title: "Elektro Kohlbacher",
        excerpt: "Handwerks‑Webseite mit Leistungsübersicht und Angebotsanfrage.",
        tags: ["UI/UX Design", "Webentwicklung"],
        image: ElektroHome,
      },
      {
        slug: "lick",
        title: "Elisabeth Lick",
        excerpt: "Portfolio‑Webseite mit reduzierter Gestaltung und Bild‑Fokus.",
        tags: ["UI/UX Design"],
        image: LickHome,
      },
      {
        slug: "mesh-web",
        title: "Mesh Web",
        excerpt: "Agency‑Site mit Branding‑Akzenten und Projekt‑Teasern.",
        tags: ["UI/UX Design", "Webentwicklung", "Branding"],
        image: MeshHome,
      },
      {
        slug: "scholl",
        title: "Scholl Stahlbau",
        excerpt: "Industrie‑Seite mit Referenzgalerie und Leistungssegmenten.",
        tags: ["UI/UX Design", "Webentwicklung"],
        image: SchollHome,
      },
    ],
    []
  );

  const [active, setActive] = useState<typeof TAGS[number]>("Alle");
  const filtered = items.filter((i) => active === "Alle" || i.tags.includes(active));

  return (
    <>
      <Seo
        title="Referenzen | Web Austria"
        description="Entdecken Sie unsere Referenzen: Ausgewählte Webdesign- und Entwicklungsprojekte aus unterschiedlichen Branchen."
        canonical="https://www.web-austria.at/referenzen/"
        type="website"
      />

      <main className="bg-[#F6F7FB]">
        {/* Intro */}
        <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">Unsere Referenzen</h1>
            <p className="mt-3 text-gray-600">
              Ein Einblick in reale Kundenprojekte – sauber umgesetzt, schnell und auf Conversion ausgerichtet.
            </p>
          </div>

          {/* Filter */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {TAGS.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`px-4 py-2 rounded-full border transition text-sm ${
                  active === t
                    ? "bg-blue-600 border-blue-600 text-white shadow"
                    : "bg-white border-gray-200 text-gray-800 hover:bg-gray-50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <article
                key={p.slug}
                className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_30px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col"
              >
                <div className="relative h-44">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h2 className="text-lg font-semibold text-gray-900">{p.title}</h2>
                  <p className="mt-2 text-gray-600 text-sm flex-1">{p.excerpt}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link href={`/referenzen/${p.slug}`} className="inline-flex items-center text-sm text-blue-700 hover:text-blue-800">
                      Mehr erfahren
                      <svg className="ml-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <a href="/kontakt" className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition">
              Projekt anfragen
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
