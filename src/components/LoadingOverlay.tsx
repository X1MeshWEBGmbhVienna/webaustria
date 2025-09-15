// components/LoadingOverlay.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";

// copy your same projects array here:
const projects = [
  {
    id: 1,
    image: require("../../public/assets/images/mark-ref.png"),
    title: "MARKU",
    url: "/referenzen/marku",
  },
  {
    id: 2,
    image: require("../../public/assets/images/alushaj-ref.png"),
    title: "Alushaj",
    url: "/referenzen/alushaj",
  },
  {
    id: 3,
    image: require("../../public/assets/images/straig.jpg"),
    title: "Ventum",
    url: "/referenzen/ventum",
  },
  {
    id: 4,
    image: require("../../public/assets/images/hume.png"),
    title: "Vienna Guide",
    url: "/referenzen/vienna",
  },
  {
    id: 5,
    image: require("../../public/assets/images/remdo.webp"),
    title: "Ekena.de",
    url: "/referenzen/ekena",
  },
  {
    id: 6,
    image: require("../../public/assets/images/energie.png"),
    title: "Pizzaboy",
    url: "/referenzen/pizzaboy",
  },
  {
    id: 7,
    image: require("../../public/assets/images/garten.png"),
    title: "Mesh Web",
    url: "/referenzen/mesh-web",
  },
  {
    id: 8,
    image: require("../../public/assets/images/otho-ref.png"),
    title: "Scholl Stahlbau",
    url: "/referenzen/scholl",
  },
];

export default function LoadingOverlay() {
  // just show the first 4 as a “preview”
  const preview = projects.slice(0, 4);

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center p-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {preview.map((p) => (
          <Link href={p.url} key={p.id} className="block rounded-lg overflow-hidden shadow-lg animate-pulse">
            <div className="relative w-36 h-36 md:w-48 md:h-48 bg-gray-100">
              <Image
                src={p.image}
                alt={p.title}
                fill
                style={{ objectFit: "cover" }}
                placeholder="empty"
                quality={100}
                unoptimized
              />
            </div>
            <p className="mt-2 text-center text-sm font-medium">{p.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
