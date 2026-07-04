import { Flame, Star, Timer, Check } from 'lucide-react';
import croissantImg from '../assets/images/croissants_and_latte_1781962137748.jpg';
import { handleTalabatClick, ORDERING_URL } from '../utils/navigation';
import { motion } from 'motion/react';

export default function PastryHighlight() {
  const highlightPastries = [
    {
      name: 'Artisanal Butter Croissant',
      description: 'Golden, crispy, and baked with authentic French AOP butter to achieve pristine, buttery layers that melt in your mouth.',
      price: '14 QAR',
      ovenTime: '6:00 AM',
      image: croissantImg,
      badge: 'French Classic'
    },
    {
      name: 'Iranian Pistachio Croissant',
      description: 'Stuffed with house-made, stone-ground green Turkish pistachio butter, baked fresh, and enveloped in premium roasted crushed pistachios.',
      price: '22 QAR',
      ovenTime: '6:30 AM',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600',
      badge: 'Bestseller'
    },
    {
      name: 'Double Almond Frangipane',
      description: 'Generously spiked with premium almond liqueur frangipane cream, baked to absolute crispness, and sprinkled with caramelized almond flakes.',
      price: '18 QAR',
      ovenTime: '7:00 AM',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
      badge: 'Chef Choice'
    }
  ];

  return (
    <section id="highlights" className="py-20 sm:py-24 bg-brand-bg border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-border text-brand-dark text-[10px] font-mono font-bold uppercase px-3.5 py-1.5 rounded-full tracking-wider">
            <Flame className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" />
            <span>Highlights of the Day</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-brand-text">
            Daily Live-Baked Golden Pastries
          </h2>
          <p className="text-brand-muted font-medium text-sm sm:text-base leading-relaxed">
            Every day, our master bakers combine premium unrefined flour, slow starter, and imported butter to produce the flakiest masterpieces in Al Khor. No shortcuts, just pure time and love.
          </p>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          {highlightPastries.map((pastry, index) => (
            <motion.div
              key={pastry.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-brand-light rounded-2xl overflow-hidden border border-brand-border hover:border-brand-accent transition-all duration-350 flex flex-col hover:shadow-md"
            >
              {/* Image with overlay badge */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={pastry.image}
                  alt={pastry.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-accent text-white text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded shadow-sm">
                  {pastry.badge}
                </div>
                <div className="absolute bottom-4 right-4 bg-brand-dark/95 text-white text-[10px] font-mono px-3 py-1 rounded shadow flex items-center space-x-1.5">
                  <Timer className="w-3.5 h-3.5" />
                  <span>Oven Release: {pastry.ovenTime}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-lg font-black uppercase tracking-tight text-brand-text group-hover:text-brand-accent transition-colors">
                      {pastry.name}
                    </h3>
                    <span className="font-mono text-sm font-extrabold text-brand-accent shrink-0 ml-2">
                      {pastry.price}
                    </span>
                  </div>
                  <p className="text-brand-muted text-xs sm:text-sm leading-relaxed font-sans">
                    {pastry.description}
                  </p>
                </div>

                {/* Characteristics Checkpoints */}
                <div className="space-y-1.5 pt-3 border-t border-brand-border">
                  <div className="flex items-center text-[11px] font-bold text-brand-muted space-x-2">
                    <Check className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                    <span>Laminated with AOP butter (84% butterfat)</span>
                  </div>
                  <div className="flex items-center text-[11px] font-bold text-brand-muted space-x-2">
                    <Check className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                    <span>100% natural slow sourdough fermentation</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Daily Schedule Banner */}
        <div className="bg-brand-dark rounded-3xl p-6 sm:p-10 text-white shadow-md relative overflow-hidden border border-brand-border">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-b from-brand-accent/20 to-transparent rounded-full filter blur-xl pointer-events-none -mr-40 -mt-20"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center space-x-2 bg-brand-accent/20 border border-brand-accent/40 text-brand-accent text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                <span>Our Baker's Schedule</span>
              </div>
              <h3 className="text-2xl sm:text-3.5xl font-black uppercase tracking-tight text-brand-light">
                Fresh Batches Pulled Throughout the Day
              </h3>
              <p className="text-brand-light/80 text-xs sm:text-sm font-medium leading-relaxed max-w-2xl">
                We believe in serving pastries at their ultimate performance state: warm and crisp. If you arrive early, you will experience them straight from the oven hearth. Join us or order on Talabat to secure yours daily!
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <a
                href={ORDERING_URL}
                onClick={handleTalabatClick}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2.5 bg-brand-accent hover:bg-brand-accent-hover text-white font-black uppercase tracking-widest text-xs px-8 py-4.5 rounded-full shadow-md transition-all duration-300"
              >
                <span>Reserve Warm Batches</span>
                <Star className="w-4 h-4 text-white fill-white" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
