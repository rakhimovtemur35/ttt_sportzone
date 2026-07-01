import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const topProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 flex flex-col items-center text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.15)_0,transparent_60%)] pointer-events-none" />
        <span className="text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-4 py-1.5 rounded-full border border-cyan-500/20 mb-6">
          Yangi Avlod Sport Do'koni
        </span>
        <h1 className="text-6xl md:text-8xl font-black tracking-tight uppercase leading-none mb-6">
          CHEGARANI <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-lime-400">
            PARCHALA
          </span>
        </h1>
        <p className="max-w-2xl text-gray-400 text-lg md:text-xl mb-10">
          Dunyodagi eng kuchli brendlardan eng so'nggi va professional sport jihozlari faqat bizda. O'yiningizni yangi bosqichga olib chiqing.
        </p>
        <Link to="/products" className="bg-gradient-to-r from-cyan-400 to-lime-400 text-slate-950 px-8 py-4 rounded-2xl font-black text-lg tracking-wide hover:scale-105 transition-transform shadow-[0_0_30px_rgba(34,211,238,0.3)]">
          KOLLEKSIYANI KO'RISH 🚀
        </Link>
      </div>

      {/* Top Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <h2 className="text-3xl font-extrabold mb-12 flex items-center gap-4">
          🔥 TOP MAHSULOTLAR <span className="h-1 bg-gradient-to-r from-cyan-500 to-transparent flex-1 rounded-full"></span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {topProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;