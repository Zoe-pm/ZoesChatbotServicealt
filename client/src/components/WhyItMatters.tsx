
export default function WhyItMatters() {
  const reasons = [
    {
      title: "Sicherheit & Vertrauen",
      description: "100 % DSGVO-konform. Datenverarbeitung in der EU. Transparent & nachvollziehbar."
    },
    {
      title: "Zeit & Qualität",
      description: "Routinefragen laufen automatisch; Ihr Team fokussiert Kundenfälle mit Mehrwert."
    },
    {
      title: "Einfacher Start",
      description: "Kein IT-Aufwand: Wir übernehmen Einrichtung, Test und Übergabe."
    }
  ];

  return (
    <section id="warum" className="py-16 md:py-24 px-6 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Warum das zählt
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
