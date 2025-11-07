import React, { createContext, useState, useContext } from "react";

// 1. Create the context
const CartContext = createContext();

// 2. Create a custom hook for easy access to the context
export const useCart = () => useContext(CartContext);

// 3. Create the Provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    // Check if product is already in the cart
    const existing = cartItems.find((item) => item.id === product.id);
    if (existing) {
      // For now, we'll just alert the user. A real cart would increment quantity.
      alert(`${product.name} is already in your cart!`);
    } else {
      setCartItems((prevItems) => [...prevItems, { ...product, quantity: 1 }]);
      setIsCartOpen(true); // Open the cart drawer automatically
    }
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const closeCart = () => setIsCartOpen(false);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    toggleCart,
    closeCart,
    isCartOpen,
    cartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
