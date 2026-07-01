import React from 'react';

const DashboardStats = ({ activeCategory, totalItems }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {/* 1-Metrika */}
      <div className="bg-slate-900/80 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all" />
        <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest block mb-1">Tanlangan Kategoriya</span>
        <h3 className="text-3xl font-black text-white uppercase">{activeCategory === "All" ? "Barchasi" : activeCategory}</h3>
        <div className="mt-4 flex items-center text-xs text-gray-400">
          <span className="text-lime-400 font-bold mr-1">⚡ Live</span> tizim skanerlash rejimi active
        </div>
      </div>

      {/* 2-Metrika */}
      <div className="bg-slate-900/80 border border-purple-500/20 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
        <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block mb-1">Ko'rsatilayotgan Tovar</span>
        <h3 className="text-3xl font-black text-white">{totalItems} <span className="text-lg text-gray-500">/ 100 ta</span></h3>
        <div className="mt-4 flex items-center text-xs text-gray-400">
          <span className="text-purple-400 font-bold mr-1">📈 100%</span> Barcha tovarlar sifat nazoratida
        </div>
      </div>

      {/* 3-Metrika */}
      <div className="bg-slate-900/80 border border-lime-500/20 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-lime-500/10 rounded-full blur-2xl group-hover:bg-lime-500/20 transition-all" />
        <span className="text-xs font-bold text-lime-400 uppercase tracking-widest block mb-1">Maxsus Chegirma Kodi</span>
        <h3 className="text-3xl font-black text-lime-400 tracking-wider">CYBER50</h3>
        <div className="mt-4 flex items-center text-xs text-gray-400">
          Savatda kiriting va <span className="text-white font-bold ml-1">50% gacha yuting</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;