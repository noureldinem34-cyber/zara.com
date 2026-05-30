import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Menu, User, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuCategories = ['WOMEN', 'MEN', 'KIDS', 'BEAUTY', 'SHOES', 'BAGS'];

  return (
    <>
      <nav className={`fixed top-0 w-full z-30 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-xl border-b border-gray-100 py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Left: Menu & Search */}
          <div className="flex items-center gap-6 md:w-1/3">
            <button onClick={() => setIsMenuOpen(true)} className="flex items-center gap-2 group">
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-black' : 'text-white'} group-hover:opacity-70 transition-opacity`} />
            </button>
            <button className="hidden md:flex items-center gap-2 text-sm font-medium tracking-wide group">
              <Search className={`w-5 h-5 ${isScrolled ? 'text-black' : 'text-white'} group-hover:opacity-70 transition-opacity`} />
              <span className={`border-b border-transparent group-hover:border-current pb-0.5 ${isScrolled ? 'text-black' : 'text-white'}`}>SEARCH</span>
            </button>
          </div>

          {/* Center: Logo */}
          <div className="md:w-1/3 flex justify-center">
            <Link to="/" className={`text-4xl md:text-5xl font-serif tracking-tighter transition-colors duration-500 ${isScrolled ? 'text-black' : 'text-white'}`}>
              ZARA
            </Link>
          </div>

          {/* Right: Account & Cart */}
          <div className="flex items-center justify-end gap-6 md:w-1/3">
            <button className={`hidden md:block ${isScrolled ? 'text-black' : 'text-white'} hover:opacity-70 transition-opacity`}>
              <span className="text-sm font-medium tracking-wide">LOG IN</span>
            </button>
            <button className={`${isScrolled ? 'text-black' : 'text-white'} md:hidden hover:opacity-70 transition-opacity`}>
              <User className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative group flex items-center gap-2"
            >
              <span className={`text-sm font-medium tracking-wide hidden md:block ${isScrolled ? 'text-black' : 'text-white'} group-hover:opacity-70 transition-opacity`}>BAG</span>
              <ShoppingBag className={`w-5 h-5 ${isScrolled ? 'text-black' : 'text-white'} group-hover:opacity-70 transition-opacity`} />
              {cartItems.length > 0 && (
                <span className={`absolute -top-1 -right-2 text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-medium ${isScrolled ? 'bg-black text-white' : 'bg-white text-black'}`}>
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mega Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
               <div className="p-6 flex justify-end pb-0">
                 <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-5 h-5 text-gray-900" />
                 </button>
               </div>
               <div className="flex-1 overflow-y-auto px-10 py-8">
                  <div className="flex flex-col space-y-6">
                    {menuCategories.map((cat, i) => (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        key={cat}
                      >
                         <Link 
                            to="/" 
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl font-light tracking-wide text-gray-900 hover:text-gray-500 transition-colors uppercase block"
                          >
                           {cat}
                         </Link>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="mt-16 space-y-4">
                     <p className="text-sm font-medium tracking-widest text-gray-400 mb-6">AI SHOPPING ASSISTANT</p>
                     {['AI Personal Stylist', 'Outfit Generator', 'Visual Search'].map(item => (
                       <Link key={item} to="/" className="block text-sm text-gray-600 hover:text-black hover:underline transition-all">
                         {item}
                       </Link>
                     ))}
                  </div>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
