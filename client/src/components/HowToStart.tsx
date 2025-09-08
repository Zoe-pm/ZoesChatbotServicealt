export default function HowToStart() {
  const steps = [
    {
      number: "1",
      title: "Kurzgespräch (15 Min)",
      description: "Deine Ziele & Use-Cases klären."
    },
    {
      number: "2",
      title: "Einrichtung",
      description: "Systeme & Wissen verbinden; Du testest im Playground."
    },
    {
      number: "3",
      title: "Live",
      description: "Feinschliff, Freigabe, laufende Betreuung."
    }
  ];

  return (
    <section id="wie-starten" className="py-16 md:py-24 px-6 bg-[#F5E6D3]">
      <div className="absolute inset-0 bg-gradient-to-r from-[#264653]/5 to-[#2A9D8F]/5"></div>
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            So startest Du
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center bg-white p-8 rounded-lg shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] transition-shadow duration-300 ease-in-out">
              <div className="w-16 h-16 bg-gradient-to-r from-[#264653] to-[#2A9D8F] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-heading font-bold text-gray-800 mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}