import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 mb-24">
        
        <div className="md:col-span-1">
           <h2 className="text-4xl font-serif tracking-tighter mb-8">ZARA</h2>
           <p className="text-gray-400 text-sm leading-relaxed mb-6">
             Elevating everyday wear through modern minimalism, premium materials, and algorithmic styling.
           </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-widest uppercase mb-6 text-gray-500">Shop</h3>
          <ul className="space-y-4">
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">Women</Link></li>
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">Men</Link></li>
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">Kids</Link></li>
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">Shoes & Bags</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-widest uppercase mb-6 text-gray-500">Help</h3>
          <ul className="space-y-4">
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">My Account</Link></li>
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">Track Order</Link></li>
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">Returns & Exchanges</Link></li>
            <li><Link to="/" className="text-sm hover:text-gray-400 transition-colors">Customer Service</Link></li>
          </ul>
        </div>

        <div>
           <h3 className="text-xs font-semibold tracking-widest uppercase mb-6 text-gray-500">Newsletter</h3>
           <p className="text-sm text-gray-400 mb-4">Subscribe to receive updates on new arrivals, special offers and editorial content.</p>
           <form className="flex border-b border-gray-700 pb-2">
             <input 
               type="email" 
               placeholder="EMAIL ADDRESS" 
               className="bg-transparent border-none outline-none text-sm flex-1 tracking-wider placeholder:text-gray-600"
             />
             <button type="submit" className="text-xs tracking-widest font-medium uppercase hover:text-gray-400 transition-colors">
               Subscribe
             </button>
           </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
         <div className="flex gap-6 text-xs text-gray-500 tracking-wider">
           <Link to="/" className="hover:text-white transition-colors">INSTAGRAM</Link>
           <Link to="/" className="hover:text-white transition-colors">FACEBOOK</Link>
           <Link to="/" className="hover:text-white transition-colors">PINTEREST</Link>
           <Link to="/" className="hover:text-white transition-colors">YOUTUBE</Link>
         </div>
         <div className="flex gap-6 text-xs text-gray-500">
           <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
           <Link to="/" className="hover:text-white transition-colors">Terms of Use</Link>
           <span>&copy; {new Date().getFullYear()} ZARA</span>
         </div>
      </div>
    </footer>
  );
}
