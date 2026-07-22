import React from 'react';
import { Star, Plus, ShieldCheck, Eye } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onOpenLightbox }) {
  return (
    <div className="lux-card bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-[#d4af37] flex flex-col justify-between group">
      <div>
        {/* Product Image Container */}
        <div 
          className="relative h-56 overflow-hidden cursor-pointer bg-[#25050a]"
          onClick={() => onOpenLightbox(product.image, `${product.title} - ${product.titleHindi}`)}
        >
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
            {product.isPureJain && (
              <span className="badge-jain">
                <ShieldCheck className="w-3.5 h-3.5" />
                Pure Jain
              </span>
            )}
            {product.isBestseller && (
              <span className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-md uppercase tracking-wider">
                ★ Bestseller
              </span>
            )}
          </div>

          {/* Quick View Button */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onOpenLightbox(product.image, `${product.title} (${product.titleHindi})`);
            }}
            className="absolute bottom-3 right-3 bg-[#25050a]/80 text-[#d4af37] hover:text-white p-2 rounded-full backdrop-blur-md transition-all transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
            title="View Full Resolution Image"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Product Content Details */}
        <div className="p-5">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-bold text-[#4a0e17] bg-amber-100 px-2 py-0.5 rounded">
              {product.titleHindi}
            </span>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-stone-400 font-normal">({product.reviews})</span>
            </div>
          </div>

          <h3 className="text-lg font-serif font-bold text-[#25050a] group-hover:text-[#4a0e17] transition-colors leading-snug">
            {product.title}
          </h3>

          <p className="text-xs text-stone-600 mt-2 font-normal line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* Footer Price & Add Button */}
      <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-stone-100">
        <div>
          <span className="text-xs text-stone-400 block font-medium">Price ({product.weight})</span>
          <span className="text-xl font-serif font-extrabold text-[#25050a]">
            ₹{product.price}
          </span>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          className="btn-maroon text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4 text-[#d4af37]" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
