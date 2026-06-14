import React, { useState } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

export const GalleryCarousel: React.FC = () => {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openLightbox = (item: GalleryItem, index: number) => {
    setActiveItem(item);
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveItem(null);
    setActiveIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex !== null) {
      const prevIndex = (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      setActiveIndex(prevIndex);
      setActiveItem(GALLERY_ITEMS[prevIndex]);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex !== null) {
      const nextIndex = (activeIndex + 1) % GALLERY_ITEMS.length;
      setActiveIndex(nextIndex);
      setActiveItem(GALLERY_ITEMS[nextIndex]);
    }
  };

  // Double the list for seamless looping marquee effect
  const marqueeItems = [...GALLERY_ITEMS, ...GALLERY_ITEMS, ...GALLERY_ITEMS];

  return (
    <section id="gallery" className="py-24 bg-jungle-dark text-ivory relative overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="absolute inset-0 bg-radial from-transparent to-black/80 z-0" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-sage/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary-sage/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between space-y-4 md:space-y-0">
          <div className="space-y-2">
            <span className="text-primary-sage text-[10px] font-mono tracking-[0.25em] uppercase font-bold flex items-center space-x-1.5">
              <Sparkles size={12} className="animate-pulse" />
              <span>Sanctuary Showcase</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white font-medium tracking-tight">
              Through the <span className="text-sand italic">Greenhouse Glass</span>
            </h2>
          </div>
          <p className="text-ivory/60 text-xs sm:text-sm font-sans max-w-md">
            Click on any scene to enter full-screen cinematic perspective. Witness our verdant dining zones, artisanal presentation, and biophilic interior textures.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Marquee Carousel Slider */}
      <div className="relative w-full overflow-hidden py-4 z-10 select-none">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-jungle-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-jungle-dark to-transparent z-10 pointer-events-none" />

        {/* CSS Scrolling Track */}
        <div className="flex w-max gap-8 animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
          {marqueeItems.map((item, idx) => {
            const originalIndex = idx % GALLERY_ITEMS.length;
            return (
              <motion.div
                key={`${item.id}-${idx}`}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={() => openLightbox(item, originalIndex)}
                className="relative w-[280px] sm:w-[350px] aspect-[4/5] rounded-xl overflow-hidden cursor-pointer group border border-white/10 shrink-0 bg-white/5 shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[9px] font-mono tracking-widest text-sand uppercase font-bold block">
                    {item.subtitle}
                  </span>
                  <h4 className="font-serif text-lg text-white font-medium tracking-wide">
                    {item.title}
                  </h4>
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono text-primary-sage opacity-0 group-hover:opacity-100 transition-opacity duration-500 pt-2">
                    <Maximize2 size={12} />
                    <span>EXPAND</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal Block Overlay */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Close trigger button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer border border-white/10 z-50"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            {/* Left controller */}
            <button
              onClick={handlePrev}
              className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer border border-white/10 z-50 md:flex hidden"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Right controller */}
            <button
              onClick={handleNext}
              className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer border border-white/10 z-50 md:flex hidden"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Lightbox Container Content */}
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-jungle-dark/90 rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col md:grid md:grid-cols-12"
            >
              {/* Left Photo content */}
              <div className="md:col-span-8 aspect-[450/400] md:aspect-auto md:h-[550px] relative bg-black/40">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right metadata specs pane */}
              <div className="p-8 md:col-span-4 flex flex-col justify-between space-y-6 bg-jungle-dark/95 border-t md:border-t-0 md:border-l border-white/10">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-primary-sage uppercase font-bold block mb-1">
                      {activeItem.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl text-white font-medium leading-tight">
                      {activeItem.title}
                    </h3>
                  </div>
                  
                  <p className="text-xs text-ivory/70 font-sans leading-relaxed">
                    Designed as a customized biophilic dining space nested within deep Salt Lake foliage. It comprises tempered acoustic glass pane dividers, automated misting nodes, and specialized full-spectrum plant health lighting to recreate absolute sensory purity.
                  </p>

                  <div className="pt-4 space-y-2 border-t border-white/10">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-white/40">LOCATION:</span>
                      <span className="text-white">The Orchid Pavilion</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-white/40">CAPACITY:</span>
                      <span className="text-white">2 - 6 Guests</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-white/40">Acoustic level:</span>
                      <span className="text-emerald-400">Silent / Intimate</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <a
                    href="#reservation"
                    onClick={closeLightbox}
                    className="w-full text-center inline-block py-3 rounded-xl bg-primary-sage hover:bg-caramel text-white text-xs font-mono tracking-widest uppercase font-bold transition-all shadow-md cursor-pointer"
                  >
                    Reserve This Capsule
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Embedded CSS for infinite marquee */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }
      `}</style>
    </section>
  );
};
