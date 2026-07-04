import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '../data';
import { motion } from 'motion/react';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 sm:py-24 bg-brand-bg border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-border text-brand-dark text-[10px] font-mono font-bold uppercase px-3 py-1 rounded-full tracking-wider">
            <Star className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" />
            <span>Local Community Love</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-brand-text">
            Loved By Qatari Foodies
          </h2>
          <p className="text-brand-muted font-medium text-sm sm:text-base leading-relaxed">
            Read authentic testimonials and reviews left by local pastry lovers and specialty coffee connoisseurs in Al Khor.
          </p>
        </div>

        {/* Card Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-light p-6 sm:p-8 rounded-xl border border-brand-border flex flex-col justify-between hover:shadow-sm transition-all duration-300 relative"
            >
              {/* Graphic background signet */}
              <div className="absolute top-6 right-6 text-brand-border/40 pointer-events-none">
                <MessageSquareQuote className="w-10 h-10 stroke-[1.5]" />
              </div>

              <div className="space-y-4 relative z-10">
                {/* Stars and date */}
                <div className="flex items-center space-x-1.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-accent fill-brand-accent" />
                  ))}
                  <span className="text-[10px] text-brand-muted/70 font-mono ml-2 font-bold">{review.date}</span>
                </div>

                {/* Comment */}
                <p className="text-brand-dark text-xs sm:text-sm italic font-medium leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              {/* User Bio and Ordered item */}
              <div className="pt-6 mt-6 border-t border-brand-border flex items-center justify-between">
                <div>
                  <h4 className="font-black uppercase tracking-tight text-xs sm:text-sm text-brand-text flex items-center space-x-1.5">
                    <span>{review.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent" />
                  </h4>
                  <p className="text-[10px] font-mono font-bold text-brand-accent uppercase mt-1">
                    Ordered: {review.itemOrdered}
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
