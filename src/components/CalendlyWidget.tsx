// components/CalendlyWidget.tsx
import React, { useEffect } from "react";

const CalendlyWidget: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/clip/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="bg-blue-800 h-[400px] text-white">
      <div className="px-28 py-20">
        <h2 className="text-3xl font-medium mb-4">
          Buchen Sie ein unverbindliches Strategiegespräch, um
          <br />
          innovative Lösungen für Ihr Unternehmen zu entdecken.
        </h2>
        <p className="pt-6">
          Ergreifen Sie die Chance, in einem ausführlichen Dialog mit unseren
          <br />
          Branchenexperten spezifische Strategien und Lösungen für Ihre
          <br />
          unternehmerischen Visionen zu entwickeln.
        </p>
      </div>

      <div
        id="calendly-widget-container"
        className="calendly-inline-widget"
        data-url="https://calendly.com/meshweb/telefonat-webaustria?month=2024-03"
        style={{ minWidth: "100%", height: "700px", zIndex: 888 }}
      />
    </div>
  );
};

export default CalendlyWidget;
