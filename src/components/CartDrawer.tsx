import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2 } from 'lucide-react';
import { useCart } from '../CartContext';

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, cartTotal } = useCart();

  // Prevent background scrolling when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-md"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-[-20px_0_40px_rgba(0,0,0,0.15)] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl tracking-wide font-medium">SHOPPING BAG ({cartItems.length})</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-gray-900" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                  <p className="tracking-wide">YOUR SHOPPING BAG IS EMPTY.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="text-black border-b border-black pb-1 uppercase text-sm tracking-widest font-medium"
                  >
                    Discover the New Collection
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.cartItemId} className="flex gap-4">
                    <div className="w-24 h-32 flex-shrink-0 bg-gray-100 overflow-hidden">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-sm font-medium leading-tight">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.cartItemId)}>
                            <Trash2 className="w-4 h-4 text-gray-400 hover:text-black transition-colors" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 capitalize">{item.selectedColor} | {item.selectedSize}</p>
                      </div>
                      <div className="text-sm font-medium">
                        ${item.price.toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-gray-100 p-6 space-y-4 bg-gray-50/50">
                <div className="flex justify-between text-sm font-medium">
                  <span className="tracking-wide uppercase">Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-gray-500">Shipping, taxes, and discount codes calculated at checkout.</p>
                <button className="w-full bg-black text-white py-4 mt-2 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gray-800 transition-all duration-300 transform active:scale-[0.98] shadow-[0_0_0_1px_rgba(0,0,0,1)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
                  Continue To Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
