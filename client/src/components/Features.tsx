
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComments,
  faPhone,
  faUser,
  faBook,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Features() {
  const products = [
    {
      icon: faComments,
      title: "ChatBot",
      benefit: "Antwortet sofort im Chat – freundlich, rund um die Uhr.",
      features: ["Häufige Fragen beantworten", "Termine anfragen", "Weiterleitung ans Team"],
      demoAction: "Demo ansehen"
    },
    {
      icon: faPhone,
      title: "VoiceBot",
      benefit: "Nimmt Anrufe entgegen, gibt verlässliche Auskünfte, leitet bei Bedarf weiter.",
      features: ["Öffnungszeiten & Preise", "Bestellungen aufnehmen", "Rückruf notieren"],
      demoAction: "Demo ansehen"
    },
    {
      icon: faUser,
      title: "Avatar",
      benefit: "Begrüßt Website-Besucher persönlich – starker erster Eindruck.",
      features: ["Angebot erklären", "Zur Aktion führen", "Kontaktdaten sammeln"],
      demoAction: "Demo ansehen"
    },
    {
      icon: faBook,
      title: "WissensBot",
      benefit: "Macht internes Wissen nutzbar – schnelle Antworten, weniger Nachfragen.",
      features: ["Handbuch & FAQ durchsuchen", "Neue Mitarbeiter einarbeiten", "Konsistente Antworten geben"],
      demoAction: "Demo ansehen"
    },
  ];

  const benefits = [
    {
      title: "Sicherheit & Vertrauen",
      description: "Ihre Daten bleiben geschützt. Transparent und DSGVO-konform.",
      icon: "🔒"
    },
    {
      title: "Zeit gewinnen",
      description: "Routinefragen laufen automatisch. Ihr Team kümmert sich um das Wesentliche.",
      icon: "⏰"
    },
    {
      title: "Einfach starten",
      description: "Wir richten alles ein. Sie brauchen kein IT-Wissen.",
      icon: "🚀"
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 px-6 bg-gray-50">
      <div className="container mx-auto">
        {/* Benefits Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Warum Kunden mit uns starten
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Drei gute Gründe, warum Sie sich für unsere KI-Lösungen entscheiden sollten.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="font-heading font-bold text-xl text-gray-800 mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Products Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Unsere KI-Lösungen
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Vier smarte Helfer für verschiedene Bereiche Ihres Unternehmens.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center text-white text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <FontAwesomeIcon icon={product.icon} />
              </div>
              
              <h3 className="font-heading font-bold text-xl text-gray-800 mb-4">
                {product.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.benefit}
              </p>
              
              <ul className="space-y-2 mb-6">
                {product.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></div>
                    {feature}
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
                className="w-full bg-gradient-to-r from-primary to-purple-500 text-white py-3 px-4 rounded-full font-heading font-medium hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus:ring-4 focus:ring-primary/30 focus:outline-none flex items-center justify-center"
                aria-label={`${product.title} Demo ansehen`}
              >
                {product.demoAction}
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
