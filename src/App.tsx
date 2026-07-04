/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import PastryHighlight from './components/PastryHighlight';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import CoffeePourSplash from './components/CoffeePourSplash';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Track total progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }

      // Show "Back to Top" once scrolled past the Hero section (roughly 500px)
      if (window.scrollY > 500) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on load to initialize correct progress & button visibility
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans selection:bg-brand-accent selection:text-white flex flex-col relative overflow-x-hidden">
      {/* Subtle Scroll Progress Indicator at the top of viewport */}
      <div 
        id="scroll-progress-bar"
        className="fixed top-0 left-0 h-[3px] bg-brand-accent z-[100] transition-all duration-100 ease-out origin-left shadow-xs"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* 3D Coffee Pouring Splash Entry Screen */}
      {showSplash && (
        <CoffeePourSplash onComplete={() => setShowSplash(false)} />
      )}

      {/* Stick-to-top header banner */}
      <Header />

      {/* Main Container Layout */}
      <main className="flex-grow">
        {/* Warm visual entrance banner */}
        <Hero />

        {/* Specialized Daily Fresh Pastry Highlight */}
        <PastryHighlight />

        {/* Dynamic color-coded catalog display, search indices, and allergen profiles */}
        <MenuSection />

        {/* Community feedback records */}
        <ReviewsSection />
      </main>

      {/* Contact credentials and coordinates */}
      <Footer />

      {/* Floating Back to Top button */}
      <button
        id="back-to-top-button"
        type="button"
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 p-3 rounded-full bg-brand-dark hover:bg-brand-accent text-white shadow-xl border border-brand-border/10 flex items-center justify-center transition-all duration-300 transform active:scale-90 hover:scale-110 ${
          showBackToTop 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
        aria-label="Back to top"
        title="Back to top"
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5]" />
      </button>
    </div>
  );
}
