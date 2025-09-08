export default function Products() {
  const products = [
    {
      name: "ChatBot",
      description: "Beantwortet häufige Fragen sofort – freundlich, zuverlässig, 24/7. Entlastet dein Team spürbar.",
      image: "/images/product-chatbot.jpg",
      alt: "Moderner Chatbot Interface auf verschiedenen Geräten",
    },
    {
      name: "VoiceBot",
      description: "Nimmt Anrufe entgegen, gibt verlässliche Auskünfte und übergibt bei Bedarf an dein Team.",
      image: "/images/product-voicebot.jpg",
      alt: "VoiceBot Technologie mit Headset und Sprachvisualizierung",
    },
    {
      name: "Avatar",
      description: "Begrüßt deine Website-Besucher:innen persönlich – starker erster Eindruck, höhere Interaktion.",
      image: "/images/product-avatar.jpg",
      alt: "Virtueller Avatar auf einer professionellen Website",
    },
    {
      name: "WissensBot",
      description: "Macht internes firmeneigenes Wissen sofort nutzbar – schnellere Einarbeitung, weniger Rückfragen, konsistente Antworten.",
      image: "/images/product-knowledge.jpg",
      alt: "Wissensdatenbank mit KI-gestützter Suchfunktion",
    },
  ];

  const handleContactClick = () => {
    const element = document.getElementById("kontakt");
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
    <section id="produkte" className="py-16 md:py-24 px-6 bg-gradient-to-br from-[#264653]/10 to-[#2A9D8F]/15 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Unsere Produkte
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {products.map((product, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] transition-all duration-300 overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error(`Product image failed to load: ${product.image}`);
                    // Fallback zu Gradient mit Icon
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.parentNode?.querySelector('.fallback');
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="fallback hidden h-48 bg-gradient-to-r from-primary to-secondary items-center justify-center">
                  <span className="text-6xl text-white">🤖</span>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-heading font-bold text-[#1F2937] mb-4">
                  {product.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg text-gray-600 mb-8">
            <button
              onClick={() => {
                const element = document.getElementById("wie-starten");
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
              className="text-secondary hover:text-primary transition-colors underline decoration-2 underline-offset-4 hover:decoration-primary"
            >
              In 15 Minuten startklar – so geht's
            </button>
          </p>
          <button
            onClick={handleContactClick}
            className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-full font-heading font-bold shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] hover:-translate-y-1 transition-all duration-300 inline-block text-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
          >
            Kurzgespräch starten
          </button>
        </div>
      </div>
    </section>
  );
}