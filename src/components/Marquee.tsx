import { motion } from 'motion/react';

export default function Marquee() {
  const text = "COMPLIMENTARY GLOBAL SHIPPING ON ORDERS OVER $200 • ZARA STUDIO COLLECTION FW30 • SUSTAINABLY CRAFTED GARMENTS • ";
  // Duplicate text to allow seamless loop
  const repeatedText = Array(4).fill(text).join("");

  return (
    <div className="w-full overflow-hidden bg-black text-white py-3 border-y border-white/10 flex whitespace-nowrap items-center select-none">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          ease: "linear",
          duration: 30,
          repeat: Infinity,
        }}
        className="flex whitespace-nowrap text-xs tracking-[0.25em] font-medium uppercase"
      >
        <span className="pr-4">{repeatedText}</span>
      </motion.div>
    </div>
  );
}
