import React from "react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-gradient-to-r from-primary to-purple-500 text-white" role="contentinfo">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Kontakt */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-6">Kontakt</h3>
            <div className="space-y-4">
              <div>
                <a
                  href="mailto:zoehagenkiconsulting@pm.me"
                  className="text-white/80 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  Schreib mir
                </a>
              </div>
              <div>
                <a
                  href="tel:+4916098627730"
                  className="text-white/80 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  oder einfach anrufen
                </a>
              </div>
              <div className="pt-4">
                <a
                  href="mailto:zoehagenkiconsulting@pm.me?subject=15-Min-Kennenlerntermin"
                  className="bg-white/20 backdrop-blur-sm text-white py-2 px-6 rounded-full font-heading font-bold inline-block hover:bg-white/30 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  15-Min-Kennenlerntermin
                </a>
              </div>
            </div>
          </div>

          {/* Rechtliches */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-6">Rechtliches</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById("datenschutz-modal");
                    if (element) {
                      element.style.display = "flex";
                    }
                  }}
                  className="text-white/80 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  Datenschutz
                </button>
              </li>
              <li>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById("imprint-modal");
                    if (element) {
                      element.style.display = "flex";
                    }
                  }}
                  className="text-white/80 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  Impressum
                </button>
              </li>
            </ul>
          </div>

          {/* Barrierefreiheit */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-6">Barrierefreiheit</h3>
            <div className="space-y-3 text-white/80 text-sm">
              <p>Diese Seite ist mit der Tastatur nutzbar (Tab/Shift+Tab).</p>
              <p>Kontraste nach WCAG AA sichergestellt.</p>
              <p>PDFs sind barrierearm. Auf Wunsch stellen wir Inhalte in HTML bereit.</p>
              <div className="pt-2">
                <a
                  href="mailto:zoehagenkiconsulting@pm.me?subject=Barrierefreiheit%20Feedback"
                  className="text-white/80 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  Barrierefreiheit & Feedback
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/80 mb-4 md:mb-0">
            © {new Date().getFullYear()} Zoë Bahati Hagen • KI mit Herz & Hirn.
            Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center">
            <img 
              src="/images/logo.svg"
              alt="Zoë's KI Toolbox Logo"
              className="w-8 h-8"
              width="32"
              height="32"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}