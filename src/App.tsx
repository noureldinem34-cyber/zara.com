/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import CustomCursor from './components/CustomCursor';
import { CartProvider } from './CartContext';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="font-sans antialiased text-gray-900 bg-white relative">
          <CustomCursor />
          {/* Subtle cinematic film grain overlay */}
          <div className="fixed inset-0 z-[9999] bg-grain mix-blend-overlay"></div>
          
          <Navbar />
          <CartDrawer />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}
