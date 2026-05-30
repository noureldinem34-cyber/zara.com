import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { products } from '../data';

export default function ProductGrid() {
  return (
    <section className="py-24 px-4 md:px-8 max-w-[1600px] mx-auto bg-white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-serif tracking-tight mb-4 text-black">New Arrivals</h2>
          <p className="text-gray-500 max-w-lg font-light">Explore the latest additions to our collection. Designed with purpose, crafted with precision.</p>
        </div>
        <Link to="/" className="text-sm font-medium tracking-widest uppercase border-b border-black pb-1 mt-6 md:mt-0 hover:text-gray-600 hover:border-gray-600 transition-colors">
          View All Products
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-16">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="group block relative"
          >
            <Link to={`/product/${product.id}`} className="block relative aspect-[2/3] mb-6 bg-[#f7f7f7] overflow-hidden cursor-pointer">
              {product.isNewArrival && (
                 <span className="absolute top-4 left-4 z-20 text-black text-[10px] uppercase tracking-[0.2em] font-medium">New In</span>
              )}
              <motion.img 
                src={product.images[0]} 
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-cover origin-center"
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              {product.images[1] && (
                <img 
                  src={product.images[1]} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out z-20">
                 <button className="w-full bg-white/90 backdrop-blur-sm text-black py-3 text-xs tracking-widest font-medium uppercase hover:bg-black hover:text-white transition-colors duration-300">
                    Quick Add
                 </button>
              </div>
            </Link>
            
            <div className="flex flex-col items-start px-1">
               <h3 className="text-[13px] font-medium tracking-wide mb-1.5 text-gray-900 group-hover:text-gray-600 transition-colors">{product.name}</h3>
               <p className="text-[13px] text-gray-500 font-light mb-4">${product.price.toFixed(2)}</p>
               
               <div className="flex gap-2">
                 {product.colors.map((color) => (
                    <span 
                      key={color} 
                      className="w-3.5 h-3.5 rounded-full border border-gray-200/50 hover:scale-110 transition-transform cursor-pointer relative after:absolute after:inset-[-3px] after:rounded-full after:border after:border-transparent hover:after:border-gray-300" 
                      style={{ backgroundColor: color }} 
                    />
                 ))}
               </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
