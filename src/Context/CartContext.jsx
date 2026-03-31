import { createContext, useContext, useState } from "react";

const CartContext = createContext(); // Storage global

export const useCart = () => useContext(CartContext); // to acces that global storage

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const clearCart =() => setCart([]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item, index) => index !== id));
  };

  // TOTAL PRICE
  const total = cart.reduce((acc, item) => acc + item.salePrice, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, total }}>
      {children}
    </CartContext.Provider>
  );
};