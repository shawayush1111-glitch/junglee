import React from "react";
import { Quote, Star, MessageSquare } from "lucide-react";
import { REVIEWS } from "../data";
import { Review } from "../types";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

// Individual Card Component for mouse tilt
const TiltCard: React.FC<{ review: Review; index: number }> = ({ review, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseSpringX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseSpringY = useSpring(y, { stiffness: 150, damping: 20 });

  // Rotate between -12 and +12 degrees on mouse hover coordinates
  const rotateX = useTransform(mouseSpringY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseSpringX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate normalized position between -0.5 and 0.5
    const normX = (e.clientX - rect.left) / width - 0.5;
    const normY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(normX);
    y.set(normY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="p-8 sm:p-10 rounded-2xl glass-panel relative flex flex-col justify-between hover:border-primary-sage/40 transition-colors shadow-lg cursor-pointer transform-gpu"
    >
      {/* Quotation Watermark Mark */}
      <Quote size={48} className="absolute right-6 top-6 text-caramel/10 select-none z-0" />
      
      <div className="space-y-6 relative z-10" style={{ transform: "translateZ(30px)" }}>
        {/* Rating Stars Row */}
        <div className="flex items-center space-x-1 text-caramel">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </div>

        {/* Core Review Text */}
        <p className="text-wood/85 text-sm sm:text-base leading-relaxed font-sans italic">
          "{review.text}"
        </p>
      </div>

      {/* Guest Name & Specs */}
      <div className="pt-6 mt-6 border-t border-wood/5 flex items-center justify-between relative z-10" style={{ transform: "translateZ(10px)" }}>
        <div>
          <h4 className="font-serif font-bold text-sm sm:text-base text-wood">{review.name}</h4>
          <span className="font-mono text-[10px] tracking-widest text-primary-sage font-medium uppercase mt-0.5 block">
            {review.role}
          </span>
        </div>
        
        <span className="p-2 border border-primary-sage/10 rounded-full bg-ivory-dark/30 text-primary-sage/60">
          <MessageSquare size={14} />
        </span>
      </div>
    </motion.div>
  );
};

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-ivory relative overflow-hidden">
      {/* Background soft blurs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-caramel/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-[0.25em] text-primary-sage uppercase block"
          >
            Guest Impressions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-serif text-wood font-medium tracking-tight"
          >
            Whispers From <span className="text-caramel italic">the Canopy</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-wood/70 text-sm font-sans"
          >
            Read reviews from local food critics, lifestyle designers, and regular visitors who have discovered their botanical home in Salt Lake.
          </motion.p>
        </div>

        {/* Dynamic Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <TiltCard key={review.id} review={review} index={index} />
          ))}
        </div>

        {/* Tiny Trust stamp */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-12"
        >
          <span className="text-[10px] font-mono tracking-[0.2em] text-wood/40 uppercase">
            AVERAGE RATING: 4.98/5 (OVER 1,200 VERIFIED REVIEWS)
          </span>
        </motion.div>

      </div>
    </section>
  );
};
