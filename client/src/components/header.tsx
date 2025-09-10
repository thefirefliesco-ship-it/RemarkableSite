import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoPath from "@assets/Remarkable Entertainments logo White_1757506699345.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
      } border-b border-white/10`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <img
              src={logoPath}
              alt="Remarkable Entertainments Logo"
              className="h-12 w-auto"
              data-testid="logo-image"
            />
            <span className="text-xl font-bold text-white hidden sm:block">
              Remarkable Entertainments
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="nav-link text-white hover:text-purple-400 transition-all duration-300"
              data-testid="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="nav-link text-white hover:text-purple-400 transition-all duration-300"
              data-testid="nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="nav-link text-white hover:text-purple-400 transition-all duration-300"
              data-testid="nav-services"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("work")}
              className="nav-link text-white hover:text-purple-400 transition-all duration-300"
              data-testid="nav-work"
            >
              Our Work
            </button>
            <button
              onClick={() => scrollToSection("clients")}
              className="nav-link text-white hover:text-purple-400 transition-all duration-300"
              data-testid="nav-clients"
            >
              Clients
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="nav-link text-white hover:text-purple-400 transition-all duration-300"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-purple-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden mt-4 py-4 border-t border-white/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-white hover:text-purple-400 transition-colors text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-white hover:text-purple-400 transition-colors text-left"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-white hover:text-purple-400 transition-colors text-left"
                data-testid="mobile-nav-services"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("work")}
                className="text-white hover:text-purple-400 transition-colors text-left"
                data-testid="mobile-nav-work"
              >
                Our Work
              </button>
              <button
                onClick={() => scrollToSection("clients")}
                className="text-white hover:text-purple-400 transition-colors text-left"
                data-testid="mobile-nav-clients"
              >
                Clients
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-white hover:text-purple-400 transition-colors text-left"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
