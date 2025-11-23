import React, { useState, useEffect } from "react";
import { Button, ThemeToggle } from "../ui";
import { useScrollProgress } from "../../hooks";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScrollProgress();

  useEffect(() => {
    setIsScrolled(scrollY > 50);
  }, [scrollY]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const menuItems = [
    { label: "Serviços", id: "services" },
    { label: "Diferenciais", id: "differentials" },
    { label: "Blog", id: "blog" },
  ];

  const HamburgerIcon = ({ isOpen }) => (
    <div className="w-6 h-6 flex flex-col justify-center items-center relative">
      <span
        className={`w-6 h-0.5 bg-current transform transition-all duration-300 absolute ${
          isOpen ? "rotate-45" : "-translate-y-1.5"
        }`}
      />
      <span
        className={`w-6 h-0.5 bg-current transition-all duration-300 absolute ${
          isOpen ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`w-6 h-0.5 bg-current transform transition-all duration-300 absolute ${
          isOpen ? "-rotate-45" : "translate-y-1.5"
        }`}
      />
    </div>
  );

  const Logo = () => (
    <div className="flex items-center space-x-3">
      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-r from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-lg">
        <span className="text-white font-bold text-lg sm:text-xl">E</span>
      </div>
      <div className="flex flex-col">
        <span className="text-lg sm:text-xl font-bold gradient-text leading-tight">
          ECHO
        </span>
        <span className="text-xs text-primary-600 dark:text-primary-400 font-medium leading-tight hidden sm:block">
          Consultoria
        </span>
      </div>
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 dark:bg-dark-950/90 backdrop-blur-md shadow-lg py-2 sm:py-3"
          : "bg-transparent py-3 sm:py-4"
      }`}
    >
      <nav className="section-container">
        <div className="flex items-center justify-between header-height">
          {/* Logo */}
          <div
            className="cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <Logo />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-primary-700 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeToggle />
            <Button
              onClick={() => scrollToSection("contact")}
              size="md"
              className="shadow-lg"
            >
              Fale Conosco
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 p-2"
            aria-label="Toggle menu"
          >
            <HamburgerIcon isOpen={isMenuOpen} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 w-full bg-white/95 dark:bg-dark-950/95 backdrop-blur-md shadow-xl transform transition-all duration-300 origin-top ${
            isMenuOpen
              ? "opacity-100 scale-y-100 translate-y-0"
              : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="section-container py-6">
            <div className="flex flex-col space-y-4">
              {menuItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-all duration-200 py-2 transform ${
                    isMenuOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">
                    Tema
                  </span>
                  <ThemeToggle />
                </div>
                <Button
                  onClick={() => scrollToSection("contact")}
                  size="md"
                  className="w-full"
                >
                  Fale Conosco
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Progress Bar */}
      <div
        className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary-500 to-primary-700 transition-all duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: `${
            (scrollY /
              (document.documentElement.scrollHeight - window.innerHeight)) *
            100
          }%`,
        }}
      />
    </header>
  );
};

export default Header;
