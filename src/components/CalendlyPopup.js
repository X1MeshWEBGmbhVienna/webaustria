import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const CalendlyPopup = () => {
  const [isWidgetVisible, setIsWidgetVisible] = useState(false);

  useEffect(() => {
    const loadCalendlyScript = () => {
      const existingScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]'
      );
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://assets.calendly.com/assets/external/widget.js";
        script.async = true;
        document.body.appendChild(script);
      }
    };
    loadCalendlyScript();
  }, []);

  const handleOpenWidget = () => setIsWidgetVisible(true);
  const handleCloseWidget = () => setIsWidgetVisible(false);

  useEffect(() => {
    if (isWidgetVisible) {
      const container = document.getElementById("calendly-widget-container");
      if (window.Calendly && container) {
        window.Calendly.initInlineWidget({
          url: "https://calendly.com/meshweb/telefonat-webaustria",
          parentElement: container,
          prefill: {},
          utm: {},
        });
      }
    }
  }, [isWidgetVisible]);

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={handleOpenWidget}
        className="bg-blue-800 text-white text-sm px-10 py-2 rounded-full font-medium flex items-center justify-center hover:bg-blue-600 transition duration-300"
      >
        <p className="pr-2 md:whitespace-nowrap">
          unverbindliches Telefonat vereinbaren
        </p>
        <FaArrowRight className="text-sm" />
      </button>

      {isWidgetVisible && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={handleCloseWidget}
        >
          <button
            onClick={handleCloseWidget}
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
          >
            &times;
          </button>

          {/* Calendly widget container */}
          <div
            className=" rounded-lg p-4 relative max-w-xl w-full h-[600px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div id="calendly-widget-container" className="w-full h-full" />
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendlyPopup;
