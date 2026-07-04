import { useState, useEffect } from 'react';
import { Menu, X, Coffee, ArrowUpRight } from 'lucide-react';
import { handleTalabatClick, ORDERING_URL } from '../utils/navigation';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // Adjust for header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-bg/95 backdrop-blur-md shadow-sm border-b border-brand-border py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <button
            id="brand-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-2 text-left group focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-lg p-1"
          >
            <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center text-white font-bold text-xl shadow-sm group-hover:scale-105 transition-transform duration-300">
              C
            </div>
            <div>
              <span className="block text-xl sm:text-2xl font-black tracking-tighter uppercase text-brand-text">
                Camel's <span className="text-brand-accent font-black">Cafe</span>
              </span>
              <span className="block text-[9px] uppercase font-mono tracking-widest text-brand-muted font-bold leading-none mt-0.5">
                Premium Qatar Bakery
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest">
            <button
              onClick={() => scrollToSection('highlights')}
              className="text-brand-text/85 hover:text-brand-accent transition-colors relative group py-2"
            >
              Bakery Highlights
            </button>
            <button
              onClick={() => scrollToSection('menu-display')}
              className="text-brand-text/85 hover:text-brand-accent transition-colors relative group py-2"
            >
              Our Menu
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="text-brand-text/85 hover:text-brand-accent transition-colors relative group py-2"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('bakery-story')}
              className="text-brand-text/85 hover:text-brand-accent transition-colors relative group py-2"
            >
              Our Story
            </button>
          </nav>

          {/* Call to Action ordering / Mobile Burger */}
          <div className="flex items-center space-x-3">
            <a
              id="header-talabat-cta"
              href={ORDERING_URL}
              onClick={handleTalabatClick}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center space-x-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold uppercase tracking-widest text-[10px] px-6 py-3 rounded-full shadow-sm transition-all duration-300 group"
            >
              <span>Order on Talabat</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Mobile Switcher Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-brand-text bg-brand-light hover:bg-brand-border focus:outline-none focus:ring-2 focus:ring-brand-accent"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-brand-bg border-b border-brand-border mt-2 shadow-md"
          >
            <div className="px-4 pt-3 pb-6 space-y-3 font-bold uppercase tracking-widest text-xs text-brand-text">
              <button
                onClick={() => scrollToSection('highlights')}
                className="block w-full text-left px-3 py-2.5 rounded-lg hover:bg-brand-light transition-colors"
              >
                🍳 Bakery Highlights
              </button>
              <button
                onClick={() => scrollToSection('menu-display')}
                className="block w-full text-left px-3 py-2.5 rounded-lg hover:bg-brand-light transition-colors"
              >
                📜 Browse Our Full Menu
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="block w-full text-left px-3 py-2.5 rounded-lg hover:bg-brand-light transition-colors"
              >
                ⭐️ Customer Reviews
              </button>
              <button
                onClick={() => scrollToSection('bakery-story')}
                className="block w-full text-left px-3 py-2.5 rounded-lg hover:bg-brand-light transition-colors"
              >
                🌾 Our Bakery Story
              </button>

              <div className="pt-2">
                <a
                  href={ORDERING_URL}
                  onClick={handleTalabatClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full bg-brand-accent hover:bg-brand-accent-hover text-white font-bold py-3 px-4 rounded-xl shadow transition-colors"
                >
                  <span>Order Now on Talabat</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
