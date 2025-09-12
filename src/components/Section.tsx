import React from "react";

type SectionProps = React.PropsWithChildren<{
  id?: string;
  /** Tailwind BG z.B. "bg-slate-900" oder "" */
  bg?: string;
  /** Vertical spacing z.B. "py-16" */
  padding?: string;
  /** Optional zusätzliche Klassen für den inneren Container */
  innerClassName?: string;
}>;

/**
 * Full-bleed Section (BG immer 100vw), Inhalt bleibt zentriert.
 */
export default function Section({
  id,
  bg = "",
  padding = "py-16",
  innerClassName = "",
  children,
}: SectionProps) {
  return (
    <section id={id} className={`${bg} w-full ${padding}`}>
      <div className={`mx-auto max-w-7xl px-4 md:px-6 lg:px-8 ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}