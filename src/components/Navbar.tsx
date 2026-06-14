import React, { useState, useEffect } from "react";
import { Menu, X, Landmark, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-ivory/85 backdrop-blur-md shadow-sm border-b border-sage-light/20"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Brand Brand */}
          <div
            id="brand-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-primary-sage/30 bg-ivory-dark/40 flex items-center justify-center relative overflow-hidden shadow-sm transition-all duration-500 group-hover:border-caramel/50 group-hover:shadow-md">
              <img
                src="https://lh3.googleusercontent.com/aida/AP1WRLvLWm5_kb9Hdg8nQc3EjIwrnscsMUqbJsA-_VGo3R2Clb8vocevIyLGzo_46IDi9tR85SnZLRhwe726sMQ9odfd5dO7cx2MlIivQbxZPnnzB-QxreADs4Nv0T1afLHScyl4Hbl4cE3_fjn9_PPm76i5Z6iYz5tP8a_9j0QUe1WA5H5T9AMyGkM4Zq0wbszCnw7yJjT0CZtnKMFyftzrnJo4Uyi2qAi89EbSbAI279ygWoCQ_nbe9G2Aw9A"
                alt="Junglee Logo"
                className="w-9 h-9 sm:w-11 sm:h-11 object-contain rounded-full transition-transform duration-700 group-hover:scale-115"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-serif text-xl sm:text-2xl lg:text-3xl tracking-[0.16em] font-extrabold text-wood block leading-none transition-colors duration-300 group-hover:text-caramel">
                JUNGLÉE
              </span>
              <span className="text-[10px] sm:text-xs font-mono tracking-[0.32em] uppercase text-primary-sage block mt-1.5 leading-none font-bold">
                Cafe Mystique
              </span>
            </div>
          </div>

          {/* Desktop Nav Selection */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            {[
              { label: "The Oasis", id: "oasis" },
              { label: "Signature Menu", id: "menu" },
              { label: "Gallery", id: "gallery" },
              { label: "Reviews", id: "reviews" },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-xs font-mono font-medium tracking-widest text-wood/80 hover:text-primary-sage transition-colors duration-300 relative py-1 cursor-pointer group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-primary-sage transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Table Reservation Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => scrollToSection("reservation")}
              className="px-6 py-2.5 rounded-full border border-primary-sage text-xs font-mono font-bold uppercase tracking-wider text-primary-sage hover:bg-primary-sage hover:text-white transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md"
            >
              Book a Table
            </button>
          </div>

          {/* Mobile Hamburg Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-wood hover:text-primary-sage transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[60px] z-40 bg-ivory/95 backdrop-blur-lg flex flex-col justify-center px-8 border-t border-sage-light/20 md:hidden pb-16"
          >
            <div className="flex flex-col space-y-6 align-center text-center">
              {[
                { label: "The Oasis", id: "oasis" },
                { label: "Signature Menu", id: "menu" },
                { label: "Gallery", id: "gallery" },
                { label: "Reviews", id: "reviews" },
              ].map((link, idx) => (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-xl font-serif tracking-wider text-wood hover:text-primary-sage py-2 block font-medium border-b border-wood/5"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 }}
                onClick={() => scrollToSection("reservation")}
                className="mt-6 px-8 py-4 rounded-full bg-primary-sage text-white text-sm font-mono tracking-widest uppercase font-bold shadow-md hover:bg-caramel transition-colors transition-transform active:scale-95"
              >
                Book a Table
              </motion.button>
            </div>

            {/* Accent Footer */}
            <div className="absolute bottom-10 left-0 right-0 text-center">
              <span className="text-[10px] font-mono tracking-widest text-wood/40">
                Salt Lake, Sector V, Kolkata
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
