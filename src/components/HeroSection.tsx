import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const titleWords = "THE NEW MINIMALISM".split(" ");

  return (
    <div className="relative h-[100dvh] w-full bg-black overflow-hidden flex items-center justify-center">
      <motion.div 
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 1.15, filter: 'blur(10px)' }}
        animate={{ scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 2.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        >
          <source src="https://cdn.pixabay.com/video/2021/04/13/70918-536341147_large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>
      
      <div className="relative z-10 text-center px-4 md:px-0">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
           className="mb-4"
        >
          <h2 className="text-white/80 text-xs md:text-sm font-medium tracking-[0.4em] uppercase">Spring / Summer 2030</h2>
        </motion.div>
        
        <h1 className="text-white text-5xl md:text-8xl lg:text-9xl font-serif tracking-tighter mb-10 max-w-5xl mx-auto leading-none overflow-hidden flex flex-wrap justify-center gap-x-4 md:gap-x-6">
           {titleWords.map((word, i) => (
             <span key={i} className="overflow-hidden pb-2 inline-block">
               <motion.span
                 initial={{ y: "110%" }}
                 animate={{ y: 0 }}
                 transition={{ delay: 0.8 + (i * 0.2), duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                 className="inline-block"
               >
                 {word}
               </motion.span>
             </span>
           ))}
        </h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
             <Link to="/" className="group relative w-full sm:w-auto overflow-hidden bg-white text-black px-12 py-4 text-sm font-medium tracking-[0.2em] uppercase transition-colors">
               <span className="relative z-10 group-hover:text-white transition-colors duration-500">Shop Women</span>
               <div className="absolute inset-0 h-full w-full bg-black -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.25,0.46,0.45,0.94]" />
             </Link>
             <Link to="/" className="group relative w-full sm:w-auto overflow-hidden bg-transparent border border-white text-white px-12 py-4 text-sm font-medium tracking-[0.2em] uppercase transition-colors">
               <span className="relative z-10 group-hover:text-black transition-colors duration-500">Shop Men</span>
               <div className="absolute inset-0 h-full w-full bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.25,0.46,0.45,0.94]" />
             </Link>
        </motion.div>
      </div>

      <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 2.2, duration: 1 }}
         className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
      >
        <span className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-4">Explore</span>
        <div className="w-[1px] h-16 bg-white/20 overflow-hidden relative">
           <motion.div 
             animate={{ y: [-64, 64] }}
             transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
             className="w-full h-1/2 bg-white absolute top-0"
           />
        </div>
      </motion.div>
    </div>
  );
}
