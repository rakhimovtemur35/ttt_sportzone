import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, discount, applyCoupon, couponApplied, clearCart } = useContext(CartContext);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);

  const subTotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const discountAmount = (subTotal * discount) / 100;
  const finalTotal = subTotal - discountAmount;

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    const success = applyCoupon(couponInput);
    if (!success) {
      setCouponError(true);
      setTimeout(() => setCouponError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-black uppercase tracking-tight">Kiber Savat</h1>
          {cart.length > 0 && (
            <button onClick={clearCart} className="text-xs font-bold uppercase text-red-400 hover:underline">
              Savatchani bo'shatish 🗑️
            </button>
          )}
        </div>
        
        {cart.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-16 text-center shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <span className="text-6xl block mb-4">🛒</span>
            <p className="text-xl text-gray-400 font-medium mb-6">Savatchangiz bo'sh. Saytga o'tib super jihozlar qo'shing!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Tovar ro'yxati */}
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm">
                  <img src={item.img} alt={item.name} className="w-24 h-24 object-cover rounded-xl border border-slate-700" />
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                    <span className="bg-slate-800 text-cyan-400 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                      {item.category}
                    </span>
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="text-xl font-black text-lime-400">${item.price} x {item.qty}</p>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="bg-red-500/10 hover:bg-red-500 border border-red-500/30 text-red-400 hover:text-white px-4 py-2 rounded-xl transition-all font-bold text-xs"
                  >
                    O'CHIRISH
                  </button>
                </div>
              ))}
            </div>

            {/* Kupon kiritish bo'limi */}
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl">
              <label className="block text-xs font-black uppercase tracking-wider text-purple-400 mb-2">🎟️ Promokod (Kupon)</label>
              <form onSubmit={handleCouponSubmit} className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Masalan: CYBER50"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  disabled={couponApplied}
                  className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-purple-500 transition-colors uppercase font-mono tracking-widest text-white flex-1"
                />
                <button 
                  type="submit"
                  disabled={couponApplied}
                  className="bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-gray-500 text-white px-6 py-2 rounded-xl font-bold text-sm transition-all"
                >
                  {couponApplied ? "Kiritildi ✔" : "Kiritish"}
                </button>
              </form>
              {couponError && <p className="text-red-400 text-xs mt-2 font-bold">❌ Noto'g'ri kod! Qaytadan urinib ko'ring.</p>}
              {couponApplied && <p className="text-lime-400 text-xs mt-2 font-bold">🎉 Tabriklaymiz! 50% chegirma muvaffaqiyatli qo'llanildi.</p>}
            </div>
            
            {/* Chek / Umumiy Hisob-Kitob */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 border border-slate-700 p-8 rounded-3xl space-y-4">
              <div className="flex justify-between text-gray-400 font-medium">
                <span>Dastlabki hisob:</span>
                <span className="text-white font-bold">${subTotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-purple-400 font-medium">
                  <span>Kiber Chegirma (50%):</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <hr className="border-slate-800" />
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <span className="text-gray-400 text-xs block uppercase font-bold tracking-wider">Yakuniy to'lov:</span>
                  <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-400">${finalTotal}</span>
                </div>
                <button className="w-full sm:w-auto bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-slate-950 font-black text-lg px-8 py-4 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:scale-105 transition-transform tracking-wide">
                  XARIDNI YAKUNLASH ⚡
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;