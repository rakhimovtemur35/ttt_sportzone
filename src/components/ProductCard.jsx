import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 group hover:-translate-y-2 backdrop-blur-sm">
      <div className="relative overflow-hidden h-64">
        <img 
          src={product.img} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <span className="absolute top-4 left-4 bg-slate-900/80 text-cyan-400 text-xs uppercase font-bold px-3 py-1 rounded-full border border-cyan-500/30">
          {product.category}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-black text-lime-400">${product.price}</span>
          <span className="text-sm text-yellow-400">⭐ {product.rating}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Link to={`/product/${product.id}`} className="text-center bg-slate-700 text-white py-3 rounded-xl hover:bg-slate-600 transition-colors text-sm font-semibold">
            Batafsil
          </Link>
          <button 
            onClick={() => addToCart(product)}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl font-bold text-sm hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all"
          >
            Sotib olish
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;