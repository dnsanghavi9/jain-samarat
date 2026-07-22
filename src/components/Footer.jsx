import React from 'react';
import { ShieldCheck, MapPin, Clock, Phone, Mail, Heart, Crown } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1e0407] text-white border-t border-[#d4af37]/30 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#d4af37]/20">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4af37] to-[#8b6508] p-0.5 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-[#3b060d] flex items-center justify-center text-[#d4af37] font-bold text-lg font-serif">
                  JS
                </div>
              </div>
              <h3 className="text-xl font-serif font-extrabold text-[#d4af37]">JAIN SAMRAT</h3>
            </div>

            <p className="text-xs text-amber-100/70 leading-relaxed">
              Established in 1985, Jain Samrat is renowned for authentic 100% Pure Jain sweets, freshly roasted namkeen, and traditional royal thalis prepared strictly with pure ghee and zero root vegetables.
            </p>

            <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs px-3 py-1.5 rounded-full font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              100% Certified Pure Jain
            </div>
          </div>

          {/* Col 2: Delicacy Categories */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-2">
              <Crown className="w-4 h-4" /> Signature Titles
            </h4>
            <ul className="space-y-2 text-xs text-amber-100/80">
              <li><a href="#menu-section" className="hover:text-[#d4af37] transition-colors">Royal Sweets & Silver Mithai</a></li>
              <li><a href="#menu-section" className="hover:text-[#d4af37] transition-colors">Savory Ratlami Namkeen & Farsan</a></li>
              <li><a href="#menu-section" className="hover:text-[#d4af37] transition-colors">Pure Jain Royal Shahi Thali</a></li>
              <li><a href="#menu-section" className="hover:text-[#d4af37] transition-colors">Diwali & Wedding Gift Hampers</a></li>
              <li><a href="#menu-section" className="hover:text-[#d4af37] transition-colors">Live Pani Puri & Street Chaat</a></li>
            </ul>
          </div>

          {/* Col 3: Timings & Store Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4" /> Store Hours
            </h4>
            <div className="space-y-2 text-xs text-amber-100/80">
              <p className="flex justify-between border-b border-stone-800 pb-1">
                <span>Monday – Sunday:</span>
                <span className="font-bold text-amber-300">9:00 AM – 10:30 PM</span>
              </p>
              <p className="flex justify-between border-b border-stone-800 pb-1">
                <span>Jain Thali Hours:</span>
                <span className="font-bold text-amber-300">11:30 AM – 3:30 PM</span>
              </p>
              <p className="flex justify-between">
                <span>Dinner Hours:</span>
                <span className="font-bold text-amber-300">7:00 PM – 10:30 PM</span>
              </p>
            </div>
          </div>

          {/* Col 4: Contact & Address */}
          <div className="space-y-3">
            <h4 className="text-sm font-serif font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Contact Us
            </h4>
            <div className="space-y-2 text-xs text-amber-100/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Samrat Imperial Bhavan, Royal Market Road, City Center</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>+91 98765 43210 / +91 98765 43211</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span>orders@jainsamrat.com</span>
              </p>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-amber-200/50 gap-4">
          <p>© {new Date().getFullYear()} Jain Samrat Sweets & Pure Jain Delicacies. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Handcrafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Pure Jain Food Lovers
          </p>
        </div>

      </div>
    </footer>
  );
}
