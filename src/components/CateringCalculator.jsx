import React, { useState } from 'react';
import { Users, Crown, Sparkles, Send, PhoneCall } from 'lucide-react';

export default function CateringCalculator() {
  const [guests, setGuests] = useState(100);
  const [eventType, setEventType] = useState('Wedding / Reception');
  const [thaliType, setThaliType] = useState('Samrat Shahi Thali');
  const [includeSweets, setIncludeSweets] = useState(true);
  const [includeChaat, setIncludeChaat] = useState(true);

  // Price calculations
  const baseThaliPrice = thaliType === 'Maharaja Feast' ? 350 : 280;
  const sweetAddOn = includeSweets ? 60 : 0;
  const chaatAddOn = includeChaat ? 50 : 0;
  
  const perGuestCost = baseThaliPrice + sweetAddOn + chaatAddOn;
  const estimatedTotal = perGuestCost * guests;

  return (
    <section className="py-16 bg-gradient-to-b from-[#25050a] via-[#3b060d] to-[#1e0407] text-white border-t border-b border-[#d4af37]/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Description */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#d4af37]/20 border border-[#d4af37]/40 px-3.5 py-1 rounded-full text-xs font-bold text-[#d4af37]">
              <Crown className="w-4 h-4 text-[#d4af37]" />
              <span>Royal Jain Catering Services</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-white leading-tight">
              Plan Your Royal Feast & Bulk Catering
            </h2>

            <p className="text-amber-100/80 text-sm leading-relaxed font-light">
              Hosting a Jain wedding, corporate gala, or festival gathering? We provide complete end-to-end 100% Pure Jain live catering with specialized chefs, silver/copper service, and traditional live counters.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 bg-[#1e0407]/60 border border-[#d4af37]/20 p-3 rounded-xl">
                <Sparkles className="w-5 h-5 text-[#d4af37] shrink-0" />
                <div className="text-left text-xs">
                  <p className="font-bold text-white">Live Sweets & Chaat Counters</p>
                  <p className="text-amber-200/60">Fresh hot Jalebis, Malpua & Pani Puri</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#1e0407]/60 border border-[#d4af37]/20 p-3 rounded-xl">
                <PhoneCall className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="text-left text-xs">
                  <p className="font-bold text-white">Dedicated Catering Manager</p>
                  <p className="text-amber-200/60">Call directly at +91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Estimator Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#1e0407]/90 border-2 border-[#d4af37]/40 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-md space-y-6">
              
              <div className="flex items-center justify-between border-b border-[#d4af37]/30 pb-4">
                <h3 className="text-lg font-serif font-bold text-[#d4af37] flex items-center gap-2">
                  <Users className="w-5 h-5" /> Catering Price Estimator
                </h3>
                <span className="text-xs bg-[#4a0e17] text-amber-300 px-3 py-1 rounded-full font-bold">
                  Instant Estimate
                </span>
              </div>

              {/* Guest Count Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-amber-200">
                  <span>Number of Guests:</span>
                  <span className="text-[#d4af37] font-serif text-lg">{guests} Guests</span>
                </div>
                <input
                  type="range"
                  min="25"
                  max="1000"
                  step="25"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full accent-[#d4af37] bg-[#25050a] h-2 rounded-lg cursor-pointer"
                />
              </div>

              {/* Event Type & Menu Choice */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-amber-200 block mb-1.5">Event Type</label>
                  <select 
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full bg-[#25050a] border border-[#d4af37]/40 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option>Wedding / Reception</option>
                    <option>Paryushan / Jain Religious Fest</option>
                    <option>Birthday / Family Celebration</option>
                    <option>Corporate Dinner</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-amber-200 block mb-1.5">Royal Thali Package</label>
                  <select 
                    value={thaliType}
                    onChange={(e) => setThaliType(e.target.value)}
                    className="w-full bg-[#25050a] border border-[#d4af37]/40 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="Samrat Shahi Thali">Samrat Shahi Thali (₹280/plate)</option>
                    <option value="Maharaja Feast">Maharaja Deluxe Feast (₹350/plate)</option>
                  </select>
                </div>
              </div>

              {/* Add-ons Checkboxes */}
              <div className="flex flex-wrap gap-4 text-xs font-semibold pt-1">
                <label className="flex items-center gap-2 cursor-pointer bg-[#25050a] border border-[#d4af37]/30 px-3 py-2 rounded-xl">
                  <input
                    type="checkbox"
                    checked={includeSweets}
                    onChange={(e) => setIncludeSweets(e.target.checked)}
                    className="accent-[#d4af37]"
                  />
                  <span>Live Sweet Counter (+₹60/plate)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer bg-[#25050a] border border-[#d4af37]/30 px-3 py-2 rounded-xl">
                  <input
                    type="checkbox"
                    checked={includeChaat}
                    onChange={(e) => setIncludeChaat(e.target.checked)}
                    className="accent-[#d4af37]"
                  />
                  <span>Live Chaat Counter (+₹50/plate)</span>
                </label>
              </div>

              {/* Estimation Display Box */}
              <div className="bg-[#25050a] border border-[#d4af37]/50 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-amber-200/70 block">Estimated Cost per Plate</span>
                  <span className="text-lg font-serif font-extrabold text-[#d4af37]">₹{perGuestCost} / guest</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-amber-200/70 block">Estimated Total ({guests} Guests)</span>
                  <span className="text-2xl font-serif font-extrabold text-amber-300">₹{estimatedTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button 
                onClick={() => alert(`Catering Inquiry sent for ${guests} guests (${eventType})! Our Catering Manager will contact you shortly.`)}
                className="btn-gold w-full justify-center py-3 text-sm rounded-xl font-bold uppercase tracking-wider shadow-xl"
              >
                <Send className="w-4 h-4" />
                <span>Submit Catering Inquiry</span>
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
