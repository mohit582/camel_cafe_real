import { Coffee, ArrowUp, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { handleTalabatClick, ORDERING_URL } from '../utils/navigation';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-brand-light/90 border-t border-brand-border select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand Info (col-span-5) */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center text-white font-bold text-lg shadow">
                C
              </div>
              <span className="text-2xl font-black uppercase tracking-tighter text-white">
                Camel's <span className="text-brand-accent">Cafe</span>
              </span>
            </div>
            <p className="text-brand-light/70 text-xs sm:text-sm leading-relaxed max-w-sm">
              Artisanal bakery and specialty coffee roasters dedicated to crafting warm pastries, saffron sweets, healthy acai breakfast bowls, and cold refreshments inside Al Khor, Qatar.
            </p>
            <div className="space-y-2 pt-2 text-xs text-brand-light/60 font-sans">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0" />
                <span>Building No. 12, Zone 74, Street No. 880, Al Khor, State of Qatar</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <span>+974 4455 6677</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                <span>hello@camelscafe.qa</span>
              </div>
            </div>
          </div>

          {/* Quick links & timings (col-span-4) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-white border-b border-brand-border/40 pb-2">
              Baking Timings
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-brand-light/80 font-sans">
              <div className="flex justify-between items-center">
                <span>Weekdays (Sun - Wed)</span>
                <span className="font-mono font-bold text-brand-accent">6:00 AM - Midnight</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Weekends (Thu - Sat)</span>
                <span className="font-mono font-bold text-brand-accent">6:00 AM - 2:00 AM</span>
              </div>
              <div className="flex justify-between items-center text-brand-accent">
                <span>🥐 Hot Out of Oven</span>
                <span className="font-mono font-extrabold text-white">Every Morning 5:30 AM</span>
              </div>
            </div>
          </div>

          {/* Call to Order redirection card (col-span-3) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-white border-b border-brand-border/40 pb-2">
              Get Delivered
            </h4>
            <div className="bg-white/5 border border-brand-border/20 p-4 rounded-xl space-y-3.5">
              <p className="text-brand-light/75 text-xs leading-relaxed font-sans">
                Enjoy our pastry range warm and fresh delivered in elegant boxes directly at your doorway.
              </p>
              <a
                href={ORDERING_URL}
                onClick={handleTalabatClick}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full bg-brand-accent hover:bg-brand-accent-hover text-white font-bold uppercase tracking-widest text-[10px] py-3 px-4 rounded-full transition-colors shadow-sm"
              >
                <span>Order via Talabat</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="mt-12 pt-8 border-t border-brand-border/30 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-light/40 font-mono gap-4 font-bold uppercase tracking-wider">
          <p>© {new Date().getFullYear()} Camel's Cafe Bakery. All rights reserved. Al Khor, Qatar.</p>
          <div className="flex items-center space-x-6">
            <span>Designed in Qatar</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-brand-accent/20 text-brand-light hover:text-white hover:bg-brand-accent transition-all duration-300"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
