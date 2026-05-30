import React from 'react';
import HeroSection from '../components/HeroSection';
import ProductGrid from '../components/ProductGrid';
import Marquee from '../components/Marquee';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <Marquee />
      <ProductGrid />
      
      {/* Editorial Section */}
      <section className="py-24 px-4 md:px-8 max-w-[1600px] mx-auto">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="relative aspect-[4/5] bg-gray-100 overflow-hidden group"
            >
               <img 
                 src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1600" 
                 alt="Editorial Left" 
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 group-hover:from-black/70 transition-colors duration-700" />
               <div className="absolute bottom-12 left-12 text-white overflow-hidden">
                  <motion.h3 
                    initial={{ y: 20, opacity: 0 }} 
                    whileInView={{ y: 0, opacity: 1 }} 
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-4xl md:text-5xl font-serif tracking-tighter mb-4"
                  >
                    THE EDIT
                  </motion.h3>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }} 
                    whileInView={{ y: 0, opacity: 1 }} 
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <Link to="/" className="text-xs tracking-[0.2em] uppercase border-b border-white pb-1 font-medium hover:text-gray-300 hover:border-gray-300 transition-colors inline-block mt-2">Read Magazine</Link>
                  </motion.div>
               </div>
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="relative aspect-[4/5] bg-gray-100 overflow-hidden group"
            >
               <img 
                 src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1600" 
                 alt="Editorial Right" 
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 group-hover:from-black/70 transition-colors duration-700" />
               <div className="absolute bottom-12 left-12 text-white overflow-hidden">
                  <motion.h3 
                    initial={{ y: 20, opacity: 0 }} 
                    whileInView={{ y: 0, opacity: 1 }} 
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-4xl md:text-5xl font-serif tracking-tighter mb-4"
                  >
                    RUNWAY INSIGHTS
                  </motion.h3>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }} 
                    whileInView={{ y: 0, opacity: 1 }} 
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <Link to="/" className="text-xs tracking-[0.2em] uppercase border-b border-white pb-1 font-medium hover:text-gray-300 hover:border-gray-300 transition-colors inline-block mt-2">Explore Trends</Link>
                  </motion.div>
               </div>
            </motion.div>
         </div>
      </section>

      {/* Shop By Category / Collections */}
      <section className="py-24 bg-[#FAFAFA]">
         <div className="max-w-[1600px] mx-auto px-4 md:px-8">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-5xl font-serif tracking-tight mb-4 text-black">Collections</h2>
               <p className="text-gray-500 font-light max-w-xl mx-auto">Curated selections for the modern wardrobe. Find your signature look.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {['Minimalist', 'Evening Edit', 'Everyday Essentials'].map((collection, index) => (
                 <Link key={index} to="/" className="group block">
                   <div className="relative aspect-square overflow-hidden bg-gray-100 mb-6">
                      <img 
                         src={
                           index === 0 ? "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1000" :
                           index === 1 ? "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?auto=format&fit=crop&q=80&w=1000" :
                           "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000"
                         } 
                         alt={collection} 
                         className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                      />
                   </div>
                   <div className="text-center text-black group-hover:text-gray-500 transition-colors">
                     <h3 className="text-lg font-serif tracking-wide mb-2">{collection}</h3>
                     <span className="text-xs uppercase tracking-[0.2em] font-medium border-b border-black pb-0.5 group-hover:border-gray-500 transition-colors inline-block">Discover</span>
                   </div>
                 </Link>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
