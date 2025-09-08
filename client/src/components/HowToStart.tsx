
export default function HowToStart() {
  const steps = [
    {
      number: "1",
      title: "Kurzgespräch (15 Min)",
      description: "Ziele & Use-Cases klären."
    },
    {
      number: "2",
      title: "Einrichtung",
      description: "Systeme & Wissen verbinden; Sie testen im Playground."
    },
    {
      number: "3",
      title: "Live",
      description: "Feinschliff, Freigabe, laufende Betreuung."
    }
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            So starten Sie
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-purple-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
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
