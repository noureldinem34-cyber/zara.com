import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { products } from '../data';
import { useCart } from '../CartContext';
import { Ruler, Sparkles, Truck, RefreshCcw } from 'lucide-react';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  if (!product) return <div className="min-h-screen flex items-center justify-center pt-24 pb-24">Product not found</div>;

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart(product, selectedSize, selectedColor);
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 px-4 md:px-8 max-w-[1600px] mx-auto">
       <div className="text-xs text-gray-500 uppercase tracking-widest mb-8 flex gap-2">
         <Link to="/" className="hover:text-black">Home</Link>
         <span>/</span>
         <Link to="/" className="hover:text-black">{product.category}</Link>
         <span>/</span>
         <span className="text-black">{product.name}</span>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Images Gallery */}
          <div className="md:col-span-8 flex flex-col md:grid md:grid-cols-2 gap-4">
             {product.images.map((img, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 40 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                 className={`w-full bg-[#f7f7f7] relative overflow-hidden group ${i === 0 ? 'md:col-span-2 aspect-[4/5]' : 'aspect-[3/4]'}`}
               >
                 <img src={img} alt={`${product.name} ${i}`} className="absolute inset-0 w-full h-full object-cover origin-center transition-transform duration-[2s] group-hover:scale-105" />
               </motion.div>
             ))}
          </div>

          {/* Product Details Sticky Column */}
          <div className="md:col-span-4">
             <div className="sticky top-32 space-y-8">
                <div>
                   <h1 className="text-3xl font-serif tracking-tight mb-4">{product.name}</h1>
                   <p className="text-lg font-medium">${product.price.toFixed(2)}</p>
                </div>

                <div className="prose prose-sm text-gray-600 font-light leading-relaxed">
                   <p>{product.description}</p>
                </div>

                <div className="space-y-4">
                   <p className="text-xs tracking-widest uppercase font-medium">Color</p>
                   <div className="flex gap-4">
                      {product.colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color ? 'border-black scale-110' : 'border-transparent hover:border-gray-300'}`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                   </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between items-center">
                     <p className="text-xs tracking-widest uppercase font-medium">Size</p>
                     <button className="text-xs text-gray-500 underline flex items-center gap-1 hover:text-black">
                        <Ruler className="w-3 h-3" /> Size Guide
                     </button>
                   </div>
                   <div className="grid grid-cols-4 gap-2">
                     {product.sizes.map((size) => (
                       <button
                         key={size}
                         onClick={() => setSelectedSize(size)}
                         className={`py-3 text-sm font-medium border transition-colors ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-200 hover:border-black text-gray-900'}`}
                       >
                         {size}
                       </button>
                     ))}
                   </div>
                   
                   {/* Fake AI Feature */}
                   <div className="bg-gray-50 p-4 border border-gray-100 flex items-start gap-3 mt-4">
                      <Sparkles className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs font-medium tracking-wide">AI Size Predictor</p>
                        <p className="text-xs text-gray-500 mt-1">Based on your past purchases of oversized coats, we recommend size <strong>M</strong>.</p>
                      </div>
                   </div>
                </div>

                 <button 
                  onClick={handleAddToCart}
                  className="w-full bg-black text-white py-4 mt-6 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gray-800 transition-all duration-300 transform active:scale-[0.98] shadow-[0_0_0_1px_rgba(0,0,0,1)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
                >
                  ADD TO BAG
                </button>

                <div className="pt-8 border-t border-gray-100 space-y-4">
                   <div className="flex items-center gap-4 text-sm text-gray-600">
                     <Truck className="w-5 h-5" />
                     <span>Free standard shipping on orders over $150.</span>
                   </div>
                   <div className="flex items-center gap-4 text-sm text-gray-600">
                     <RefreshCcw className="w-5 h-5" />
                     <span>Free returns within 30 days.</span>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}
