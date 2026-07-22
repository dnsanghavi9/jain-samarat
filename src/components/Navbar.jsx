import React from 'react';
import { ShoppingBag, Search, ShieldCheck, PhoneCall, Sparkles } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, searchQuery, setSearchQuery }) {
  return (
    <nav className="sticky top-0 z-50 bg-[#25050a]/95 backdrop-blur-md border-b border-[#d4af37]/30 text-white shadow-xl">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-[#4a0e17] via-[#b8860b] to-[#4a0e17] py-1.5 px-4 text-center text-xs font-semibold text-white tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
        <span>100% Pure Jain Preparation • Pure Desi Ghee • No Onion • No Garlic</span>
        <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#d4af37] to-[#8b6508] p-0.5 shadow-lg flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-[#3b060d] flex items-center justify-center text-[#d4af37] font-bold text-xl font-serif">
              JS
            </div>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-serif font-extrabold text-[#d4af37] tracking-wider leading-tight flex items-center gap-2">
              JAIN SAMRAT
            </h1>
            <p className="text-[10px] text-amber-200/80 tracking-widest uppercase font-medium">
              Royal Sweets & Pure Jain Delicacies
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
          <input
            type="text"
            placeholder="Search Kaju Katli, Ratlami Sev, Jain Thali..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1e0407] border border-[#d4af37]/40 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-amber-200/40 focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]"
          />
          <Search className="w-4 h-4 text-[#d4af37] absolute left-3.5 top-3" />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="hidden lg:flex items-center gap-1.5 text-xs bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 px-3 py-1.5 rounded-full font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Pure Jain Certified
          </span>

          <a 
            href="tel:+919876543210" 
            className="hidden sm:flex items-center gap-1.5 text-xs text-amber-200 hover:text-white transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#d4af37]" />
            <span className="font-semibold">+91 98765 43210</span>
          </a>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative bg-gradient-to-r from-[#d4af37] to-[#b8860b] text-[#1f0407] px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:brightness-110 transition-all shadow-lg active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="bg-[#4a0e17] text-amber-300 text-xs w-5 h-5 rounded-full flex items-center justify-center border border-amber-300 font-extrabold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
