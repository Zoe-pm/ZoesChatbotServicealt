
import WaveShape from "./WaveShape";
import AnimatedBubbles from "./AnimatedBubbles";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 relative bg-gradient-to-br from-pink-200 via-pink-300 to-red-300 text-gray-800 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <div className="flex items-center mb-6">
              <img 
                src="/attached_assets/image_1757347779072.png" 
                alt="Zoë's KI Toolbox Logo" 
                className="w-16 h-16 rounded-full mr-4 object-cover border-2 border-white/30 shadow-lg"
                onError={(e) => {
                  console.error('Logo failed to load in hero');
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
              Smarte KI, menschlich gedacht
            </h1>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl font-heading mb-6 opacity-90">
              für sicheren Kundensupport, der wirklich hilft
            </h2>
            
            <p className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
              Ohne Technik-Wirrwarr. DSGVO-konform. Direkt startklar.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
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
                className="bg-gradient-to-r from-pink-500 to-red-500 text-white py-4 px-8 rounded-full font-heading font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 focus:ring-4 focus:ring-pink-500/50 focus:outline-none"
                aria-label="Jetzt kostenlos ausprobieren - Kontakt aufnehmen"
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
                className="bg-transparent border-2 border-gray-800 text-gray-800 py-4 px-8 rounded-full font-heading font-bold text-lg hover:bg-gray-800 hover:text-white transition-all duration-300 focus:ring-4 focus:ring-gray-800/50 focus:outline-none"
                aria-label="Persönliches Gespräch vereinbaren"
              >
                Persönliches Gespräch buchen
              </button>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm opacity-80">
              <span className="flex items-center">
                <div className="w-2 h-2 rounded-full bg-green-400 mr-2"></div>
                100% DSGVO-konform
              </span>
              <span className="flex items-center">
                <div className="w-2 h-2 rounded-full bg-green-400 mr-2"></div>
                Hosting in der EU
              </span>
              <span className="flex items-center">
                <div className="w-2 h-2 rounded-full bg-green-400 mr-2"></div>
                Persönliche Begleitung
              </span>
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/20">
              <h3 className="font-heading font-bold text-2xl mb-6">
                Ihre Vorteile auf einen Blick:
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-green-400 flex-shrink-0 flex items-center justify-center mr-4 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <strong className="block">Sofort einsatzbereit</strong>
                    <span className="opacity-90">Antwortet rund um die Uhr auf häufige Fragen</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-green-400 flex-shrink-0 flex items-center justify-center mr-4 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <strong className="block">Ihr Team wird entlastet</strong>
                    <span className="opacity-90">Routine-Anfragen laufen automatisch ab</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-green-400 flex-shrink-0 flex items-center justify-center mr-4 mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <strong className="block">Sicher und vertrauensvoll</strong>
                    <span className="opacity-90">DSGVO-konform mit transparentem Datenschutz</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Bubbles */}
      <AnimatedBubbles />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-20 h-20 rounded-full bg-pink-400/20 animate-pulse"></div>
      <div className="absolute bottom-40 left-10 w-12 h-12 rounded-full bg-pink-400/20 animate-pulse"></div>

      {/* Wave divider */}
      <WaveShape />
    </section>
  );
}
