import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";
import logoImage from '../assets/gsolpe-logo.png';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm shadow-sm border-b"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-2 cursor-pointer hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-md flex items-center justify-center">
                <img
		  src={logoImage}
		  alt="GSOLPE"
		  className="h-6 w-auto"
		/>
              </div>
              <span className="font-bold text-base sm:text-xl text-foreground">
                GSOLPE
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Button
              variant="ghost"
              onClick={() => scrollToSection("servicios")}
              data-testid="button-nav-servicios"
            >
              Servicios
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("productos")}
              data-testid="button-nav-productos"
            >
              Productos
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("dashboards")}
              data-testid="button-nav-dashboards"
            >
              Dashboards
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection("contacto")}
              data-testid="button-nav-contacto"
            >
              Contacto
            </Button>
          </div>

          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection("contacto")}
              data-testid="button-nav-cta"
            >
              Solicitar Demo
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t" data-testid="mobile-menu">
          <div className="px-4 py-4 space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => scrollToSection("servicios")}
              data-testid="button-mobile-servicios"
            >
              Servicios
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => scrollToSection("productos")}
              data-testid="button-mobile-productos"
            >
              Productos
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => scrollToSection("dashboards")}
              data-testid="button-mobile-dashboards"
            >
              Dashboards
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => scrollToSection("contacto")}
              data-testid="button-mobile-contacto"
            >
              Contacto
            </Button>
            <Button
              className="w-full"
              onClick={() => scrollToSection("contacto")}
              data-testid="button-mobile-cta"
            >
              Solicitar Demo
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
