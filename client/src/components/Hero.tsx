import React from "react";
import AnimatedBubbles from "./AnimatedBubbles";
import WaveShape from "./WaveShape";

export default function Hero() {
  const handleScrollToProducts = () => {
    const element = document.getElementById("produkte");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 relative bg-gradient-to-r from-[#264653] to-[#2A9D8F] text-white overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <h1 className="text-4xl md:text-5xl font-heading font-bold leading-tight mb-4">
              Smarte KI, menschlich gedacht – für deinen sicheren Kundensupport, der wirklich hilft.
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              Ohne Technik-Wirrwarr. DSGVO-konform. Direkt startklar für dich.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleScrollToProducts}
                className="bg-white text-primary py-3 px-8 rounded-full font-heading font-bold shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] hover:-translate-y-1 transition-all duration-300 inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
              >
                Jetzt ausprobieren →
              </button>
              <a
                href="mailto:zoehagenkiconsulting@pm.me"
                className="bg-white/20 backdrop-blur-sm text-white py-3 px-8 rounded-full font-heading font-bold inline-block text-center hover:bg-white/30 transition-all shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
              >
                Persönliches Gespräch buchen
              </a>
            </div>
          </div>
          <div className="relative z-10">
            <img
              src="/images/hero.jpg"
              alt="Illustration: Kundin testet digitalen Assistenten am Laptop"
              className="w-full h-auto rounded-2xl shadow-xl"
              width="600"
              height="400"
              onError={(e) => {
                // Fallback if image doesn't load
                e.currentTarget.outerHTML = `<div class="w-full h-80 bg-white/10 backdrop-blur-md rounded-2xl shadow-xl flex items-center justify-center border border-white/20"><span class="text-white/70">Bild wird geladen...</span></div>`;
              }}
            />
          </div>
        </div>
      </div>

      {/* Animated Bubbles */}
      <AnimatedBubbles />
      
      {/* Wave divider */}
      <WaveShape />

      {/* Trust indicators - repositioned to avoid overlap */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 w-full max-w-4xl px-6">
        <div className="bg-gradient-to-r from-[#F5E6D3]/95 to-[#E8D5B7]/95 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-[0_12px_28px_rgba(16,24,40,0.12)] border-2 border-secondary/20">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-8 text-sm font-medium text-primary">
            <div className="flex items-center">
              <span className="w-3 h-3 bg-secondary rounded-full mr-3 shadow-sm"></span>
              <span className="font-semibold">DSGVO in der EU</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 bg-secondary rounded-full mr-3 shadow-sm"></span>
              <span className="font-semibold">Keine Abo-Falle</span>
            </div>
            <div className="flex items-center">
              <span className="w-3 h-3 bg-secondary rounded-full mr-3 shadow-sm"></span>
              <span className="font-semibold">Persönlicher Setup-Service</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}