import React from 'react';
import { HERO_BANNER } from '../data/menuData';
import { Crown, Sparkles, Award, ArrowRight, Eye } from 'lucide-react';

export default function HeroSection({ onExplore, onOpenLightbox }) {
  return (
    <section className="relative bg-gradient-to-b from-[#25050a] via-[#3b060d] to-[#4a0e17] text-white py-12 md:py-20 overflow-hidden border-b border-[#d4af37]/20">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-[#d4af37]/15 border border-[#d4af37]/40 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#d4af37]">
              <Crown className="w-4 h-4 text-[#d4af37]" />
              <span>{HERO_BANNER.tag}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-white leading-tight">
              Pure Jain Delicacies & <br />
              <span className="bg-gradient-to-r from-[#ffe49e] via-[#d4af37] to-[#f59e0b] bg-clip-text text-transparent">
                Royal Sweets Heritage
              </span>
            </h1>

            <p className="text-amber-100/80 text-base sm:text-lg max-w-2xl font-light">
              Experience the pinnacle of royal Indian mithai, crisp namkeens, and authentic 
              <strong className="text-amber-300 font-semibold"> 100% Pure Jain Royal Thali </strong> 
              crafted in pure desi ghee with no onion and no garlic.
            </p>

            {/* Badges list */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg mx-auto lg:mx-0">
              <div className="bg-[#1e0407]/80 border border-[#d4af37]/30 p-3 rounded-xl text-center">
                <Sparkles className="w-5 h-5 text-[#d4af37] mx-auto mb-1" />
                <p className="text-xs font-bold text-white">Pure Desi Ghee</p>
                <p className="text-[10px] text-amber-200/60">Traditional Artisans</p>
              </div>
              <div className="bg-[#1e0407]/80 border border-[#d4af37]/30 p-3 rounded-xl text-center">
                <Award className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                <p className="text-xs font-bold text-white">100% Pure Jain</p>
                <p className="text-[10px] text-amber-200/60">No Root Vegetables</p>
              </div>
              <div className="bg-[#1e0407]/80 border border-[#d4af37]/30 p-3 rounded-xl text-center">
                <Crown className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                <p className="text-xs font-bold text-white">Royal Hampers</p>
                <p className="text-[10px] text-amber-200/60">Festive Gifts</p>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button 
                onClick={onExplore}
                className="btn-gold text-base"
              >
                <span>Order Online Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button 
                onClick={() => onOpenLightbox(HERO_BANNER.image, HERO_BANNER.title)}
                className="btn-maroon text-base"
              >
                <Eye className="w-5 h-5 text-[#d4af37]" />
                <span>View Full Banner</span>
              </button>
            </div>
          </div>

          {/* Hero Banner Image Right */}
          <div className="lg:col-span-5 relative">
            <div className="relative group cursor-pointer" onClick={() => onOpenLightbox(HERO_BANNER.image, HERO_BANNER.title)}>
              {/* Outer Golden Glow Frame */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#d4af37] via-[#e67e22] to-[#d4af37] rounded-3xl blur opacity-40 group-hover:opacity-75 transition duration-500" />
              
              <div className="relative bg-[#1e0407] rounded-2xl overflow-hidden border border-[#d4af37]/50 shadow-2xl">
                <img 
                  src={HERO_BANNER.image} 
                  alt={HERO_BANNER.title}
                  className="w-full h-80 sm:h-96 object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Title */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1e0407] via-[#1e0407]/80 to-transparent p-5">
                  <div className="inline-block bg-[#d4af37] text-[#1f0407] text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
                    Featured Masterpiece
                  </div>
                  <h3 className="text-lg font-serif font-bold text-white leading-snug">
                    Royal Indian Sweets Assortment
                  </h3>
                  <p className="text-xs text-amber-200/80 flex items-center gap-1 mt-1">
                    <Eye className="w-3.5 h-3.5 text-[#d4af37]" /> Click image to enlarge full resolution
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
