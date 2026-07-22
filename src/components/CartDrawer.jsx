import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, updateQuantity, removeItem, clearCart }) {
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  const [jainNotes, setJainNotes] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 4000);
  };

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div 
        className="fixed right-0 top-0 bottom-0 max-w-md w-full bg-[#1e0407] border-l border-[#d4af37]/40 shadow-2xl flex flex-col justify-between text-white z-50 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#d4af37]/30 bg-[#25050a] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#4a0e17] border border-[#d4af37]/50 flex items-center justify-center text-[#d4af37]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-[#d4af37]">Your Royal Basket</h2>
              <p className="text-[11px] text-amber-200/70">{cart.length} unique delicacy items</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-full text-amber-200/70 hover:text-white hover:bg-[#4a0e17] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {isCheckoutSuccess ? (
            <div className="text-center py-12 space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-emerald-900/80 border-2 border-emerald-400 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-emerald-300">Order Placed Successfully!</h3>
              <p className="text-xs text-amber-100/80 max-w-xs mx-auto">
                Thank you for choosing Jain Samrat. Your 100% Pure Jain order is being prepared in pure ghee.
              </p>
              <button 
                onClick={() => {
                  setIsCheckoutSuccess(false);
                  onClose();
                }}
                className="btn-gold text-xs px-6 py-2.5 rounded-full font-bold mt-4"
              >
                Back to Store
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <ShoppingBag className="w-16 h-16 text-amber-500/30 mx-auto" />
              <p className="text-sm font-semibold text-amber-200/70">Your shopping basket is empty</p>
              <p className="text-xs text-amber-200/40">Explore our Royal Sweets, Namkeen, or Jain Thali to add items!</p>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div 
                  key={item.id}
                  className="bg-[#25050a] border border-[#d4af37]/25 p-3.5 rounded-2xl flex items-center justify-between gap-3 shadow-md"
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-14 h-14 object-cover rounded-xl border border-[#d4af37]/30"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-serif font-bold text-white truncate">{item.title}</h4>
                    <p className="text-[11px] text-amber-300 font-medium">₹{item.price} <span className="text-[10px] text-stone-400">({item.weight})</span></p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-[#1e0407] border border-[#d4af37]/40 rounded-lg overflow-hidden text-xs">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-[#4a0e17] font-bold text-amber-300"
                      >
                        -
                      </button>
                      <span className="px-2 font-bold text-white">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-[#4a0e17] font-bold text-amber-300"
                      >
                        +
                      </button>
                    </div>

                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-300 p-1.5"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Jain Special Instructions */}
              <div className="bg-[#25050a] border border-[#d4af37]/25 p-3.5 rounded-2xl space-y-2">
                <label className="text-xs font-bold text-[#d4af37] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Special Jain Instructions:
                </label>
                <textarea 
                  rows={2}
                  placeholder="e.g. Extra mild spice, eco-friendly gift wrap, or specific festival delivery date..."
                  value={jainNotes}
                  onChange={(e) => setJainNotes(e.target.value)}
                  className="w-full bg-[#1e0407] border border-[#d4af37]/30 rounded-xl p-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer Billing */}
        {!isCheckoutSuccess && cart.length > 0 && (
          <div className="p-5 bg-[#25050a] border-t border-[#d4af37]/30 space-y-3">
            <div className="space-y-1.5 text-xs text-amber-100/80">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span>{deliveryFee === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-serif font-extrabold text-[#d4af37] pt-2 border-t border-[#d4af37]/20">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="btn-gold w-full justify-center py-3 text-sm rounded-xl font-extrabold uppercase tracking-wider"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
