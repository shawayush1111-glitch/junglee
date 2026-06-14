import React from "react";
import { ArrowUpRight, Leaf, Sparkles, Flame } from "lucide-react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import { motion } from "motion/react";

export const SignatureMenu: React.FC = () => {
  
  const getTagIcon = (tag?: string) => {
    if (!tag) return null;
    if (tag.toLowerCase() === "vegan") return <Leaf size={12} className="text-emerald-600" />;
    if (tag.toLowerCase() === "chef's choice") return <Flame size={12} className="text-red-500" />;
    return <Sparkles size={12} className="text-caramel" />;
  };

  const getTagStyles = (tag?: string) => {
    if (!tag) return "";
    if (tag.toLowerCase() === "vegan") return "bg-emerald-50 text-emerald-800 border-emerald-200/50";
    if (tag.toLowerCase() === "chef's choice") return "bg-red-50 text-red-800 border-red-200/50";
    return "bg-amber-50 text-amber-800 border-amber-200/50";
  };

  return (
    <section id="menu" className="py-24 bg-ivory-dark/30 relative overflow-hidden">
      {/* Decorative leaf cluster backdrop shapes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-caramel/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-[0.25em] text-primary-sage uppercase"
          >
            Culinary Artistry
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif text-wood font-medium tracking-tight"
          >
            Signature <span className="text-caramel italic">Creations</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-wood/70 text-sm md:text-base font-sans"
          >
            Handpicked masterworks from our botanical kitchen. Each recipe represents a dramatic 
            theatrical presentation of organic premium ingredients and native spices.
          </motion.p>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item: MenuItem, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-ivory rounded-2xl overflow-hidden border border-sage-light/20 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group outline outline-transparent hover:outline-primary-sage/15"
            >
              {/* Product Aspect Image Window */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-wood/5">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Category Top pill */}
                <span className="absolute top-4 left-4 bg-wood/80 backdrop-blur-md text-white text-[9px] font-mono tracking-widest font-bold uppercase px-2.5 py-1 rounded bg-black/40 border border-white/10 z-10">
                  {item.category}
                </span>

                {/* Subtag Pill */}
                {item.tag && (
                  <span className={`absolute bottom-4 left-4 flex items-center space-x-1.5 text-[10px] font-serif font-semibold px-3 py-1 rounded-full border shadow-sm z-10 ${getTagStyles(item.tag)}`}>
                    {getTagIcon(item.tag)}
                    <span>{item.tag}</span>
                  </span>
                )}
              </div>

              {/* Text Card Details */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="font-serif text-xl sm:text-2xl text-wood font-medium tracking-tight group-hover:text-caramel transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-wood/75 font-sans text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Card CTA Trigger */}
                <div className="pt-4 border-t border-wood/5 flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-primary-sage uppercase font-bold">
                    Signature Taste-Set
                  </span>
                  <a
                    href="#reservation"
                    className="flex items-center space-x-1.5 text-xs font-mono font-bold uppercase tracking-widest text-wood hover:text-caramel group/link"
                  >
                    <span>Reserve</span>
                    <ArrowUpRight size={14} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu Callout button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="#reservation"
            className="inline-flex items-center space-x-3 px-8  py-3.5 rounded-full bg-primary-sage hover:bg-caramel text-white text-xs font-mono tracking-widest uppercase font-bold shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-95"
          >
            <span>Book a tasting table</span>
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
