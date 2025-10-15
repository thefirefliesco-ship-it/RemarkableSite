import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoPath from "@assets/Remarkable Entertainments logo White_1757506699345.png";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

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
        isScrolled ? "bg-white/70 backdrop-blur-xl shadow-lg" : "bg-white/40 backdrop-blur-lg"
      } border-b border-blue-200/30`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - will need adjustment for light background */}
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <span className="text-2xl font-bold text-gradient">
              Remarkable Entertainments
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="nav-link text-black hover:text-blue-600 transition-all duration-300 font-medium"
              data-testid="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="nav-link text-black hover:text-blue-600 transition-all duration-300 font-medium"
              data-testid="nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="nav-link text-black hover:text-blue-600 transition-all duration-300 font-medium"
              data-testid="nav-services"
            >
              Services
            </button>
            <button
              onClick={() => {
                setLocation("/blogs");
                setIsMobileMenuOpen(false);
              }}
              className="nav-link text-black hover:text-blue-600 transition-all duration-300 font-medium"
              data-testid="nav-blogs"
            >
              Blogs
            </button>
            <button
              onClick={() => scrollToSection("clients")}
              className="nav-link text-black hover:text-blue-600 transition-all duration-300 font-medium"
              data-testid="nav-clients"
            >
              Clients
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="btn-gradient text-sm"
              data-testid="nav-contact"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-blue-600 hover:text-blue-700 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
          >
            {isMobileMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden mt-4 py-4 border-t border-gray-200"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-black hover:text-blue-600 transition-colors text-left font-medium"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-black hover:text-blue-600 transition-colors text-left font-medium"
                data-testid="mobile-nav-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-black hover:text-blue-600 transition-colors text-left font-medium"
                data-testid="mobile-nav-services"
              >
                Services
              </button>
              <button
                onClick={() => {
                  setLocation("/blogs");
                  setIsMobileMenuOpen(false);
                }}
                className="text-black hover:text-blue-600 transition-colors text-left font-medium"
                data-testid="mobile-nav-blogs"
              >
                Blogs
              </button>
              <button
                onClick={() => scrollToSection("clients")}
                className="text-black hover:text-blue-600 transition-colors text-left font-medium"
                data-testid="mobile-nav-clients"
              >
                Clients
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-black hover:text-blue-600 transition-colors text-left font-medium"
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
