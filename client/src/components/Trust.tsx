
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShield, faServer, faEuroSign, faLock } from "@fortawesome/free-solid-svg-icons";

export default function Trust() {
  const trustBadges = [
    {
      icon: faShield,
      title: "DSGVO-konform",
      description: "Vollständige Einhaltung aller Datenschutzbestimmungen"
    },
    {
      icon: faServer,
      title: "Hosting in der EU",
      description: "Ihre Daten bleiben in Deutschland und Europa"
    },
    {
      icon: faEuroSign,
      title: "Transparente Kosten",
      description: "Keine versteckten Gebühren, planbare Investition"
    },
    {
      icon: faLock,
      title: "Privacy by Design",
      description: "Datenschutz ist von Anfang an mitgedacht"
    }
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Vertrauen & Sicherheit
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Wir arbeiten nach dem Prinzip Privacy-by-Design und erklären verständlich, 
            wie Ihre Daten geschützt werden. Transparenz und Sicherheit stehen bei uns an erster Stelle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustBadges.map((badge, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-white text-2xl mb-4 mx-auto">
                <FontAwesomeIcon icon={badge.icon} />
              </div>
              
              <h3 className="font-heading font-bold text-lg text-gray-800 mb-2">
                {badge.title}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                {badge.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl p-8 text-center">
          <h3 className="font-heading font-bold text-xl text-gray-800 mb-4">
            Haben Sie Fragen zum Datenschutz?
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Wir erklären Ihnen gerne ausführlich, wie wir Ihre Daten schützen und 
            welche Sicherheitsmaßnahmen wir treffen.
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
            className="bg-gradient-to-r from-primary to-purple-500 text-white py-3 px-8 rounded-full font-heading font-bold hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus:ring-4 focus:ring-primary/30 focus:outline-none"
            aria-label="Datenschutz-Beratung anfragen"
          >
            Datenschutz-Beratung anfragen
          </button>
        </div>
      </div>
    </section>
  );
}
