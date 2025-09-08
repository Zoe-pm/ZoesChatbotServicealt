import React from 'react';

export default function WhyItMatters() {
  const reasons = [
    {
      title: "Sicherheit & Vertrauen",
      description: "Du bist zu 100 % DSGVO-konform. Datenverarbeitung in der EU. Transparent & nachvollziehbar."
    },
    {
      title: "Zeit & Qualität",
      description: "Routinefragen laufen automatisch; Dein Team fokussiert Kundenfälle mit Mehrwert."
    },
    {
      title: "Einfacher Start",
      description: "Kein IT-Aufwand: Wir übernehmen Einrichtung, Test und Übergabe."
    }
  ];

  return (
    <section id="warum" className="py-20 md:py-32 px-6 bg-[#F5E6D3] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#E8DABF]/30 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#D4A77B]/30 to-transparent rounded-full translate-y-40 -translate-x-40"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#1F2937] mb-4">
            Warum das für Dich zählt
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-[0_8px_24px_rgba(16,24,40,0.08)] border border-gray-100 text-center hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] transition-shadow duration-300 ease-in-out">
              <h3 className="text-xl font-heading font-bold text-[#1F2937] mb-4">
                {reason.title}
              </h3>
              <p className="text-[#1F2937] leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}