
import { useState, useEffect } from "react";

interface HeaderProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export default function Header({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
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
    <header
      className={`w-full py-4 px-6 bg-white fixed top-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-md" : "shadow-sm"
      }`}
      role="banner"
    >
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/images/logo.svg"
              alt="Zoë's KI Toolbox Logo"
              className="w-12 h-12 mr-3"
              width="48"
              height="48"
            />
            <h1 className="text-2xl font-heading font-bold text-gray-800">
              <span className="text-primary">Zoë's</span> KI Toolbox
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6" role="navigation" aria-label="Hauptnavigation">
            <button
              onClick={() => window.location.href = "/"}
              className="font-heading font-medium text-gray-700 hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick("produkte")}
              className="font-heading font-medium text-gray-700 hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Produkte
            </button>
            <button
              onClick={() => handleNavClick("warum")}
              className="font-heading font-medium text-gray-700 hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Warum das zählt
            </button>
            <button
              onClick={() => handleNavClick("kontakt")}
              className="font-heading font-medium text-gray-700 hover:text-primary transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Kontakt
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="block md:hidden">
            <button
              className="text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-label="Menü öffnen/schließen"
            >
              <span className="text-xl font-bold">
                {isMobileMenuOpen ? "×" : "≡"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-2" role="navigation" aria-label="Mobile Navigation">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => window.location.href = "/"}
                className="font-heading font-medium py-2 hover:text-primary transition-all text-left focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick("produkte")}
                className="font-heading font-medium py-2 hover:text-primary transition-all text-left focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                Produkte
              </button>
              <button
                onClick={() => handleNavClick("warum")}
                className="font-heading font-medium py-2 hover:text-primary transition-all text-left focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                Warum das zählt
              </button>
              <button
                onClick={() => handleNavClick("kontakt")}
                className="font-heading font-medium py-2 hover:text-primary transition-all text-left focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                Kontakt
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
