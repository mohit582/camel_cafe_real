import React, { useRef } from 'react';
import { handleTalabatClick, ORDERING_URL } from '../utils/navigation';
import { ShoppingBag, Flame, Clock, Navigation, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import heroImg from '../assets/images/camels_cafe_hero_1781962119340.jpg';

export default function Hero() {
  const tiltRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = tiltRef.current;
    if (!card) return;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    // Cap at 15 degrees max
    const rx = (y / (box.height / 2)) * -12; 
    const ry = (x / (box.width / 2)) * 12;
    card.style.setProperty('--rx', `${rx}deg`);
    card.style.setProperty('--ry', `${ry}deg`);
  };

  const handleMouseLeave = () => {
    const card = tiltRef.current;
    if (!card) return;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  const scrollToMenu = () => {
    const element = document.getElementById('menu-display');
    if (element) {
      const offset = 90;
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
    <section id="hero-section" className="relative min-h-[90vh] flex items-center bg-brand-bg overflow-hidden pt-28 sm:pt-32 pb-16">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-2/5 h-2/5 bg-gradient-to-b from-brand-accent/11 to-transparent rounded-full filter blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-t from-brand-light/95 to-transparent rounded-full filter blur-2xl pointer-events-none -ml-40 -mb-40"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-center lg:self-start items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-light border border-brand-border"
            >
              <Flame className="w-4 h-4 text-brand-accent fill-brand-accent" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-brand-dark uppercase">
                Freshly Baked Every Morning at 5:00 AM
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.95] md:leading-[0.9] text-brand-text">
                Warm, Flaky, & Baked to{' '}
                <span className="text-brand-accent relative inline-block">
                  Golden Perfection
                </span>
              </h1>
              <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-brand-muted font-medium leading-relaxed">
                Welcome to Camel's Cafe, Qatar's warm oasis for traditional, artisan-crafted French pastries, signature saffron milk cakes, and hand-brewed coffee. We turn fine, natural ingredients into masterpieces of crunch and cream.
              </p>
            </motion.div>

            {/* Quick CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                id="hero-talabat-btn"
                href={ORDERING_URL}
                onClick={handleTalabatClick}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-brand-accent hover:bg-brand-accent-hover text-white font-black uppercase tracking-widest text-xs px-8 py-4.5 rounded-full shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
                <span>Order Live on Talabat</span>
              </a>

              <button
                onClick={scrollToMenu}
                className="w-full sm:w-auto px-8 py-4.5 font-bold uppercase tracking-widest text-xs text-brand-text bg-transparent border-2 border-brand-accent rounded-full hover:bg-brand-light transition-all duration-300"
              >
                📜 Browse Menu
              </button>
            </motion.div>

            {/* Local features widgets list */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 sm:pt-6"
            >
              <div className="bg-brand-light border border-brand-border p-4 rounded-xl flex items-center space-x-3">
                <div className="w-9 h-9 rounded-lg bg-brand-accent flex items-center justify-center text-white">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-brand-muted font-bold tracking-wider font-sans uppercase">Open Daily</span>
                  <span className="font-extrabold text-xs text-brand-text sm:text-sm">6:00 AM - Midnight</span>
                </div>
              </div>

              <div className="bg-brand-light border border-brand-border p-4 rounded-xl flex items-center space-x-3">
                <div className="w-9 h-9 rounded-lg bg-brand-accent flex items-center justify-center text-white">
                  <Navigation className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-brand-muted font-bold tracking-wider font-sans uppercase">Location</span>
                  <span className="font-extrabold text-xs text-brand-text sm:text-sm">Al Khor, Qatar</span>
                </div>
              </div>

              <div className="bg-brand-light border border-brand-border p-4 rounded-xl flex items-center space-x-3">
                <div className="w-9 h-9 rounded-lg bg-brand-accent flex items-center justify-center text-white">
                  <Flame className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] text-brand-muted font-bold tracking-wider font-sans uppercase">Quality Standard</span>
                  <span className="font-extrabold text-xs text-brand-text sm:text-sm">100% French Butter</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Image Grid / Promo banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative w-full flex justify-center perspective-1000 z-10"
          >
            {/* Soft decorative background shadow frame elements */}
            <div className="absolute inset-0 bg-brand-accent/15 rounded-3xl transform rotate-3 -z-10 scale-102"></div>
            <div className="absolute inset-0 bg-brand-light/90 rounded-3xl transform -rotate-2 -z-10 scale-102 border border-brand-border"></div>

            <div
              ref={tiltRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: 'perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
                transformStyle: 'preserve-3d',
                transition: 'transform 0.15s ease-out, box-shadow 0.3s',
              }}
              className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-brand-light flex flex-col bg-brand-light cursor-pointer preserve-3d group"
            >
              <img
                src={heroImg}
                alt="Camel's Cafe Masterful Bakers Counter in Al Khor Qatar"
                className="w-full h-[320px] sm:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                style={{ transform: 'translateZ(20px)' }}
              />
              
              {/* Highlight Overlay Card inside image */}
              <div 
                style={{ transform: 'translateZ(40px)' }}
                className="bg-gradient-to-t from-[#2a1a17]/95 via-[#2a1a17]/45 to-transparent absolute inset-0 flex flex-col justify-end p-6 text-left"
              >
                <div className="bg-brand-accent text-white text-[10px] font-extrabold tracking-widest font-mono uppercase px-2.5 py-1 rounded self-start mb-2 flex items-center space-x-1.5 shadow">
                  <Compass className="w-3 h-3 animate-spin" />
                  <span>3D STAGE ACTIVE</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  Experience Daily Fresh Pastries
                </h3>
                <p className="text-white/80 text-xs sm:text-sm mt-1 max-w-sm">
                  Our professional bakers craft French croissants, fresh cakes, and specialty robust coffee delivered directly to your doorstep.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
