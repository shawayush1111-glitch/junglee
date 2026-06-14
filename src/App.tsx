import React, { useEffect, useState } from "react";
import { ArrowDown, Leaf, Sparkles, Volume2, VolumeX } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { ThreeHeroScene } from "./components/ThreeHeroScene";
import { About } from "./components/About";
import { SignatureMenu } from "./components/SignatureMenu";
import { GalleryCarousel } from "./components/GalleryCarousel";
import { Reviews } from "./components/Reviews";
import { ReservationForm } from "./components/ReservationForm";
import { Footer } from "./components/Footer";
import { motion, AnimatePresence } from "motion/react";
import { initGlobalClickSound } from "./utils/audio";

export default function App() {
  const [ambientAudio, setAmbientAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeStr, setCurrentTimeStr] = useState("");

  useEffect(() => {
    // Initialize procedural biophilic click sound interceptor
    const cleanupSounds = initGlobalClickSound();
    return () => cleanupSounds();
  }, []);

  useEffect(() => {
    // Generate beautiful real UTC clock
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata"
      };
      setCurrentTimeStr(now.toLocaleTimeString("en-US", options));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen text-wood font-sans antialiased bg-ivory selection:bg-primary-sage/30 selection:text-wood relative">
      
      {/* Cinematic Frame Border from Natural Tones theme */}
      <div className="fixed inset-0 border-[12px] md:border-[20px] lg:border-[28px] border-ivory pointer-events-none z-[100] transition-all" />

      {/* 1. Global Navigation header */}
      <Navbar />

      {/* 2. Hero Interactive Canvas section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center overflow-hidden bg-jungle-dark text-white z-10"
      >
        {/* Real-time 3D ThreeJS Scene overlay behind */}
        <ThreeHeroScene />

        {/* Ambient Dark Forest Masking vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-jungle-dark via-jungle-dark/20 to-transparent z-0 pointer-events-none" />

        {/* Cinematic God-Ray from Natural Tones theme */}
        <div className="god-ray z-0" />

        {/* Decorative Floating Botanical Leaves from Design mock */}
        <svg className="absolute top-[10%] left-[-5%] w-[200px] md:w-[320px] fill-primary-sage opacity-10 pointer-events-none z-0 transform rotate-[15deg]" viewBox="0 0 100 100">
          <path d="M10,90 Q50,0 90,90 Q50,60 10,90" />
        </svg>
        <svg className="absolute bottom-[5%] right-[-5%] w-[250px] md:w-[380px] fill-primary-sage opacity-10 pointer-events-none z-0 transform rotate-[-45deg]" viewBox="0 0 100 100">
          <path d="M10,90 Q50,0 90,90 Q50,60 10,90" />
        </svg>

        {/* Glassmorphic UTC Clock indicator header */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-10 hidden sm:flex items-center space-x-3 px-4 py-1.5 rounded-full glass-panel-dark text-white/70 text-[10px] font-mono tracking-widest border border-white/5 shadow-lg select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>KOLKATA TIME: {currentTimeStr || "11:00 AM"}</span>
          <span className="text-white/30">|</span>
          <span>ONLINE / ACCEPTING TABLES</span>
        </div>

        {/* Hero Copy overlay */}
        <div className="max-w-4xl mx-auto px-4 z-10 text-center space-y-10 mb-8 select-none">
          
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase text-sand mx-auto"
            >
              <Leaf size={12} className="text-primary-sage" />
              <span>A Botanical Greenhouse Retreat</span>
            </motion.div>

            {/* Massive, Catchy and Premium Cafe Brand Name Title */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, type: "spring", stiffness: 90 }}
              className="flex flex-col items-center justify-center space-y-3 pt-2"
            >
              <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-10xl font-serif tracking-[0.14em] font-extrabold uppercase text-white leading-none text-glow relative">
                JUNGLÉE
                <span className="absolute top-1 sm:top-2 md:top-4 lg:top-5 -right-3 sm:-right-5 md:-right-7 text-[9px] sm:text-[11px] md:text-xs font-mono tracking-widest text-[#A8784A] bg-[#A8784A]/10 px-2 py-0.5 rounded-full border border-[#A8784A]/30">TM</span>
              </h1>
              <div className="flex items-center space-x-4 w-full justify-center pt-2">
                <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-sand/50" />
                <span className="text-xl sm:text-3xl md:text-4xl font-serif text-sand italic tracking-[0.25em] font-light">
                  Cafe Mystique
                </span>
                <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-sand/50" />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg lg:text-xl text-white/90 font-sans leading-relaxed text-balance pt-2 font-light"
            >
              Escape into Kolkata's ultimate biophilic greenhouse sanctuary. Where magnificent jungle greenery, culinary craftsmanship, and mist-laden luxury join together in a spectacular sensory-rich forest retreat.
            </motion.p>
          </div>

          {/* Call-to-action triggers */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4"
          >
            <button
              onClick={() => scrollToId("reservation")}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary-sage hover:bg-caramel text-white text-xs font-mono uppercase font-bold tracking-widest shadow-lg shadow-emerald-950/20 hover:shadow-xl transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              Reserve Capsule
            </button>
            <button
              onClick={() => scrollToId("menu")}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/30 hover:border-white bg-white/5 hover:bg-white/10 text-white text-xs font-mono uppercase font-bold tracking-widest transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              Explore Menu
            </button>
          </motion.div>
        </div>

        {/* Scroll down mouse indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 pointer-events-none opacity-60">
          <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-white/50">
            SCROLL DOWN
          </span>
          <ArrowDown size={14} className="animate-bounce text-sand" />
        </div>
      </section>

      {/* 3. About Presentation */}
      <About />

      {/* 4. Signature Selection Menu */}
      <SignatureMenu />

      {/* 5. Endless Marquee Showcase */}
      <GalleryCarousel />

      {/* 6. Guest Reviews testimonials */}
      <Reviews />

      {/* 7. Reservation Block Form */}
      <ReservationForm />

      {/* 8. Luxury Brand Footer */}
      <Footer />

    </div>
  );
}
