import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((a, c) => a + c.qty, 0);

  return (
    <nav className="bg-slate-900 border-b border-cyan-500/30 sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-lime-400 uppercase">
          ⚡ SPORTZONE
        </Link>
        <div className="flex items-center space-x-8 text-gray-300 font-medium">
          <Link to="/" className="hover:text-cyan-400 transition-colors">Asosiy</Link>
          <Link to="/products" className="hover:text-cyan-400 transition-colors">Mahsulotlar</Link>
          <Link to="/cart" className="relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-5 py-2.5 rounded-xl hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all flex items-center gap-2">
            🛒 Savatcha
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-lime-500 text-slate-950 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center animate-bounce">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;