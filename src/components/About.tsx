import React from "react";
import { ArrowRight, Sparkles, MapPin } from "lucide-react";
import { motion } from "motion/react";

export const About: React.FC = () => {
  return (
    <section id="oasis" className="py-24 bg-ivory relative overflow-hidden">
      {/* Background Accent Graphics */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-caramel/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-2 text-primary-sage uppercase tracking-[0.25em] text-xs font-mono font-semibold"
            >
              <Sparkles size={14} className="animate-spin-slow text-caramel" />
              <span>The Oasis</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-serif text-wood font-medium tracking-tight leading-[1.1]"
            >
              A Botanical Haven <br />
              <span className="text-caramel italic font-normal">for the Senses</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-wood/80 text-base md:text-lg leading-relaxed font-sans max-w-xl"
            >
              Stepping inside Junglee Cafe Mystique is like stepping into another dimension. 
              Styled as an enchanted glass greenhouse with hanging orchid canopies, soft babbling 
              water streams, and warm ambient backlighting—it is a lush botanical escape right 
              in the center of Salt Lake, Kolkata.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-wood/70 text-sm md:text-base leading-relaxed font-sans max-w-xl"
            >
              Every table is partitioned by real ferns, palm fronds, and jasmine bushes, 
              providing individual dining capsules with premium acoustic separation and complete visual 
              immersion. Perfect for romantic dates, calm workspace mornings, and celebration banquets.
            </motion.p>

            {/* Core highlights */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 gap-4 pt-4 pb-2 border-t border-b border-wood/10"
            >
              <div className="flex items-start space-x-2.5">
                <MapPin className="text-primary-sage mt-1" size={16} />
                <div>
                  <h4 className="font-serif font-bold text-sm text-wood">Salt Lake, Kolkata</h4>
                  <p className="font-mono text-[10px] text-wood/60 tracking-wider">SEC V, PREMIUM ZONE</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <Sparkles className="text-caramel mt-1" size={16} />
                <div>
                  <h4 className="font-serif font-bold text-sm text-wood">Botanical Dining</h4>
                  <p className="font-mono text-[10px] text-wood/60 tracking-wider">ALL NATURAL BIOPHILIC</p>
                </div>
              </div>
            </motion.div>

            {/* Read Story Button */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-2"
            >
              <a
                href="#reservation"
                className="inline-flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-widest text-wood hover:text-caramel group transition-colors cursor-pointer"
              >
                <span>Reserve your Capsule</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-2 duration-300" />
              </a>
            </motion.div>
          </div>

          {/* Graphical Frame Right Column */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            {/* Visual Depth Backdrop Shadow Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute -bottom-6 -left-6 lg:left-6 w-full max-w-[420px] h-full border border-primary-sage/2 w-full glass-panel rounded-2xl z-0"
            />

            {/* Core Botanical Image Container */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-primary-sage/10 w-full max-w-[420px] bg-wood/5 aspect-[4/5] z-10 group"
            >
              <img
                src="https://lh3.googleusercontent.com/aida/AP1WRLtWR20BaZzg4_W5AklWmG_zEV3IgNvnHaUCA1hevs7pkyqMIH6vhpZcR1OsNkTEcUezpNnB5Sr0JgssuT5J6-N7CKKUijF55W-3uOS0cE5I25rUXo09TKnS1EWvTQYr6pT425fgbwVn4eZ_TudOVchNeS4x5B6qKmY9NHGCMlOt8655e2n8e-gO1ChBtJMbqYw42R5J5sD97GlRBi0IgCH3HhtxL_Y_1QfQyUdUy4vcW2LNpGgzbRH4lq8"
                alt="Junglee Garden Seating"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              
              {/* Glass capsule label overlay */}
              <div className="absolute bottom-4 left-4 right-4 glass-panel p-4 rounded-xl border border-white/20 flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-mono tracking-widest text-primary-sage font-bold uppercase">Featured Zone</p>
                  <h4 className="font-serif font-medium text-wood text-base">The Orchid Dome</h4>
                </div>
                <span className="px-2.5 py-1 rounded bg-primary-sage text-[9px] text-white font-mono uppercase tracking-wider">
                  Exclusive
                </span>
              </div>
            </motion.div>

            {/* floating tiny decorative element */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-4 right-1/4 z-20 glass-panel border border-white/30 px-4 py-2 rounded-full shadow-lg"
            >
              <span className="text-xs font-mono text-wood/80 font-bold flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>100% Pure Biophilic</span>
              </span>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
