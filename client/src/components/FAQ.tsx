
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Brauche ich IT-Wissen?",
      answer: "Nein, wir richten alles ein und zeigen Ihnen, wie Sie es nutzen. Sie brauchen keine technischen Vorkenntnisse – wir kümmern uns um die gesamte Technik im Hintergrund."
    },
    {
      question: "Wie schnell bin ich startklar?",
      answer: "Die erste Version ist in wenigen Tagen testbar. Nach unserem Gespräch dauert es meist 3-5 Werktage, bis Sie Ihren Bot ausprobieren können."
    },
    {
      question: "Was kostet es?",
      answer: "Wir bieten transparente Paketpreise, die klar planbar sind. Die Kosten hängen von Ihren Anforderungen ab – keine versteckten Gebühren, keine Abo-Fallen."
    },
    {
      question: "Sind meine Daten sicher?",
      answer: "Ja, absolut. Wir arbeiten DSGVO-konform, hosten in Deutschland und folgen dem Privacy-by-Design-Prinzip. Ihre Daten verlassen nie die EU."
    },
    {
      question: "Kann ich den Bot später ändern?",
      answer: "Selbstverständlich. Wir optimieren gemeinsam mit Ihnen und passen den Bot an neue Anforderungen an. Flexibilität ist uns wichtig."
    },
    {
      question: "Was passiert bei technischen Problemen?",
      answer: "Wir sind für Sie da. Je nach Paket erhalten Sie E-Mail-Support oder einen persönlichen Ansprechpartner, der schnell hilft."
    }
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-800 mb-4">
            Häufige Fragen
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Die wichtigsten Antworten auf einen Blick – einfach und verständlich erklärt.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 focus:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <h3 className="font-heading font-bold text-lg text-gray-800 pr-4">
                  {faq.question}
                </h3>
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-purple-500 flex items-center justify-center text-white flex-shrink-0">
                  <FontAwesomeIcon 
                    icon={openIndex === index ? faMinus : faPlus} 
                    className="text-sm"
                  />
                </div>
              </button>
              
              {openIndex === index && (
                <div 
                  id={`faq-answer-${index}`}
                  className="px-8 pb-6"
                >
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Haben Sie weitere Fragen?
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
            aria-label="Persönliche Beratung anfragen"
          >
            Persönliche Beratung anfragen
          </button>
        </div>
      </div>
    </section>
  );
}
