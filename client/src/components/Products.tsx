export default function Products() {
  const products = [
    {
      name: "ChatBot",
      description: "Beantwortet häufige Fragen sofort – freundlich, zuverlässig, 24/7. Entlastet Ihr Team spürbar.",
      image: "/images/product-chatbot.jpg",
      alt: "Chat-Dialog am Bildschirm – automatisierte Antwort"
    },
    {
      name: "VoiceBot",
      description: "Nimmt Anrufe entgegen, gibt verlässliche Auskünfte und übergibt bei Bedarf an Ihr Team.",
      image: "/images/product-voicebot.jpg",
      alt: "Telefonie-Interface – automatisierter Sprachassistent"
    },
    {
      name: "Avatar",
      description: "Begrüßt Website-Besucher:innen persönlich – starker erster Eindruck, höhere Interaktion.",
      image: "/images/product-avatar.jpg",
      alt: "Webseite mit Video-Avatar – persönliche Begrüßung"
    },
    {
      name: "WissensBot",
      description: "Macht internes firmeneigenes Wissen sofort nutzbar – schnellere Einarbeitung, weniger Rückfragen, konsistente Antworten.",
      image: "/images/product-knowledge.jpg",
      alt: "Dokumentenübersicht – Wissen wird durchsucht und beantwortet"
    }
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
            <div key={index} className="bg-white rounded-xl shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full h-48 md:h-full object-cover"
                    width="200"
                    height="200"
                    onError={(e) => {
                      e.currentTarget.outerHTML = `<div class="w-full h-48 md:h-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center"><span class="text-white font-bold">${product.name}</span></div>`;
                    }}
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <h3 className="text-xl font-heading font-bold text-gray-800 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg text-gray-600 mb-6">
            In 15 Minuten startklar – wir richten alles für Sie ein.
          </p>
          <button
            onClick={handleContactClick}
            className="bg-accent text-white py-3 px-8 rounded-full font-heading font-bold shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:shadow-[0_12px_28px_rgba(16,24,40,0.12)] hover:-translate-y-1 transition-all duration-300 inline-block text-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
          >
            Kurzgespräch starten
          </button>
        </div>
      </div>
    </section>
  );
}