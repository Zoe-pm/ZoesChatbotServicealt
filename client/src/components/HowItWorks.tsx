
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComments, faCog, faRocket } from "@fortawesome/free-solid-svg-icons";

export default function HowItWorks() {
  const steps = [
    {
      icon: faComments,
      title: "Kurzgespräch (15 Min.)",
      description: "Ziele klären, Use-Case wählen.",
      details: "Wir besprechen Ihre Anforderungen und finden die passende Lösung für Ihr Unternehmen."
    },
    {
      icon: faCog,
      title: "Einrichtung",
      description: "Wir bauen die erste Version auf Basis Ihrer Inhalte.",
      details: "Unser Team konfiguriert Ihren Bot mit Ihren spezifischen Informationen und Prozessen."
    },
    {
      icon: faRocket,
      title: "Live-Test",
      description: "Sie probieren aus, wir feintunen und schalten frei.",
      details: "Nach dem Test optimieren wir gemeinsam die Details und Ihr Bot geht live."
    }
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            So starten wir
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            In drei einfachen Schritten zu Ihrer KI-Lösung – ohne Stress, ohne Technik-Chaos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-primary to-purple-500 transform translate-x-4 z-0"></div>
              )}
              
              <div className="bg-gray-50 rounded-2xl p-8 text-center relative z-10 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center text-white text-2xl mb-6 mx-auto">
                  <FontAwesomeIcon icon={step.icon} />
                </div>
                
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center text-white font-bold text-sm mb-4 mx-auto">
                  {index + 1}
                </div>
                
                <h3 className="font-heading font-bold text-xl text-gray-800 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 mb-4 font-medium">
                  {step.description}
                </p>
                
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.details}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) {
                const offset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth",
                });
              }
            }}
            className="bg-gradient-to-r from-primary to-purple-500 text-white py-4 px-8 rounded-full font-heading font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:ring-4 focus:ring-primary/30 focus:outline-none"
            aria-label="Kostenlos starten - Kontakt aufnehmen"
          >
            Jetzt kostenlos starten
          </button>
        </div>
      </div>
    </section>
  );
}
