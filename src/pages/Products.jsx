import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import DashboardStats from '../components/DashboardStats';

const Products = () => {
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(800);
  const [minRating, setMinRating] = useState(0);

  const categories = ['All', 'Futbol', 'Basketbol', 'Fitness', 'Yugurish'];

  // 4 bosqichli professional zanjirli filtrlash tizimi
  const filteredProducts = products.filter(p => {
    const matchesCategory = category === 'All' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPrice = p.price <= maxPrice;
    const matchesRating = p.rating >= minRating;
    return matchesCategory && matchesSearch && matchesPrice && matchesRating;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 selection:bg-lime-400 selection:text-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Jonli Vizual Dashbord (Siz istagan mutlaqo yangi funksiya) */}
        <DashboardStats activeCategory={category} totalItems={filteredProducts.length} />

        {/* Boshqaruv Markazi (Cyber Filter Panel) */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 mb-12 backdrop-blur-sm grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          
          {/* Qidiruv */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-cyan-400 mb-2">🔎 Smart Qidiruv</label>
            <input 
              type="text"
              placeholder="Tovar nomi yoki brend..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400 transition-colors text-white"
            />
          </div>

          {/* Narx slayderi */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-black uppercase tracking-wider text-lime-400">💰 Narx chegarasi</label>
              <span className="text-lime-400 font-bold text-sm">${maxPrice}</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="800" 
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-lime-400 cursor-pointer bg-slate-800 h-2 rounded-lg"
            />
          </div>

          {/* Sifat darajasi (Yulduzcha) */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-black uppercase tracking-wider text-yellow-400">⭐ Minimal Reyting</label>
              <span className="text-yellow-400 font-bold text-sm">{minRating} ⭐</span>
            </div>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-gray-300 focus:outline-none focus:border-yellow-400"
            >
              <option value="0">Barcha reytinglar</option>
              <option value="4.5">4.5+ va undan yuqori</option>
              <option value="4.8">4.8+ faqat eng superlari</option>
            </select>
          </div>

          {/* Filtrlarni tashlash */}
          <div>
            <button 
              onClick={() => { setCategory('All'); setSearchQuery(''); setMaxPrice(800); setMinRating(0); }}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-xl text-sm font-bold transition-all border border-slate-700"
            >
              🔄 Filtrlarni tozalash
            </button>
          </div>
        </div>

        {/* Kategoriyalar paneli */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-3 rounded-xl font-black transition-all text-xs uppercase tracking-widest ${
                category === cat 
                  ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-105' 
                  : 'bg-slate-900 text-gray-400 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat === 'All' ? '⚡ Barchasi' : cat}
            </button>
          ))}
        </div>

        {/* 100 ta unikal tovarlar gridi */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
            <p className="text-xl text-gray-500">Hech qanday maxsus kiber-jihoz topilmadi 🔍</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;