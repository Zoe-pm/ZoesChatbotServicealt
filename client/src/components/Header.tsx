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
      className={`w-full py-4 px-6 bg-[#2c1810]/95 backdrop-blur-md fixed top-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/attached_assets/Logo KI Consulting_1757347820470.png" 
              alt="KI Consulting Logo" 
              className="w-10 h-10 rounded-full mr-3 object-cover"
              onError={(e) => {
                console.error('Logo failed to load');
                // Fallback to text badge if image fails
                e.currentTarget.outerHTML = `<div class="w-10 h-10 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f4d03f] flex items-center justify-center text-[#2c1810] mr-3"><span class="text-xs font-bold">KI</span></div>`;
              }}
            />
            <h1 className="text-2xl font-heading font-bold text-[#f5f5f5]">
              <span className="text-[#d4af37]">Zoë's</span> KI Toolbox
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => window.location.href = "/"}
              className="font-heading font-medium text-[#f5f5f5] hover:text-[#d4af37] transition-all"
            >
              Home
            </button>
            <button
              onClick={() => window.location.href = "/blog"}
              className="font-heading font-medium text-[#f5f5f5] hover:text-[#d4af37] transition-all"
            >
              Blog
            </button>
            <button
              onClick={() => handleNavClick("features")}
              className="font-heading font-medium text-[#f5f5f5] hover:text-[#d4af37] transition-all"
            >
              Services
            </button>
            <button
              onClick={() => handleNavClick("how-it-works")}
              className="font-heading font-medium text-[#f5f5f5] hover:text-[#d4af37] transition-all"
            >
              Wie es funktioniert
            </button>
            <button
              onClick={() => handleNavClick("about")}
              className="font-heading font-medium text-[#f5f5f5] hover:text-[#d4af37] transition-all"
            >
              Über uns
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className="font-heading font-medium text-[#f5f5f5] hover:text-[#d4af37] transition-all"
            >
              Kontakt
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="block md:hidden">
            <button
              className="text-[#f5f5f5] focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="text-xl font-bold">
                {isMobileMenuOpen ? "×" : "≡"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-2">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => window.location.href = "/"}
                className="font-heading font-medium py-2 text-[#f5f5f5] hover:text-[#d4af37] transition-all text-left"
              >
                Home
              </button>
              <button
                onClick={() => window.location.href = "/blog"}
                className="font-heading font-medium py-2 text-[#f5f5f5] hover:text-[#d4af37] transition-all text-left"
              >
                Blog
              </button>
              <button
                onClick={() => handleNavClick("features")}
                className="font-heading font-medium py-2 text-[#f5f5f5] hover:text-[#d4af37] transition-all text-left"
              >
                Services
              </button>
              <button
                onClick={() => handleNavClick("how-it-works")}
                className="font-heading font-medium py-2 text-[#f5f5f5] hover:text-[#d4af37] transition-all text-left"
              >
                Wie es funktioniert
              </button>
              <button
                onClick={() => handleNavClick("about")}
                className="font-heading font-medium py-2 text-[#f5f5f5] hover:text-[#d4af37] transition-all text-left"
              >
                Über uns
              </button>
              <button
                onClick={() => handleNavClick("contact")}
                className="font-heading font-medium py-2 text-[#f5f5f5] hover:text-[#d4af37] transition-all text-left"
              >
                Kontakt
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
