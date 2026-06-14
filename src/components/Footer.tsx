import React from "react";
import { Leaf, Instagram, Facebook, Phone, Mail, MapPin, Clock, ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-jungle-dark text-ivory pt-24 pb-12 relative overflow-hidden border-t border-white/5">
      {/* Decorative leaf shapes */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-sage/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-caramel/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Logo & Manifesto Column */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center space-x-3 select-none group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center p-1.5 transition-all duration-500 group-hover:border-sand/40">
                <img
                  src="https://lh3.googleusercontent.com/aida/AP1WRLvLWm5_kb9Hdg8nQc3EjIwrnscsMUqbJsA-_VGo3R2Clb8vocevIyLGzo_46IDi9tR85SnZLRhwe726sMQ9odfd5dO7cx2MlIivQbxZPnnzB-QxreADs4Nv0T1afLHScyl4Hbl4cE3_fjn9_PPm76i5Z6iYz5tP8a_9j0QUe1WA5H5T9AMyGkM4Zq0wbszCnw7yJjT0CZtnKMFyftzrnJo4Uyi2qAi89EbSbAI279ygWoCQ_nbe9G2Aw9A"
                  alt="Junglee Logo"
                  className="w-full h-full object-contain rounded-full transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl lg:text-3xl tracking-[0.16em] font-extrabold text-white block leading-none transition-colors duration-300 group-hover:text-sand">
                  JUNGLÉE
                </span>
                <span className="text-[10px] sm:text-xs font-mono tracking-[0.32em] uppercase text-primary-sage font-bold block mt-1.5 leading-none">
                  Cafe Mystique
                </span>
              </div>
            </div>

            <p className="text-ivory/60 text-xs sm:text-sm font-sans leading-relaxed">
              An Awwwards-tier sensory dining sanctuary based in Kolkata, merging magnificent botanical landscaping, full-spectrum biophilic architecture, and theatrical vegetarian gastronomy.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-sand hover:text-white transition-all cursor-pointer">
                <Instagram size={14} />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-sand hover:text-white transition-all cursor-pointer">
                <Facebook size={14} />
              </a>
            </div>
          </div>

          {/* Quick Navigation column */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-xs font-mono font-bold tracking-widest text-primary-sage uppercase">
              RESOURCES
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm font-sans text-ivory/60">
              <li>
                <a href="#oasis" className="hover:text-sand transition-colors block">The Oasis</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-sand transition-colors block">Signature Menu</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-sand transition-colors block">Botanical Gallery</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-sand transition-colors block">Guest Reviews</a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xs font-mono font-bold tracking-widest text-primary-sage uppercase">
              VISIT US
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm font-sans text-ivory/70">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="text-sand shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Sector V, Salt Lake, Kolkata, West Bengal 700091
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-sand shrink-0" />
                <span>+91 98300 12345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-sand shrink-0" />
                <span>hello@junglemystique.com</span>
              </li>
            </ul>
          </div>

          {/* Timing/Schedule Columns */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xs font-mono font-bold tracking-widest text-primary-sage uppercase">
              TIMINGS
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm font-sans text-ivory/70">
              <li className="flex items-start space-x-3">
                <Clock size={16} className="text-sand shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white leading-none">Tue - Sun</p>
                  <p className="text-ivory/50 mt-1.5 font-mono text-[11px] tracking-wide">11:00 AM - 11:00 PM</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={16} className="text-wood/50 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white/40 leading-none">Monday</p>
                  <p className="text-white/30 mt-1.5 font-mono text-[11px] tracking-wide">CLOSED FOR BOTANICAL CARE</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar copyrights */}
        <div className="pt-12 flex flex-col sm:flex-row items-center justify-between space-y-6 sm:space-y-0 text-center sm:text-left select-none">
          <p className="text-[11px] font-mono text-ivory/40 tracking-wider">
            &copy; {currentYear} JUNGLÉE CAFE MYSTIQUE. ALL RIGHTS RESERVED.
          </p>

          {/* Scroll to Top button */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center space-x-2 text-[10px] font-mono tracking-widest text-sand hover:text-white transition-colors uppercase font-bold cursor-pointer"
          >
            <span>Back to canopy</span>
            <ArrowUp size={14} className="animate-bounce" />
          </button>
        </div>

      </div>
    </footer>
  );
};
