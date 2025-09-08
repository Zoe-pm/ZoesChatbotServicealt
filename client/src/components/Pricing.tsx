
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function Pricing() {
  const packages = [
    {
      name: "Start",
      description: "Schneller Einstieg für häufige Fragen",
      features: [
        "1 ChatBot für Ihre Website",
        "Basis-Analytics und Statistiken",
        "E-Mail Support",
        "DSGVO-konforme Datenverarbeitung",
        "Hosting in Deutschland"
      ],
      cta: "Angebot anfordern",
      popular: false
    },
    {
      name: "Pro",
      description: "Mehr Reichweite & Telefon + Chat",
      features: [
        "2 Bots (Chat + Voice)",
        "Telefonintegration",
        "Einfache Übergabe ans Team",
        "Erweiterte Analytics",
        "Prioritäts-Support",
        "Individuelle Anpassungen"
      ],
      cta: "Angebot anfordern",
      popular: true
    },
    {
      name: "Business",
      description: "Alles aus einer Hand",
      features: [
        "3-4 Bots (Chat, Voice, Avatar, Wissen)",
        "WissensBot für interne Prozesse",
        "Avatar für Website-Begrüßung",
        "Vollständige Integration",
        "Persönlicher Ansprechpartner",
        "Monatliche Optimierung"
      ],
      cta: "Angebot anfordern",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Transparente Pakete
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Klar strukturierte Lösungen für jeden Bedarf. Keine versteckten Kosten, keine Abo-Fallen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg transition-all duration-300 relative ${
                pkg.popular
                  ? "border-2 border-primary transform scale-105"
                  : "hover:shadow-xl hover:-translate-y-1"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-purple-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                    Beliebt
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-heading font-bold text-2xl text-gray-800 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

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
                className={`w-full py-4 px-6 rounded-full font-heading font-bold transition-all duration-300 focus:ring-4 focus:outline-none flex items-center justify-center ${
                  pkg.popular
                    ? "bg-gradient-to-r from-primary to-purple-500 text-white hover:shadow-lg hover:-translate-y-1 focus:ring-primary/30"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300"
                }`}
                aria-label={`${pkg.name} Paket - ${pkg.cta}`}
              >
                {pkg.cta}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-gray-600 mb-4">
            Benötigen Sie eine maßgeschneiderte Lösung?
          </p>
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
            className="text-primary hover:text-purple-600 font-medium underline focus:outline-none focus:ring-2 focus:ring-primary/30 rounded"
            aria-label="Individuelle Lösungen anfragen"
          >
            Individuelle Lösungen auf Anfrage →
          </button>
        </div>
      </div>
    </section>
  );
}
