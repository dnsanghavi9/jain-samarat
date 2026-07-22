import React from 'react';
import { CATEGORIES } from '../data/menuData';
import { Crown, Flame, Sparkles, Gift, HeartHandshake, Utensils, Eye } from 'lucide-react';

const iconMap = {
  Utensils: Utensils,
  Crown: Crown,
  Flame: Flame,
  Sparkles: Sparkles,
  Gift: Gift,
  HeartHandshake: HeartHandshake
};

export default function CategoryGallery({ activeCategory, setActiveCategory, onOpenLightbox }) {
  return (
    <section className="py-12 bg-[#FAF6F0] border-b border-[#d4af37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#4a0e17] bg-amber-100 border border-amber-300 px-3 py-1 rounded-full">
            Signature Categories & Titles
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#25050a] mt-3">
            Explore Delicacies According To Title
          </h2>
          <p className="text-sm text-stone-600 mt-2 font-normal">
            Select any category to view specialized dishes, or click the title cards to view full resolution royal images.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-10">
          {CATEGORIES.map((cat) => {
            const IconComponent = iconMap[cat.icon] || Utensils;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full font-medium text-xs sm:text-sm flex items-center gap-2 transition-all duration-300 shadow-sm ${
                  isActive
                    ? 'bg-[#4a0e17] text-[#d4af37] ring-2 ring-[#d4af37] shadow-lg font-bold scale-105'
                    : 'bg-white text-stone-700 hover:bg-amber-50 border border-stone-200 hover:border-[#d4af37]/50'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isActive ? 'text-[#d4af37]' : 'text-[#4a0e17]'}`} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Title & Image Display Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
            <div 
              key={cat.id}
              className={`lux-card group relative bg-white rounded-2xl p-3 cursor-pointer border-2 transition-all ${
                activeCategory === cat.id ? 'border-[#d4af37] shadow-xl ring-2 ring-[#d4af37]/30' : 'border-stone-200'
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {/* Category Image with Title Overlay */}
              <div className="relative h-44 rounded-xl overflow-hidden mb-3">
                <img 
                  src={cat.image} 
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#25050a] via-transparent to-transparent opacity-80" />

                {/* View Image Icon Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenLightbox(cat.image, `${cat.name} (${cat.titleHindi})`);
                  }}
                  className="absolute top-2 right-2 bg-[#25050a]/80 text-[#d4af37] hover:text-white p-2 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                  title="View enlarged image"
                >
                  <Eye className="w-4 h-4" />
                </button>

                <div className="absolute bottom-2 left-2 right-2">
                  <span className="text-[10px] font-bold text-amber-300 bg-[#4a0e17]/90 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {cat.titleHindi}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-sm font-serif font-bold text-[#25050a] group-hover:text-[#4a0e17] transition-colors leading-tight">
                {cat.name}
              </h3>
              <p className="text-[11px] text-stone-500 mt-1 font-medium flex items-center justify-between">
                <span>View items</span>
                <span className="text-[#d4af37] font-bold">→</span>
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
