
export default function FooterCTA() {
  return (
    <section className="py-16 md:py-24 px-6 bg-gradient-to-r from-primary to-purple-500 text-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
          Bereit für spürbare Entlastung?
        </h2>
        
        <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Lassen Sie uns gemeinsam herausfinden, wie KI Ihr Unternehmen voranbringen kann. 
          Kostenlos, unverbindlich und ohne Technik-Wirrwarr.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
            className="bg-white text-purple-600 py-4 px-8 rounded-full font-heading font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:ring-4 focus:ring-white/50 focus:outline-none"
            aria-label="Jetzt kostenlos ausprobieren"
          >
            Jetzt ausprobieren
          </button>
          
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
            className="bg-transparent border-2 border-white text-white py-4 px-8 rounded-full font-heading font-bold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300 focus:ring-4 focus:ring-white/50 focus:outline-none"
            aria-label="Gespräch buchen"
          >
            Gespräch buchen
          </button>
        </div>
      </div>
    </section>
  );
}
