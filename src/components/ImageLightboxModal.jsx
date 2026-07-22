import React from 'react';
import { X, ZoomIn, ShieldCheck } from 'lucide-react';

export default function ImageLightboxModal({ isOpen, onClose, imageSrc, title }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay animate-fade-in p-4" onClick={onClose}>
      <div 
        className="relative bg-[#1e0407] border-2 border-[#d4af37]/60 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#d4af37]/30 bg-[#25050a]">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                100% Pure Jain High Resolution Display
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-[#d4af37] mt-1">
              {title || "Jain Samrat Royal Display"}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-[#4a0e17] text-white hover:text-[#d4af37] flex items-center justify-center border border-[#d4af37]/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Preview Box */}
        <div className="relative bg-[#0f0204] p-4 flex items-center justify-center min-h-[300px] max-h-[70vh] overflow-auto">
          <img
            src={imageSrc}
            alt={title}
            className="max-h-[65vh] w-auto object-contain rounded-xl shadow-2xl border border-[#d4af37]/30"
          />
        </div>

        {/* Footer Note */}
        <div className="p-4 bg-[#25050a] border-t border-[#d4af37]/30 flex flex-wrap items-center justify-between text-xs text-amber-200/80 gap-2">
          <span className="flex items-center gap-1.5">
            <ZoomIn className="w-4 h-4 text-[#d4af37]" /> High quality authentic preparation view
          </span>
          <button 
            onClick={onClose}
            className="btn-gold text-xs px-5 py-2 rounded-full font-bold"
          >
            Close Lightbox
          </button>
        </div>
      </div>
    </div>
  );
}
