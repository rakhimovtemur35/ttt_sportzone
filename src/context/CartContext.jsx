import React, { createContext, useState } from 'react';

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [discount, setDiscount] = useState(0); // Foiz hisobida chegirma
  const [couponApplied, setCouponApplied] = useState(false);

  const addToCart = (product) => {
    const exist = cart.find((x) => x.id === product.id);
    if (exist) {
      setCart(cart.map((x) => x.id === product.id ? { ...exist, qty: exist.qty + 1 } : x));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((x) => x.id !== id));
  };

  const applyCoupon = (code) => {
    if (code.toUpperCase() === 'CYBER50' && !couponApplied) {
      setDiscount(50); // 50 foiz chegirma!
      setCouponApplied(true);
      return true;
    }
    return false;
  };

  const clearCart = () => {
    setCart([]);
    setDiscount(0);
    setCouponApplied(false);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, discount, applyCoupon, couponApplied, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;