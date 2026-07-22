import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryGallery from './components/CategoryGallery';
import ProductCard from './components/ProductCard';
import ImageLightboxModal from './components/ImageLightboxModal';
import CartDrawer from './components/CartDrawer';
import CateringCalculator from './components/CateringCalculator';
import Footer from './components/Footer';
import { PRODUCTS, TESTIMONIALS } from './data/menuData';
import { Star, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Image Lightbox State
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    imageSrc: '',
    title: ''
  });

  const openLightbox = (imageSrc, title) => {
    setLightbox({
      isOpen: true,
      imageSrc,
      title
    });
  };

  const closeLightbox = () => {
    setLightbox({ isOpen: false, imageSrc: '', title: '' });
  };

  // Cart operations
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  // Filter products by category & search query
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.titleHindi.includes(searchQuery) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalCartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col font-sans">
      
      {/* Navigation Bar */}
      <Navbar
        cartCount={totalCartItemsCount}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero Banner Section */}
      <HeroSection
        onExplore={() => {
          const el = document.getElementById('menu-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenLightbox={openLightbox}
      />

      {/* Category Gallery According to Title */}
      <CategoryGallery
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onOpenLightbox={openLightbox}
      />

      {/* Main Menu Products Section */}
      <main id="menu-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#25050a] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#d4af37]" />
              {activeCategory === 'all'
                ? 'Our Complete Royal Menu'
                : `Delicacies for ${activeCategory.toUpperCase()}`}
            </h2>
            <p className="text-xs text-stone-500 mt-1 font-medium">
              Showing {filteredProducts.length} authentic 100% Pure Jain items
            </p>
          </div>

          {/* Search bar for Mobile */}
          <div className="sm:hidden">
            <input
              type="text"
              placeholder="Search sweets, namkeen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-stone-300 rounded-xl p-2.5 text-xs text-stone-800"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-3">
            <p className="text-lg font-serif font-bold text-[#25050a]">No delicacies found matching your search</p>
            <p className="text-xs text-stone-500">Try searching for Kaju Katli, Ratlami Sev, or Jain Thali.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="btn-gold text-xs px-5 py-2 rounded-full font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onOpenLightbox={openLightbox}
              />
            ))}
          </div>
        )}

      </main>

      {/* Catering Calculator Section */}
      <CateringCalculator />

      {/* Testimonials & Pure Jain Guarantee Section */}
      <section className="py-16 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#4a0e17] bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              User Satisfaction & Reviews
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-[#25050a] mt-3">
              Trusted By Thousands Of Pure Jain Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-[#FAF6F0] border border-[#d4af37]/30 p-6 rounded-2xl space-y-3 shadow-sm">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-700 font-serif italic leading-relaxed">
                  "{t.comment}"
                </p>
                <div className="pt-2 border-t border-stone-200 flex justify-between items-center text-xs">
                  <span className="font-bold text-[#25050a]">{t.name}</span>
                  <span className="text-stone-500 font-medium">{t.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Lightbox Modal */}
      <ImageLightboxModal
        isOpen={lightbox.isOpen}
        onClose={closeLightbox}
        imageSrc={lightbox.imageSrc}
        title={lightbox.title}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        clearCart={clearCart}
      />

    </div>
  );
}
