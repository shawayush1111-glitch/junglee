import React, { useState } from "react";
import { Calendar, Users, Clock, Mail, User, Sparkles, CheckCircle, PenTool } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { playSuccessChime } from "../utils/audio";

export const ReservationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    timeSlot: "7:00 PM - Sunset Dinner",
    guests: "2 Guests (Intimate Arc)",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketCode, setTicketCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date) return;

    // Play beautiful pentatonic success sound
    playSuccessChime();

    // Generate a beautiful, high-end, realistic passcode
    const randomHex = Math.floor(100000 + Math.random() * 900000).toString(16).toUpperCase();
    setTicketCode(`JGL-MYS-${randomHex}`);
    setSubmitted(true);
  };

  return (
    <section id="reservation" className="py-24 bg-ivory-dark/20 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary-sage/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/2 left-0 w-80 h-80 bg-caramel/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-primary-sage uppercase block">
            Table Reservations
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-wood font-medium tracking-tight">
            Secure Your <span className="text-caramel italic">Botanical Capsule</span>
          </h2>
          <p className="text-wood/75 text-sm font-sans">
            Capsules are held for up to 15 minutes. Selected zones feature absolute biophilic privacy, pristine organic safety, and bespoke acoustic isolation.
          </p>
        </div>

        {/* Dynamic Booking Card Wrapper */}
        <div className="rounded-2xl glass-panel shadow-2xl overflow-hidden border border-sage-light/35 glow-ambient">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="p-8 sm:p-12 space-y-8"
              >
                {/* 2-Column Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono tracking-widest text-wood font-bold uppercase block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 text-primary-sage" size={16} />
                      <input
                        type="text"
                        required
                        placeholder="Aarav Mukherjee"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-primary-sage/20 bg-white/70 text-wood text-sm font-sans focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono tracking-widest text-wood font-bold uppercase block">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 text-primary-sage" size={16} />
                      <input
                        type="email"
                        required
                        placeholder="aarav@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-primary-sage/20 bg-white/70 text-wood text-sm font-sans focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all"
                      />
                    </div>
                  </div>

                  {/* Date field */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono tracking-widest text-wood font-bold uppercase block">
                      Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 text-primary-sage" size={16} />
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-primary-sage/20 bg-white/70 text-wood text-sm font-sans focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all"
                      />
                    </div>
                  </div>

                  {/* Time slot block */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono tracking-widest text-wood font-bold uppercase block">
                      Time Slot
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 text-primary-sage" size={16} />
                      <select
                        value={formData.timeSlot}
                        onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-primary-sage/20 bg-white/70 text-wood text-xs sm:text-sm font-sans focus:outline-none focus:border-caramel transition-all"
                      >
                        <option>12:00 PM - Lunch</option>
                        <option>2:30 PM - High Tea</option>
                        <option>7:00 PM - Sunset Dinner</option>
                        <option>9:30 PM - Late Canopy</option>
                      </select>
                    </div>
                  </div>

                  {/* Guest capacities dropdown */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono tracking-widest text-wood font-bold uppercase block">
                      Group Size & Zone
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 text-primary-sage" size={16} />
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-primary-sage/20 bg-white/70 text-wood text-xs sm:text-sm font-sans focus:outline-none focus:border-caramel transition-all"
                      >
                        <option>2 Guests (Intimate Arc)</option>
                        <option>4 Guests (Greenhouse Suite)</option>
                        <option>6 Guests (Orchid Dome)</option>
                        <option>8+ Guests (Celebration Hall)</option>
                      </select>
                    </div>
                  </div>

                  {/* Dietary notes */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono tracking-widest text-wood font-bold uppercase block">
                      Dietary Notes
                    </label>
                    <div className="relative">
                      <PenTool className="absolute left-3 top-3 text-primary-sage" size={16} />
                      <input
                        type="text"
                        placeholder="Jain prep, no garlic, nuts allergy..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-primary-sage/20 bg-white/70 text-wood text-sm font-sans focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Submit action button */}
                <div className="pt-4 text-center">
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="px-10 py-4 w-full sm:w-auto rounded-full bg-primary-sage hover:bg-caramel text-white text-xs font-mono tracking-widest uppercase font-bold shadow-lg transition-colors cursor-pointer"
                  >
                    Request Private Capsule
                  </motion.button>
                  <p className="text-[10px] font-mono tracking-widest text-wood/40 uppercase mt-4">
                    NO BOOKING FEE REQUIRED • CONVERSION RATE GUARANTEED
                  </p>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 sm:p-12 text-center space-y-8 bg-ivory"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner border border-emerald-200">
                  <CheckCircle size={36} />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-primary-sage uppercase font-bold block">
                    SANCTUARY SECURED
                  </span>
                  <h3 className="font-serif text-3xl text-wood font-medium">
                    Capsule Request Pending
                  </h3>
                  <p className="text-sm font-sans text-wood/70 max-w-md mx-auto">
                    We have received your biophilic capsule reservation request, {formData.name}. Our hospitality concierges are reviewing the botanical seating slots to ensure maximum acoustic privacy.
                  </p>
                </div>

                {/* Digital Ticket Pass block */}
                <div className="max-w-md mx-auto p-6 rounded-xl border border-dashed border-primary-sage/35 bg-ivory-dark/30 space-y-4">
                  <div className="flex justify-between items-center text-xs font-mono text-wood/65 pb-2 border-b border-wood/10">
                    <span>GUEST:</span>
                    <span className="font-bold text-wood">{formData.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-wood/65 pb-2 border-b border-wood/10">
                    <span>DATE:</span>
                    <span className="font-bold text-wood">{formData.date}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-wood/65 pb-2 border-b border-wood/10">
                    <span>TIME SLOT:</span>
                    <span className="font-bold text-wood">{formData.timeSlot}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono text-wood/65 pb-2 border-b border-wood/10">
                    <span>ZONE DIMENSION:</span>
                    <span className="font-bold text-wood">{formData.guests}</span>
                  </div>
                  {formData.notes && (
                    <div className="flex justify-between items-center text-xs font-mono text-wood/65 pb-2 border-b border-wood/10">
                      <span>SPECIAL NOTES:</span>
                      <span className="font-bold text-wood italic">"{formData.notes}"</span>
                    </div>
                  )}
                  <div className="pt-2">
                    <span className="text-[10px] font-mono tracking-widest text-wood/40 block mb-1">
                      CONFIRMATION CODE
                    </span>
                    <span className="text-base font-mono font-bold text-caramel tracking-wider bg-white px-4 py-1.5 rounded-lg border border-primary-sage/10 inline-block shadow-inner select-all">
                      {ticketCode}
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-4">
                  <p className="text-[11px] text-wood/50 font-sans">
                    A digital confirmation ticket with directional layouts has been transmitted to <span className="font-bold text-wood">{formData.email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        date: "",
                        timeSlot: "7:00 PM - Sunset Dinner",
                        guests: "2 Guests (Intimate Arc)",
                        notes: "",
                      });
                    }}
                    className="px-6 py-2.5 rounded-full border border-primary-sage text-[10px] font-mono font-bold uppercase tracking-widest text-primary-sage hover:bg-primary-sage hover:text-white transition-colors cursor-pointer"
                  >
                    Make Another Booking
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
